import { createOpenAI } from "@ai-sdk/openai"

/**
 * Configuración provider-agnostic del LLM.
 * Cambiar de proveedor solo requiere modificar variables de entorno.
 *
 * Proveedores compatibles (cualquier API OpenAI-style):
 * - DeepSeek:   LLM_API_URL=https://api.deepseek.com/v1  LLM_MODEL=deepseek-chat
 * - OpenAI:     LLM_API_URL=https://api.openai.com/v1     LLM_MODEL=gpt-4o
 * - Groq:       LLM_API_URL=https://api.groq.com/openai/v1 LLM_MODEL=llama-3.1-70b
 * - Together:   LLM_API_URL=https://api.together.xyz/v1   LLM_MODEL=meta-llama/...
 * - Anthropic:  (requiere @ai-sdk/anthropic en lugar de @ai-sdk/openai)
 */

export interface LlmConfig {
  provider: ReturnType<typeof createOpenAI>
  model: string
}

export function createLlmProvider(): LlmConfig {
  const baseUrl = process.env.LLM_API_URL?.replace(/\/$/, "") ?? "https://api.deepseek.com/v1"
  const apiKey = process.env.LLM_API_KEY
  const model = process.env.LLM_MODEL ?? "deepseek-chat"

  // Skip validation at build time (Docker multi-stage)
  const isBuildTime = process.env.NEXT_PHASE === "phase-production-build"
  if (!apiKey && process.env.NODE_ENV !== "development" && !isBuildTime) {
    throw new Error("LLM_API_KEY environment variable is not set")
  }

  const provider = createOpenAI({
    baseURL: baseUrl,
    apiKey: apiKey ?? "",
  })

  return { provider, model }
}
