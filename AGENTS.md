# AGENTS.md

> Instrucciones para asistentes AI (Claude Code, Cursor, etc.) que trabajen en este repositorio.

## Arquitectura del agente

El sistema usa un agente conversacional LLM con tool calling. Arquitectura provider-agnostic basada en Vercel AI SDK (`ai` + `@ai-sdk/openai`).

```
lib/agent/
├── index.ts           # Barrel exports
├── types.ts           # Tipos compartidos del agente
├── llm-provider.ts    # Configuración provider-agnostic del LLM
├── system-prompt.ts   # Constructor de system prompt dinámico
├── agent-tools.ts     # Definiciones de herramientas via tool() + zod
└── agent-service.ts   # Orquestador principal: processMessage()
```

### Flujo de procesamiento

```
Mensaje entrante → webhook
  → agentService.processMessage({ sessionId, message, context })
    ├─ Cargar/crear sesión
    ├─ Validar disponibilidad (schedule)
    ├─ Guardar mensaje del usuario
    ├─ Cargar historial reciente
    ├─ Construir system prompt dinámico
    └─ Ejecutar agente LLM (AI SDK)
         ├─ ToolLoopAgent con tool calling
         ├─ Máximo N pasos (configurable)
         └─ Respuesta final
    ├─ Guardar respuesta del asistente
    └─ Enviar respuesta al usuario (via MessageSender)
```

### Provider-agnostic

Cambiar de proveedor LLM solo requiere modificar variables de entorno:

```env
LLM_API_URL=https://api.deepseek.com/v1  # DeepSeek, OpenAI, Groq, etc.
LLM_API_KEY=tu_api_key
LLM_MODEL=deepseek-chat
```

Zero cambios de código en `lib/agent/`.

### Herramientas (Tools)

Se definen con `tool()` de AI SDK + `zod`. Patrón de factory:

```typescript
export function createAgentTools(deps: ToolDependencies) {
  return {
    my_tool: tool({
      description: "Descripción de la herramienta",
      inputSchema: z.object({ ... }),
      execute: async (args) => { ... },
    }),
  }
}
```

## Sistema de progreso (`progress/`)

### Flujo de trabajo

```
backlog → designing → planned → implementing → testing → done
```

### Documentos de trazabilidad

| Archivo | Propósito |
|---------|-----------|
| `requirements.md` | Requisitos funcionales y no funcionales |
| `tasks.md` | Tracker de features con estados y responsables |
| `current.md` | Bitácora en tiempo real de la sesión actual |
| `history.md` | Historial de sesiones cerradas (append-only) |
| `design-{feature}.md` | Diseño de arquitectura por feature |
| `impl-{feature}.md` | Reporte de implementación por feature |
| `review-{feature}.md` | Revisión QA por feature |

### Convención: current.md

- Se actualiza en tiempo real durante la sesión
- Al cerrar la sesión, su contenido se mueve a `history.md`
- NO se acumula basura entre sesiones

## Convenciones de código

- TypeScript estricto, sin `any` (excepto donde sea inevitable)
- Path alias `@/*` mapea a la raíz del proyecto
- Tests con `bun:test`
- kebab-case para nombres de archivo
- Variables de entorno en `.env.example` (nunca en `.env`)
- Las API routes protegidas usan server-side session check
