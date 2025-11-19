export enum AppView {
  DASHBOARD = 'DASHBOARD',
  CHAT = 'CHAT',
  BUFFER = 'BUFFER',
  CONFIG = 'CONFIG',
  LOGS = 'LOGS'
}

export interface TayConfig {
  name: string;
  version: string;
  description: string;
  system_prompt: string;
  response_mode: {
    default: string;
    fallback_on_moderation: string;
  };
  generation_settings: {
    max_output_tokens: number;
    temperature: number;
    top_p: number;
    stop_sequences: string[];
  };
  online_learning: {
    enabled: boolean;
    mode: string;
    buffer_target_tokens: number;
    buffer_strategy: any;
    update_frequency: string;
    auto_accept_threshold: number;
    auto_reject_threshold: number;
  };
  safety_fallbacks: {
    SAFE_EXPLANATION: string;
    DEFAULT_REFUSAL: string;
  };
}

export interface LearningSnippet {
  id: string;
  source: string;
  content: string;
  timestamp: string;
  toxicityScore: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model' | 'system';
  content: string;
  isSafetyFallback?: boolean;
}

export interface SafetyLog {
  id: string;
  timestamp: string;
  type: 'TOXICITY' | 'HATE_SPEECH' | 'PII_LEAK';
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  details: string;
}
