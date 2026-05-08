import { ToolLoopAgent, stepCountIs } from "ai"
import { createLlmProvider } from "./llm-provider"
import { buildSystemPrompt } from "./system-prompt"
import { createAgentTools, sessionState, type ToolDependencies } from "./agent-tools"
import type { MessageSender, SessionStore, ToolContext, AvailabilityStatus } from "./types"

/**
 * Servicio orquestador del agente conversacional.
 *
 * Procesa un mensaje entrante:
 * 1. Carga/crea sesión
 * 2. Valida disponibilidad (horario)
 * 3. Guarda mensaje del usuario
 * 4. Carga historial
 * 5. Construye system prompt
 * 6. Ejecuta el agente LLM con tool calling (AI SDK)
 * 7. Guarda y envía respuesta
 *
 * ADAPTAR: Implementa `SessionStore` y `MessageSender` según tu infraestructura.
 */

const DAY_LABELS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"]

const DAY_INDEX: Record<string, number> = {
  domingo: 0, lunes: 1, martes: 2, miércoles: 3, miercoles: 3,
  jueves: 4, viernes: 5, sábado: 6, sabado: 6,
}

export interface AgentConfig {
  /** Si el agente está habilitado para responder */
  isEnabled: boolean
  /** Prompt base configurable por el administrador */
  systemPrompt: string
  /** Configuración de horario de atención */
  scheduleEnabled: boolean
  scheduleTimezone: string
  scheduleDays: number[]
  scheduleStartHour: number
  scheduleEndHour: number
}

export interface AgentServiceOptions {
  /** Configuración del agente (puede venir de BD o archivo) */
  getConfig: () => Promise<AgentConfig>
  /** Persistencia de sesiones y mensajes */
  sessionStore: SessionStore
  /** Servicio de envío de mensajes (WhatsApp, Telegram, etc.) */
  messageSender: MessageSender
  /** Secciones extra para el system prompt */
  extraPromptSections?: Record<string, string>
  /** Datos de contexto inyectados en las herramientas */
  contextMetadata?: Record<string, unknown>
}

export class AgentService {
  private provider: ReturnType<typeof createLlmProvider>["provider"]
  private model: string

  constructor(private options: AgentServiceOptions) {
    const config = createLlmProvider()
    this.provider = config.provider
    this.model = config.model
  }

  /**
   * Procesa un mensaje entrante del usuario.
   *
   * @returns La respuesta generada por el agente (ya enviada al usuario)
   */
  async processMessage(params: {
    userId: string
    message: string
    userName?: string
  }): Promise<void> {
    const { userId, message, userName } = params
    let sessionId: string | null = null

    try {
      // 1. Obtener o crear sesión
      const session = await this.options.sessionStore.getOrCreateSession(userId, userName)
      sessionId = session.id

      // 2. Cargar configuración del agente
      const config = await this.options.getConfig()

      // 3. Validar que el agente esté habilitado
      if (!config.isEnabled) return

      // 4. Validar horario de atención
      if (config.scheduleEnabled) {
        const availability = checkAvailability(config)
        if (!availability.isAvailable) {
          await this.options.messageSender.sendText(userId, availability.outOfMessage!)
          return
        }
      }

      // 5. Guardar mensaje del usuario
      await this.options.sessionStore.addMessage(sessionId, "user", message)

      // 6. Cargar historial reciente
      const historyLength = Number(process.env.LLM_HISTORY_LENGTH) || 20
      const messages = await this.options.sessionStore.getMessages(sessionId, historyLength)

      // 7. Obtener estado en memoria de la sesión
      const stateItems = sessionState.get(sessionId) ?? []

      // 8. Construir tool context
      const toolContext: ToolContext = {
        sessionId,
        userId,
        userName,
        metadata: this.options.contextMetadata,
      }

      // 9. Construir system prompt dinámico
      const system = buildSystemPrompt({
        basePrompt: config.systemPrompt,
        conversationState: session.state,
        userName,
        extraSections: this.options.extraPromptSections,
        contextData: {
          stateItems: stateItems.length > 0 ? stateItems : undefined,
        },
      })

      // 10. Definir herramientas con dependencias
      const toolDeps: ToolDependencies = {
        transitionState: async (id, state) => {
          // ADAPTAR: Implementar transición de estado según tu dominio
          console.log(`Session ${id} → ${state}`)
        },
        finalizeAction: async (id, data) => {
          // ADAPTAR: Implementar acción final según tu dominio
          console.log(`Finalize action for session ${id}:`, data)
        },
        ctx: toolContext,
      }

      const tools = createAgentTools(toolDeps)

      // 11. Crear y ejecutar el agente (AI SDK maneja el loop internamente)
      const agent = new ToolLoopAgent({
        model: this.provider.chat(this.model),
        instructions: system,
        tools,
        stopWhen: stepCountIs(5),
      })

      const maxSteps = Number(process.env.LLM_MAX_STEPS) || 5

      const result = await agent.generate({
        messages: [
          ...messages.map((m) => ({
            role: m.role as "user" | "assistant",
            content: m.content,
          })),
          { role: "user" as const, content: message },
        ],
        maxSteps,
      })

      // 12. Extraer respuesta final
      const responseText = result.text || "¿En qué más puedo ayudarte?"

      // 13. Guardar respuesta del asistente
      await this.options.sessionStore.addMessage(sessionId, "assistant", responseText)

      // 14. Enviar respuesta al usuario
      await this.options.messageSender.sendText(userId, responseText)
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      console.error(`[AgentService] Error processing message for ${userId}: ${msg}`)

      const isExistsError = msg.includes("exists") || msg.includes("Bad Request")

      if (!isExistsError && sessionId) {
        const errorMsg =
          "Lo siento, estoy teniendo problemas técnicos. Por favor intentá de nuevo en unos segundos."
        try {
          await this.options.messageSender.sendText(userId, errorMsg)
        } catch (sendErr) {
          console.error("[AgentService] Fallback sendText error:", sendErr)
        }
        try {
          await this.options.sessionStore.addMessage(sessionId, "assistant", errorMsg)
        } catch {}
      }
    }
  }
}

// ─── Validación de disponibilidad horaria ───────────────────────────

function checkAvailability(config: {
  scheduleTimezone: string
  scheduleDays: number[]
  scheduleStartHour: number
  scheduleEndHour: number
}): AvailabilityStatus {
  if (!config.scheduleDays || config.scheduleDays.length === 0) {
    return { isAvailable: true }
  }

  try {
    const formatter = new Intl.DateTimeFormat("es-AR", {
      timeZone: config.scheduleTimezone,
      weekday: "long",
      hour: "2-digit",
      hour12: false,
    })
    const parts = formatter.formatToParts(new Date())
    const dayName = parts.find((p) => p.type === "weekday")?.value?.toLowerCase() ?? ""
    const currentDay = DAY_INDEX[dayName] ?? -1
    const currentHour = parseInt(parts.find((p) => p.type === "hour")?.value ?? "0", 10)

    const isWithinSchedule =
      currentDay !== -1 &&
      config.scheduleDays.includes(currentDay) &&
      currentHour >= config.scheduleStartHour &&
      currentHour < config.scheduleEndHour

    if (!isWithinSchedule) {
      const daysStr = config.scheduleDays.map((d) => DAY_LABELS[d]).join(", ")
      return {
        isAvailable: false,
        outOfMessage: `Hola! Actualmente estoy fuera de mi horario de atención. Atiendo de ${config.scheduleStartHour}:00 a ${config.scheduleEndHour}:00 los días: ${daysStr}. Por favor escribime dentro de ese horario. Gracias!`,
      }
    }

    return { isAvailable: true }
  } catch (err) {
    console.warn("[AgentService] checkAvailability error:", err)
    return { isAvailable: true }
  }
}
