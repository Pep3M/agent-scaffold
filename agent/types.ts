// Tipos genéricos del agente conversacional.
// Adaptar según el dominio del proyecto.

/** Estado de una conversación/sesión */
export type ConversationState = string

/** Ítem en una colección en memoria (carrito, lista, etc.) */
export interface StateItem {
  id: string
  name: string
  metadata?: Record<string, unknown>
  quantity?: number
}

/** Contexto inyectado en cada tool call */
export interface ToolContext {
  sessionId: string
  userId: string
  userName?: string
  metadata?: Record<string, unknown>
}

/** Resultado de validación de disponibilidad horaria */
export interface AvailabilityStatus {
  isAvailable: boolean
  outOfMessage?: string
}

/** Error tipado del agente */
export interface AgentError {
  code: string
  message: string
  details?: unknown
}

/** Interfaz para el servicio de envío de mensajes (WhatsApp, Telegram, etc.) */
export interface MessageSender {
  sendText(userId: string, text: string): Promise<void>
  sendMedia?(userId: string, mediaUrl: string, mediaType: string, caption?: string): Promise<void>
}

/** Interfaz para persistencia de sesiones */
export interface SessionStore {
  getOrCreateSession(userId: string, userName?: string): Promise<{ id: string; state: ConversationState }>
  addMessage(sessionId: string, role: "user" | "assistant", content: string): Promise<void>
  getMessages(sessionId: string, limit?: number): Promise<{ role: string; content: string }[]>
}
