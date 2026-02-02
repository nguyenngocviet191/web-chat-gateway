import { createOpenAI } from '@ai-sdk/openai';
import { streamText } from 'ai';

export const maxDuration = 30;

const openai = createOpenAI({
  baseURL: process.env.GATEWAY_BASE_URL || 'http://127.0.0.1:18789/v1',
  apiKey: process.env.GATEWAY_API_KEY || 'dummy',
});

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: openai('google/gemini-3-pro-preview'),
    messages,
  });

  return result.toDataStreamResponse();
}
