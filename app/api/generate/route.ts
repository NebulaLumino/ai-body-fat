import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { method, gender, weight, waist, neck, height, hip, visualDescription, timeline, goals } = await req.json();

    if (!method) {
      return NextResponse.json({ error: "Estimation method is required." }, { status: 400 });
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = "You are an expert body composition analyst and sports nutritionist. Estimate body fat percentages from visual descriptions and anthropometric measurements.";

    let bfEstimation = "";
    if (method === "usnavy" || method === "both") {
      if (weight && waist && neck) {
        const h = height || "";
        if (gender === "male") {
          bfEstimation = `**US Navy Method Estimate (Male):**
- Weight: ${weight} kg, Waist: ${waist} cm, Neck: ${neck} cm
- Formula: BF% = 495 / (1.0324 - 0.19077 × log10(waist - neck) + 0.15456 × log10(height)) - 450
- Estimated body fat: provide a calculated estimate based on these measurements`;
        } else {
          bfEstimation = `**US Navy Method Estimate (Female):**
- Weight: ${weight} kg, Waist: ${waist} cm, Hip: ${hip || "N/A"} cm, Neck: ${neck} cm
- Estimated body fat: provide a calculated estimate based on these measurements`;
        }
      }
    }

    const userPrompt = `Provide a comprehensive body fat percentage estimate and visual progress tracking framework based on:

- Estimation Method: ${method}
- Gender: ${gender}
- US Navy Measurements: ${weight ? `Weight: ${weight}kg, Waist: ${waist}cm, Neck: ${neck}cm` : "Not provided"}
${gender === "female" && hip ? `- Hip: ${hip}cm` : ""}
- Visual Description: ${visualDescription || "Not provided"}
- Tracking Timeline: ${timeline || "Not provided"}
- Body Fat Goal: ${goals || "Not provided"}

${bfEstimation}

Please provide:

1. **Body Fat % Estimate** — Based on the visual description: "${visualDescription || 'not provided'}", and the US Navy measurements if provided, estimate a body fat percentage range. Include reasoning based on where fat is stored viscerally vs. subcutaneously for ${gender}.
2. **Visual Reference Guide** — Describe what ${gender} individuals typically look like at various body fat levels:
   - 8-10% (competitive bodybuilders)
   - 12-15% (fitness models, visible abs)
   - 15-18% (athletic, top 2-4 abs visible)
   - 18-22% (average fit)
   - 22-27% (average)
   - 27%+ (above average)
3. **Estimated Lean Mass** — Calculate estimated lean body mass if weight is ${weight || "provided"} and estimated BF% is determined.
4. **Visual Progress Tracking Framework** — Create a photo-based and measurement-based tracking system:
   - Which photos to take (angles, lighting, timing)
   - What measurements to track weekly/monthly (waist, hip, chest, arms, thighs)
   - How to use progress photos alongside scale weight
5. **Realistic Rate of Change** — Based on the timeline "${timeline || 'not specified'}", what is a realistic rate of body fat change per week/month?
6. **Progress Milestones** — Body fat % milestones and what physical changes to expect at each.
7. **Waist Circumference as Proxy** — Waist measurement as a simple proxy for visceral fat changes. Provide target waist ranges by body fat % for ${gender}.
8. **Measurement Frequency** — How often to measure and weigh yourself without becoming obsessive.

Format with clear sections and a reference table. Be honest about the limitations of estimation methods.`;

    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    });

    const output = completion.choices[0]?.message?.content || "No response generated.";

    return NextResponse.json({ output });
  } catch (error: any) {
    console.error("DeepSeek API error:", error?.message || error);
    return NextResponse.json(
      { error: "Failed to estimate body fat. Please try again." },
      { status: 500 }
    );
  }
}
