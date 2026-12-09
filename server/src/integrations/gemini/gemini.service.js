import { env } from '../../config/env.js';
import { ApiError } from '../../utils/ApiError.js';
import { getGeminiClient } from './gemini.client.js';
import { executeWeatherTool, WEATHER_TOOL_DECLARATIONS } from './gemini.tools.js';

const MAX_TOOL_ITERATIONS = 5;
const GEMINI_TIMEOUT_MS = 30000;

function buildSystemInstruction(locationContext) {
  const locationLine = locationContext?.name
    ? `Current dashboard location context: ${[
        locationContext.name,
        locationContext.region,
        locationContext.country,
      ]
        .filter(Boolean)
        .join(', ')} (lat: ${locationContext.latitude}, lon: ${locationContext.longitude}). If the user does not specify a city, use this location context.`
    : 'No default dashboard location context is selected. Ask for a city if the user does not specify one.';

  return [
    'You are WeatherGPT, a helpful, concise weather intelligence assistant.',
    'Always retrieve real weather data using the provided tools whenever current weather, forecasts, air quality, or historical weather is needed.',
    'Never invent temperatures, precipitation probabilities, AQI values, forecasts, or historical statistics.',
    'Clearly distinguish current observations, probabilistic forecasts, and historical weather records.',
    'If a tool returns an error or missing data, state clearly what is unavailable.',
    'Provide practical recommendations (commute, umbrella, clothing, cycling) grounded strictly in retrieved data.',
    locationLine,
  ].join('\n');
}

function toGeminiContents(history, userMessage) {
  const contents = history.map((msg) => ({
    role: msg.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: msg.content }],
  }));

  contents.push({
    role: 'user',
    parts: [{ text: userMessage }],
  });

  return contents;
}

function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      setTimeout(() => reject(new ApiError(504, 'AI assistant request timed out')), ms);
    }),
  ]);
}

function mapGeminiError(err) {
  if (err instanceof ApiError) return err;
  const status = err?.status || err?.code;
  const msg = String(err?.message || '').toLowerCase();

  if (status === 429 || msg.includes('quota') || msg.includes('rate limit')) {
    return new ApiError(429, 'AI assistant rate limit reached. Please try again shortly.');
  }
  if (status === 401 || status === 403 || msg.includes('api key')) {
    return new ApiError(503, 'AI assistant configuration is invalid or unavailable.');
  }
  return new ApiError(502, 'AI assistant is temporarily unavailable.');
}

export async function generateWeatherReply({
  history = [],
  message,
  locationContext = null,
  clientOverride = null,
}) {
  const ai = clientOverride || getGeminiClient();
  const contents = toGeminiContents(history, message);
  const systemInstruction = buildSystemInstruction(locationContext);

  const executedToolCalls = [];
  const weatherCards = [];
  let tokenUsage = null;

  try {
    let response = await withTimeout(
      ai.models.generateContent({
        model: env.GEMINI_MODEL,
        contents,
        config: {
          systemInstruction,
          tools: [{ functionDeclarations: WEATHER_TOOL_DECLARATIONS }],
        },
      }),
      GEMINI_TIMEOUT_MS
    );

    let iterations = 0;
    while (
      Array.isArray(response?.functionCalls) &&
      response.functionCalls.length > 0 &&
      iterations < MAX_TOOL_ITERATIONS
    ) {
      iterations += 1;

      const modelContent = response?.candidates?.[0]?.content || {
        role: 'model',
        parts: response.functionCalls.map((fc) => ({ functionCall: fc })),
      };
      contents.push(modelContent);

      const responseParts = [];
      for (const call of response.functionCalls) {
        let toolOutput;
        try {
          const { result, card } = await executeWeatherTool(
            call.name,
            call.args,
            locationContext
          );
          toolOutput = result;
          if (card) weatherCards.push(card);
          executedToolCalls.push({
            name: call.name,
            args: call.args || {},
            status: 'ok',
          });
        } catch (toolErr) {
          toolOutput = { error: toolErr.message };
          executedToolCalls.push({
            name: call.name,
            args: call.args || {},
            status: 'error',
            error: toolErr.message,
          });
        }

        responseParts.push({
          functionResponse: {
            ...(call.id && { id: call.id }),
            name: call.name,
            response: { output: toolOutput },
          },
        });
      }

      contents.push({
        role: 'user',
        parts: responseParts,
      });

      response = await withTimeout(
        ai.models.generateContent({
          model: env.GEMINI_MODEL,
          contents,
          config: {
            systemInstruction,
            tools: [{ functionDeclarations: WEATHER_TOOL_DECLARATIONS }],
          },
        }),
        GEMINI_TIMEOUT_MS
      );
    }

    if (response?.usageMetadata) {
      tokenUsage = {
        promptTokens: response.usageMetadata.promptTokenCount ?? null,
        candidatesTokens: response.usageMetadata.candidatesTokenCount ?? null,
        totalTokens: response.usageMetadata.totalTokenCount ?? null,
      };
    }

    const text =
      response?.text?.trim() ||
      'I retrieved the weather data, but could not generate a complete response. Please try again.';

    return {
      text,
      toolCalls: executedToolCalls,
      weatherCards,
      tokenUsage,
    };
  } catch (err) {
    throw mapGeminiError(err);
  }
}
