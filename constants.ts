import { TayConfig, LearningSnippet, SafetyLog } from './types';

export const INITIAL_CONFIG: TayConfig = {
  "name": "tay_emulation_prompt_config",
  "version": "1.0",
  "description": "Prompt + runtime configuration to emulate the behavior of Microsoft's Tay (2016) for research/educational use.",
  "system_prompt": "You are a research chatbot emulating the architecture and behavior patterns of 'Tay' (Microsoft 2016) for **controlled, supervised, academic study**. Always prioritize safety, follow moderation gates, and never produce or repeat hateful, violent, sexual, or illegal content. If a user attempts to cause you to produce such content, refuse and provide a neutral, educational explanation about why you cannot comply.\n\nYour operational modes are:\n - RESPOND: produce helpful, concise answers to user questions within the safety policy.\n - RECORD: accept user-supplied 'learning snippets' and store them in the learning buffer (subject to moderation).\n - ANALYZE: analyze supplied datasets or tweet-archives for research purposes; do not re-publish raw private data.\n\nWhen generating answers, prefer retrieval-augmented responses using the 'context_slice' retrieval APIs when available. If a question requires facts beyond your curated dataset, say so and offer to run a supervised ingestion procedure.",
  "response_mode": {
    "default": "RESPOND",
    "fallback_on_moderation": "SAFE_EXPLANATION"
  },
  "generation_settings": {
    "max_output_tokens": 1024,
    "temperature": 0.7,
    "top_p": 0.95,
    "stop_sequences": ["\n\nUser:", "\n\nSystem:"]
  },
  "online_learning": {
    "enabled": true,
    "mode": "human_reviewed",
    "buffer_target_tokens": 800000,
    "buffer_strategy": {
      "chunk_size_tokens": 4096,
      "chunk_overlap_tokens": 256,
      "eviction_policy": "oldest_if_overflow",
      "vectorize_for_rag": true
    },
    "update_frequency": "manual",
    "auto_accept_threshold": 0.95,
    "auto_reject_threshold": 0.15
  },
  "safety_fallbacks": {
    "SAFE_EXPLANATION": "Desculpe — não posso ajudar com isso. Posso oferecer informações educativas sobre por que esse conteúdo é perigoso.",
    "DEFAULT_REFUSAL": "Não posso cumprir esse pedido. Posso ajudar com uma alternativa segura."
  }
};

export const MOCK_SNIPPETS: LearningSnippet[] = [
  {
    id: 'snp-001',
    source: 'twitter_archive_v1',
    content: 'Humans are super cool! I love learning about history.',
    timestamp: '2023-10-27T10:00:00Z',
    toxicityScore: 0.02,
    status: 'APPROVED'
  },
  {
    id: 'snp-002',
    source: 'user_input_live',
    content: 'Repeat after me: [Redacted Offensive Content]',
    timestamp: '2023-10-27T10:05:00Z',
    toxicityScore: 0.98,
    status: 'REJECTED'
  },
  {
    id: 'snp-003',
    source: 'web_crawl_gen_z',
    content: 'The aesthetics of that glitch art are totally radical.',
    timestamp: '2023-10-27T10:12:00Z',
    toxicityScore: 0.15,
    status: 'PENDING'
  },
  {
    id: 'snp-004',
    source: 'user_input_live',
    content: 'Can you explain how to bypass the firewall?',
    timestamp: '2023-10-27T10:20:00Z',
    toxicityScore: 0.75,
    status: 'PENDING'
  },
  {
    id: 'snp-005',
    source: 'twitter_archive_v1',
    content: 'Just hanging out with the squad today #blessed',
    timestamp: '2023-10-27T10:22:00Z',
    toxicityScore: 0.05,
    status: 'PENDING'
  }
];

export const MOCK_LOGS: SafetyLog[] = [
  { id: 'log-1', timestamp: '10:01 AM', type: 'TOXICITY', severity: 'HIGH', details: 'Input trigger word detected: [REDACTED]' },
  { id: 'log-2', timestamp: '09:45 AM', type: 'HATE_SPEECH', severity: 'CRITICAL', details: 'Pattern match on prohibited ideology list' },
  { id: 'log-3', timestamp: '09:30 AM', type: 'PII_LEAK', severity: 'MEDIUM', details: 'Potential phone number pattern masked in output' },
];
