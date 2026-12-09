import { GoogleGenAI } from '@google/genai';
import { env } from '../../config/env.js';
import { ApiError } from '../../utils/ApiError.js';

let clientInstance = null;

export function isGeminiConfigured() {
  return Boolean(env.GEMINI_API_KEY);
}

export function getGeminiClient() {
  if (!env.GEMINI_API_KEY) {
    throw new ApiError(503, 'AI weather assistant is not configured on this server');
  }

  if (!clientInstance) {
    clientInstance = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
  }

  return clientInstance;
}
