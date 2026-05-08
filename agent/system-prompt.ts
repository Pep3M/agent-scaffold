import type { ConversationState } from "./types"

/**
 * Constructor de system prompt dinámico.
 *
 * Combina la configuración del administrador, el estado actual de la
 * conversación, los datos de contexto, y las reglas de negocio.
 *
 * ADAPTAR: Reemplaza las reglas de negocio y las instrucciones por estado
 * con las de tu dominio específico.
 */

const BUSINESS_RULES: string[] = [
  // TODO: Definir reglas de negocio específicas del proyecto
  // Ejemplos:
  // "Precios en ARS",
  // "Envíos a todo el país",
]

const STATE_INSTRUCTIONS: Record<string, string> = {
  // TODO: Definir instrucciones por cada ConversationState del proyecto
  // default: "Instrucción por defecto cuando no hay estado específico",
}

interface SystemPromptParams {
  /** Prompt base configurado por el administrador */
  basePrompt: string
  /** Estado actual de la conversación */
  conversationState: ConversationState
  /** Nombre del usuario (opcional) */
  userName?: string
  /** Secciones adicionales dinámicas */
  extraSections?: Record<string, string>
  /** Datos de contexto adicionales */
  contextData?: Record<string, unknown>
}

export function buildSystemPrompt(params: SystemPromptParams): string {
  const { basePrompt, conversationState, userName, extraSections, contextData } = params
  const now = new Date().toLocaleString("es-AR", {
    timeZone: "America/Argentina/Buenos_Aires",
  })

  const sections: string[] = [
    basePrompt || "Eres un asistente virtual amable y profesional.",
    "",
    "--- INFORMACIÓN DEL USUARIO ---",
    `Nombre: ${userName ?? "Usuario"}`,
    `Estado de la conversación: ${conversationState}`,
    `Fecha/hora: ${now}`,
  ]

  // Inyectar datos de contexto si existen
  if (contextData) {
    sections.push("", "--- CONTEXTO ---")
    for (const [key, value] of Object.entries(contextData)) {
      sections.push(`${key}: ${JSON.stringify(value)}`)
    }
  }

  // Inyectar secciones extra si existen
  if (extraSections) {
    for (const [title, content] of Object.entries(extraSections)) {
      sections.push("", `--- ${title} ---`, content)
    }
  }

  // Reglas de negocio
  if (BUSINESS_RULES.length > 0) {
    sections.push("", "--- REGLAS DE NEGOCIO ---")
    for (const rule of BUSINESS_RULES) {
      sections.push(`- ${rule}`)
    }
  }

  // Instrucciones según estado
  const stateInstruction = STATE_INSTRUCTIONS[conversationState]
  if (stateInstruction || Object.keys(STATE_INSTRUCTIONS).length > 0) {
    sections.push("", "--- INSTRUCCIONES SEGÚN ESTADO ---")
    sections.push(stateInstruction ?? STATE_INSTRUCTIONS["default"] ?? "")
  }

  return sections.join("\n")
}
