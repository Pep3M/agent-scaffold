import { tool } from "ai"
import { z } from "zod/v4"
import type { StateItem, ToolContext } from "./types"

/**
 * Herramientas del agente (tool definitions + handlers).
 *
 * Patrón: cada herramienta se define con `tool()` de AI SDK + `zod` para
 * el schema de parámetros. La validación y el parseo son automáticos.
 *
 * El estado volátil se guarda en un Map en memoria.
 * Para producción, considerar Redis o similar.
 *
 * ADAPTAR: Define aquí las herramientas de tu dominio.
 * Ejemplos comunes:
 * - search_something: Buscar en un catálogo/API
 * - add_to_list: Agregar items a una colección en memoria
 * - remove_from_list: Quitar items
 * - show_summary: Mostrar resumen
 * - finalize_action: Ejecutar acción final (crear orden, enviar email, etc.)
 */

/** Colección en memoria para estado volátil por sesión */
export const sessionState = new Map<string, StateItem[]>()

/** Dependencias que las herramientas necesitan del exterior */
export interface ToolDependencies {
  /** Función para cambiar el estado de la conversación */
  transitionState: (sessionId: string, state: string) => Promise<unknown>
  /** Función para ejecutar una acción final (ej. crear orden, enviar email) */
  finalizeAction: (sessionId: string, data: Record<string, unknown>) => Promise<unknown>
  /** Contexto de la sesión actual */
  ctx: ToolContext
}

// ─── Ejemplo: agregar item a colección ──────────────────────────────

function createAddToCollectionTool(deps: ToolDependencies) {
  return tool({
    description: "Agregar un item a la colección. Usar cuando el usuario pida agregar algo.",
    inputSchema: z.object({
      itemId: z.string().describe("ID del item a agregar"),
      quantity: z.number().optional().default(1).describe("Cantidad (default: 1)"),
    }),
    execute: async ({ itemId, quantity }) => {
      const q = Math.max(1, quantity)
      const items = sessionState.get(deps.ctx.sessionId) ?? []
      const existing = items.find((i) => i.id === itemId)
      if (existing) {
        existing.quantity = (existing.quantity ?? 1) + q
      } else {
        items.push({ id: itemId, name: itemId, quantity: q })
      }
      sessionState.set(deps.ctx.sessionId, items)
      return `Agregado ${q}x "${itemId}".`
    },
  })
}

// ─── Ejemplo: quitar item de colección ──────────────────────────────

function createRemoveFromCollectionTool(deps: ToolDependencies) {
  return tool({
    description: "Quitar un item de la colección.",
    inputSchema: z.object({
      itemId: z.string().describe("ID del item a quitar"),
    }),
    execute: async ({ itemId }) => {
      const items = sessionState.get(deps.ctx.sessionId)
      if (!items || items.length === 0) return "La colección está vacía."
      const idx = items.findIndex((i) => i.id === itemId)
      if (idx === -1) return "Ese item no está en la colección."
      const removed = items.splice(idx, 1)[0]
      if (items.length === 0) sessionState.delete(deps.ctx.sessionId)
      return `Quitado "${removed.name}".`
    },
  })
}

// ─── Ejemplo: mostrar colección ─────────────────────────────────────

function createShowCollectionTool(deps: ToolDependencies) {
  return tool({
    description: "Mostrar el contenido actual de la colección.",
    inputSchema: z.object({}),
    execute: async () => {
      const items = sessionState.get(deps.ctx.sessionId)
      if (!items || items.length === 0) return "La colección está vacía."
      const lines = items.map((i) => `• ${i.name}${i.quantity ? ` x${i.quantity}` : ""}`)
      return lines.join("\n")
    },
  })
}

// ─── Ejemplo: ejecutar acción final ─────────────────────────────────

function createFinalizeActionTool(deps: ToolDependencies) {
  return tool({
    description: "Ejecutar la acción final. Solo usar después de confirmación explícita del usuario.",
    inputSchema: z.object({
      userName: z.string().optional().describe("Nombre del usuario"),
    }),
    execute: async ({ userName }) => {
      const items = sessionState.get(deps.ctx.sessionId)
      if (!items || items.length === 0) return "No hay items para procesar."

      try {
        await deps.finalizeAction(deps.ctx.sessionId, {
          userId: deps.ctx.userId,
          userName: userName ?? deps.ctx.userName,
          items: items.map((i) => ({ id: i.id, name: i.name, quantity: i.quantity })),
        })

        await deps.transitionState(deps.ctx.sessionId, "COMPLETED")
        sessionState.delete(deps.ctx.sessionId)

        return `Acción completada con éxito.`
      } catch {
        return "Lo siento, hubo un problema al procesar. Por favor intentá de nuevo."
      }
    },
  })
}

// ─── Factory central ────────────────────────────────────────────────

/**
 * Crea todas las herramientas del agente.
 *
 * ADAPTAR: Agrega, quita o modifica herramientas según tu dominio.
 * Cada herramienta usa `tool()` + `zod` de AI SDK.
 */
export function createAgentTools(deps: ToolDependencies) {
  return {
    add_to_collection: createAddToCollectionTool(deps),
    remove_from_collection: createRemoveFromCollectionTool(deps),
    show_collection: createShowCollectionTool(deps),
    finalize_action: createFinalizeActionTool(deps),
    // TODO: Agregar aquí más herramientas específicas del proyecto
  }
}
