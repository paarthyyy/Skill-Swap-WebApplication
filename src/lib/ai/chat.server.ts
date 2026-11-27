import { convertToModelMessages, type UIMessage } from "ai";
import { createResponsesCall } from "./responses.server";

const SYSTEM = `You are Swappy, the friendly help assistant inside Skill Swap, a peer-to-peer skill exchange app for college students.
App pages: Home, Dashboard (overview, recommended students, activity), Sparks (AI-style matches), Discover (search and filter students by skill/category), Messages (chat with peers), My Profile (edit details and skills), Credits (balance and history).
How it works: students teach skills to earn Skill Credits and spend credits to learn. One learning session costs about 4 credits. Inviting a friend earns 5 credits.
Help users find their way around, pick skills to learn, write a good profile bio, and prepare for swap sessions. Keep answers short, warm and practical, using markdown lists when helpful.`;

export async function handleChat(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return Response.json({ error: "Invalid request" }, { status: 400 }); }
  const messages = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 60) {
    return Response.json({ error: "Invalid messages" }, { status: 400 });
  }
  const apiKey = process.env["LOVABLE_API_KEY"];
  if (!apiKey) return Response.json({ error: "The assistant isn't configured yet." }, { status: 500 });
  const modelMessages = await convertToModelMessages(messages as UIMessage[]);
  return createResponsesCall(
    request,
    { baseURL: "https://ai.gateway.lovable.dev/v1", apiKey, model: "openai/gpt-6-astra" },
    modelMessages,
    SYSTEM,
  ).response();
}
