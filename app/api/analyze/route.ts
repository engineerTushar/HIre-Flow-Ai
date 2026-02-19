import { NextResponse } from "next/server";
import { groq } from "@/lib/groq";
import { ANALYSIS_SYSTEM_PROMPT, constructUserPrompt } from "@/lib/prompt";

export async function POST(req: Request) {
    try {
        const { role, level, content, additionalInfo } = await req.json();

        if (!content || !role || !level) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const completion = await groq.chat.completions.create({
            messages: [
                { role: "system", content: ANALYSIS_SYSTEM_PROMPT },
                { role: "user", content: constructUserPrompt(role, level, content, additionalInfo) },
            ],
            model: "llama-3.3-70b-versatile",
            temperature: 0.3,
            response_format: { type: "json_object" },
        });

        const responseContent = completion.choices[0]?.message?.content;

        if (!responseContent) {
            throw new Error("Empty response from AI");
        }

        let parsedData;
        try {
            parsedData = JSON.parse(responseContent);
        } catch (e) {
            console.error("JSON Parse Error:", e, responseContent);
            return NextResponse.json({ error: "Failed to parse AI response" }, { status: 500 });
        }

        return NextResponse.json(parsedData);
    } catch (error) {
        console.error("Analysis Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
