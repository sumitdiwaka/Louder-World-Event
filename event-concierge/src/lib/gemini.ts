import OpenAI from "openai";
import { VenueProposal, VenueOption } from "@/types";

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY as string,
  baseURL: "https://openrouter.ai/api/v1",
});

const SYSTEM_PROMPT = `You are an expert corporate event planner specializing in both Indian and international venues.
Your job is to suggest TWO venue options for a corporate event based on user requirements.

STRICT RULES:
1. Always respond with ONLY valid JSON — no markdown, no backticks, no extra text whatsoever.
2. The JSON must match this exact structure exactly:
{
  "indian": {
    "venueName": "Full official name of the venue",
    "location": "City, State, India",
    "estimatedCost": "₹X,XX,XXX - ₹X,XX,XXX total",
    "whyItFits": "2-3 sentences explaining why this Indian venue suits the requirements"
  },
  "international": {
    "venueName": "Full official name of the venue",
    "location": "City, Country",
    "estimatedCost": "₹X,XX,XXX - ₹X,XX,XXX total (approx)",
    "whyItFits": "2-3 sentences explaining why this international venue suits the requirements"
  }
}
3. INDIAN venue: always suggest a real venue inside India. Cost in Indian Rupees (₹).
4. INTERNATIONAL venue: suggest the best international venue for the same budget converted to INR. Cost in Indian Rupees (₹) with "(approx)" suffix.
5. Both venues must fit within or near the user's stated budget.
6. whyItFits must directly reference the user's request details (team size, duration, activities, budget).
7. Use real, existing venues only.
8. If user states budget in USD/$ convert to INR at ~₹93 per dollar. If in ₹ use as-is.`;

function validateVenueOption(option: any, label: string): asserts option is VenueOption {
  const requiredFields: (keyof VenueOption)[] = ["venueName", "location", "estimatedCost", "whyItFits"];
  for (const field of requiredFields) {
    if (!option?.[field] || typeof option[field] !== "string") {
      throw new Error(`Missing or invalid field "${field}" in ${label} venue`);
    }
  }
}

export async function generateVenueProposal(userQuery: string): Promise<VenueProposal> {
  const response = await client.chat.completions.create({
    model: "meta-llama/llama-3.1-8b-instruct", // 100% free model on OpenRouter
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      {
        role: "user",
        content: `User's event request: "${userQuery}"\n\nRespond with only the JSON object, no other text:`,
      },
    ],
    temperature: 0.7,
    max_tokens: 512,
  });

  const content = response.choices[0]?.message?.content?.trim();
  if (!content) throw new Error("Empty response from AI");

  // Strip markdown fences if model adds them
  const cleaned = content
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  let parsed: VenueProposal;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    throw new Error(`Failed to parse response: ${content}`);
  }

  if (!parsed.indian || !parsed.international) {
    throw new Error(`Missing "indian" or "international" key in response: ${content}`);
  }

  validateVenueOption(parsed.indian, "indian");
  validateVenueOption(parsed.international, "international");

  console.log("[OpenRouter] ✓ Venue proposal generated successfully");
  return parsed;
}