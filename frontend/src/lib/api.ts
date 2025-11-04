/**
 * API client for TinyTroupe backend
 */

import axios from 'axios';
import type { PersonaConfig, InterviewQuestion, SurveyQuestion, FocusGroupTopic } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const api = {
  // Health check
  async healthCheck() {
    const response = await apiClient.get('/health');
    return response.data;
  },

  // Persona management
  async createPersona(persona: PersonaConfig) {
    const response = await apiClient.post('/personas', persona);
    return response.data;
  },

  async listPersonas() {
    const response = await apiClient.get('/personas');
    return response.data;
  },

  async getPersona(name: string) {
    const response = await apiClient.get(`/personas/${name}`);
    return response.data;
  },

  async deletePersona(name: string) {
    const response = await apiClient.delete(`/personas/${name}`);
    return response.data;
  },

  async generateBatchPersonas(context: string, count: number) {
    const response = await apiClient.post('/personas/generate-batch', null, {
      params: { context, count }
    });
    return response.data;
  },

  // Simulations
  async runInterview(agentName: string, questions: string[]) {
    const response = await apiClient.post('/simulations/interview', {
      agent_name: agentName,
      questions,
    });
    return response.data;
  },

  async runSurvey(agentNames: string[], questions: SurveyQuestion[]) {
    const response = await apiClient.post('/simulations/survey', {
      agent_names: agentNames,
      questions,
    });
    return response.data;
  },

  async runFocusGroup(agentNames: string[], topic: string, duration: number = 5) {
    const response = await apiClient.post('/simulations/focus-group', {
      agent_names: agentNames,
      topic,
      duration,
    });
    return response.data;
  },

  async getSimulation(simulationId: string) {
    const response = await apiClient.get(`/simulations/${simulationId}`);
    return response.data;
  },

  async listSimulations() {
    const response = await apiClient.get('/simulations');
    return response.data;
  },
};

export default api;
