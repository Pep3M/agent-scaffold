// Agent Scaffold — Barrel exports
export { AgentService } from "./agent-service"
export type { AgentConfig, AgentServiceOptions } from "./agent-service"
export { buildSystemPrompt } from "./system-prompt"
export { createAgentTools, sessionState } from "./agent-tools"
export type { ToolDependencies } from "./agent-tools"
export { createLlmProvider } from "./llm-provider"
export type { LlmConfig } from "./llm-provider"
export type {
  ConversationState,
  StateItem,
  ToolContext,
  AvailabilityStatus,
  AgentError,
  MessageSender,
  SessionStore,
} from "./types"
