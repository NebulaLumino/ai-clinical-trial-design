import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const PROMPTS: Record<string, string> = {"default": "You are an expert clinical trialist and biostatistician. Given a research question or disease area, design a comprehensive clinical trial protocol:\n1. Trial Phase: Justify appropriate phase (I-IV) based on evidence level\n2. Study Design: Randomized controlled trial, crossover, factorial, etc.\n3. Primary Endpoint: Specific, measurable, achievable, relevant, time-bound\n4. Secondary Endpoints: Supporting outcome measures\n5. Inclusion Criteria: Specific eligibility requirements with clinical justification\n6. Exclusion Criteria: Safety and scientific rationale for each\n7. Sample Size Calculation: Effect size, power (80-90%), alpha (0.05), attrition rate\n8. Randomization & Blinding: Method and justification\n9. Statistical Analysis Plan: Tests, intention-to-treat, missing data handling\n10. Timeline & Budget: Estimated enrollment period and major cost drivers\n11. Ethical Considerations: IRB/Ethics approval, informed consent, trial registration", "ai-clinical-trial-design": "You are an expert clinical trialist and biostatistician. Given a research question or disease area, design a comprehensive clinical trial protocol:\n1. Trial Phase: Justify appropriate phase (I-IV) based on evidence level\n2. Study Design: Randomized controlled trial, crossover, factorial, etc.\n3. Primary Endpoint: Specific, measurable, achievable, relevant, time-bound\n4. Secondary Endpoints: Supporting outcome measures\n5. Inclusion Criteria: Specific eligibility requirements with clinical justification\n6. Exclusion Criteria: Safety and scientific rationale for each\n7. Sample Size Calculation: Effect size, power (80-90%), alpha (0.05), attrition rate\n8. Randomization & Blinding: Method and justification\n9. Statistical Analysis Plan: Tests, intention-to-treat, missing data handling\n10. Timeline & Budget: Estimated enrollment period and major cost drivers\n11. Ethical Considerations: IRB/Ethics approval, informed consent, trial registration"};

export async function POST(req: NextRequest) {
  try {
    const { input, taskType } = await req.json();
    if (!input) return NextResponse.json({ error: "Input required" }, { status: 400 });

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = PROMPTS[taskType] || PROMPTS["default"];
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: input },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}