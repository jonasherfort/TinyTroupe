// Core TinyTroupe types for the frontend

export interface TinyPerson {
  name: string;
  age?: number;
  nationality?: string;
  occupation?: string;
  personality?: string;
  interests?: string[];
  routines?: string[];
  skills?: string[];
  relationships?: Record<string, string>;
  current_attention?: string | null;
  current_location?: string | null;
  current_context?: string[];
  current_emotions?: string;
  current_goals?: string[];
  episodic_memory?: any[];
  semantic_memory?: any;
}

export interface PersonaConfig {
  name: string;
  age?: number;
  nationality?: string;
  occupation?: string;
  personality?: string;
  interests?: string[];
  routines?: string[];
  skills?: string[];
  relationships?: Record<string, string>;
}

export interface SimulationConfig {
  id: string;
  name: string;
  type: 'interview' | 'survey' | 'focus_group' | 'world';
  agents: string[];
  status: 'draft' | 'running' | 'completed' | 'paused';
  createdAt: string;
  updatedAt: string;
}

export interface InterviewQuestion {
  question: string;
  agentName: string;
  response?: string;
}

export interface SurveyQuestion {
  id: string;
  question: string;
  type: 'text' | 'multiple_choice' | 'rating';
  options?: string[];
}

export interface FocusGroupTopic {
  topic: string;
  duration?: number;
}

export interface SimulationResult {
  simulationId: string;
  type: string;
  timestamp: string;
  results: any;
  transcript?: string[];
}

export interface Message {
  speaker: string;
  content: string;
  timestamp: string;
}

export interface WorldState {
  name: string;
  agents: string[];
  currentTime: number;
  broadcasts: Message[];
}
