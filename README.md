# Agent Scaffold

Plantilla base para proyectos con agente conversacional LLM + sistema de trazabilidad de progreso. Provider-agnostic, sin dependencias de negocio.

## Estructura

```
agent-scaffold/
├── README.md                  # Este archivo
├── AGENTS.md                  # Instrucciones para asistentes AI en el proyecto
├── agent/
│   ├── index.ts               # Barrel exports
│   ├── types.ts               # Tipos genéricos del agente
│   ├── llm-provider.ts        # Configuración provider-agnostic del LLM
│   ├── system-prompt.ts       # Constructor de system prompt dinámico
│   ├── agent-tools.ts         # Definiciones de herramientas (tool() + zod)
│   └── agent-service.ts       # Orquestador principal: processMessage()
└── progress/
    ├── README.md              # Documentación del sistema de progreso
    ├── requirements.md        # Plantilla de documento de requisitos
    ├── tasks.md               # Tracker de tareas/features
    ├── current.md             # Bitácora de sesión actual
    ├── history.md             # Bitácora histórica (append-only)
    ├── design-template.md     # Plantilla de documento de diseño
    ├── impl-template.md       # Plantilla de reporte de implementación
    └── review-template.md     # Plantilla de revisión QA
```

## Cómo usar en un proyecto nuevo

1. **Copia la carpeta `agent/`** a `lib/agent/` de tu proyecto
2. **Copia la carpeta `progress/`** a `progress/` en la raíz de tu proyecto
3. **Copia `AGENTS.md`** a la raíz de tu proyecto (o fusiona con el existente)
4. **Instala dependencias:**
   ```bash
   bun add ai @ai-sdk/openai zod
   ```
5. **Configura variables de entorno:**
   ```env
   LLM_API_URL=https://api.deepseek.com/v1   # o tu proveedor
   LLM_API_KEY=tu_api_key
   LLM_MODEL=deepseek-chat
   LLM_HISTORY_LENGTH=20
   ```
6. **Define tus herramientas** en `agent-tools.ts` usando el patrón de factory
7. **Adapta el system prompt** en `system-prompt.ts` a tu dominio
8. **Implementa tu `MessageSender`** (WhatsApp, Telegram, WebSocket, etc.)
9. **Conecta tu webhook** a `agent-service.ts` → `processMessage()`

## Qué incluye

### Sistema agente (`agent/`)

- **Provider-agnostic**: DeepSeek, OpenAI, Groq, Anthropic (via `@ai-sdk/openai`) — cambiar con env vars
- **Tool calling**: Loop automático con máximo de pasos configurable usando Vercel AI SDK
- **System prompt dinámico**: Builder que inyecta estado, contexto y reglas de negocio
- **Carrito/estado en memoria**: Map genérico para datos volátiles por sesión
- **Horario/availability**: Validación de días y horas con timezone (desactivable)
- **Error handling**: Timeout, reintentos, mensajes de error genéricos al usuario

### Sistema de progreso (`progress/`)

- **Documento de requisitos**: Estructura formal con RFs, RNFs, priorización, dependencias
- **Task tracker**: Tabla de features con estado, responsables, y fase del workflow
- **Sesión actual**: Bitácora en tiempo real de lo que se está haciendo
- **Historial**: Append-only log de sesiones cerradas
- **Templates**: Diseño, implementación, y revisión QA con estructura predefinida

## Workflow de progreso

```
backlog → designing → planned → implementing → testing → done
                           ↑                     │
                           └─────────────────────┘ (QA requests changes)
```

Cada feature genera 3 documentos de trazabilidad:
- `design-{feature}.md` — Diseño de arquitectura
- `impl-{feature}.md` — Reporte de implementación
- `review-{feature}.md` — Resultado de revisión QA

## Dependencias npm

| Paquete | Propósito |
|---------|-----------|
| `ai` | Vercel AI SDK — orquestación LLM + tool calling |
| `@ai-sdk/openai` | Proveedor OpenAI-compatible (DeepSeek, Groq, etc.) |
| `zod` | Schemas de validación para tools y configs |
