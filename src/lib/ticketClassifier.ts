 import OpenAI from "openai";
import { AIClassification } from "@/types/ticket";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function classifyTicket(
  title: string,
  description: string
): Promise<AIClassification> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini", // fast + cheap + stable
      temperature: 0.2,
      messages: [
        {
          role: "system",
          content: `
You are an expert IT support ticket classifier.
Return ONLY valid JSON.
Classification rules:
- Categories: Network, Security, Hardware, Application, Infrastructure, Other
- Priority:
   High = system down / multiple users / security issue
   Medium = single user business impact
   Low = minor inconvenience
- SLA risk true if High priority
Return JSON with:
{
  "category": string,
  "priority": "Low" | "Medium" | "High",
  "sla_risk": boolean,
  "resolver_group": string,
  "duplicate_probability": number,
  "reasoning": string,
  "confidence_score": number,
  "key_factors": string[]
}
`,
        },
        {
          role: "user",
          content: `Title: ${title}\nDescription: ${description}`,
        },
      ],
    });

    const content = response.choices[0].message.content;

    if (!content) throw new Error("No response from AI");

    return JSON.parse(content) as AIClassification;
  } catch (error) {
    console.error("AI classification error:", error);

    // Safe fallback (hackathon protection)
    return {
      category: "Other",
      priority: "Medium",
      sla_risk: false,
      resolver_group: "General Support",
      duplicate_probability: 0,
      reasoning: "Fallback classification due to AI error.",
      confidence_score: 50,
      key_factors: ["Fallback mode"],
    };
  }
}
