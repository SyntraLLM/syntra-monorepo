export interface GenerateRequest {
  prompt: string;
  maxTokens?: number;
  temperature?: number;
  stream?: boolean;
}

export interface GenerateResponse {
  text: string;
  tokens?: number;
}

export interface StreamToken {
  token: string;
  done: boolean;
}

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface ChatRequest {
  messages: ChatMessage[];
  options?: Omit<GenerateRequest, 'prompt'>;
}

export interface ModelConfig {
  name: string;
  hfModelId: string;
  localPath?: string;
}

export interface ApiConfig {
  hfToken: string;
  model: ModelConfig;
  redisUrl?: string;
  rateLimit?: {
    requests: number;
    windowMs: number;
  };
}