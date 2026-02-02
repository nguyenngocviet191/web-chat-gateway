import { createOpenAI } from '@ai-sdk/openai';
import { streamText } from 'ai';

export const maxDuration = 30;

const openai = createOpenAI({
  baseURL: process.env.GATEWAY_BASE_URL || 'http://127.0.0.1:18789/v1',
  apiKey: process.env.GATEWAY_API_KEY || 'dummy',
});

export async function POST(req: Request) {
  const { messages } = await req.json();

  // Convert Vercel AI SDK v6+ UIMessages (parts) to standard ModelMessages (content)
  const coreMessages = messages.map((m: any) => {
    if (m.parts && !m.content) {
      return {
        ...m,
        content: m.parts
          .filter((p: any) => p.type === 'text')
          .map((p: any) => p.text)
          .join(''),
      };
    }
    return m;
  });

  const result = streamText({
    model: openai.chat('google/gemini-3-pro-preview'),
    messages: coreMessages,
  });

  return result.toTextStreamResponse();
}
