import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(request) {
  try {
    const body = await request.json();
    const { age, weight, height, goal, experience, daysPerWeek, duration, equipment, injuries } = body;

    if (!goal || !experience || !daysPerWeek) {
      return NextResponse.json(
        { error: "Goal, experience level, and days per week are required." },
        { status: 400 }
      );
    }

    const prompt = `You are an expert certified personal trainer and fitness coach. Generate a detailed, personalized fitness plan based on the following user profile:

- Age: ${age || "Not specified"}
- Weight: ${weight ? weight + " lbs" : "Not specified"}
- Height: ${height || "Not specified"}
- Primary Goal: ${goal}
- Experience Level: ${experience}
- Days Per Week: ${daysPerWeek}
- Session Duration: ${duration ? duration + " minutes" : "Not specified"}
- Available Equipment: ${equipment || "Not specified"}
- Injuries/Limitations: ${injuries || "None"}

Generate the plan in the following structured format. Use clear section headers and bullet points:

## Weekly Workout Schedule
Provide a day-by-day breakdown for ${daysPerWeek} days. For each day, include a theme (e.g., "Push Day", "Upper Body", "Cardio & Core").

## Exercises
For each workout day, list exercises with:
- Exercise name
- Number of sets
- Number of reps (or duration for timed exercises)
- Brief form tip

## Cardio Recommendations
Provide specific cardio recommendations (type, duration, frequency) tailored to the user's goal and experience level.

## Recovery Advice
Include recommendations for:
- Rest days
- Sleep
- Stretching/mobility work
- Active recovery

## Nutrition Tips
Provide general nutrition guidance aligned with the user's goal, including:
- Caloric approach (surplus/deficit/maintenance)
- Protein recommendations
- Meal timing suggestions
- Hydration tips

Keep the plan practical, safe, and appropriate for the user's experience level. If there are injuries or limitations mentioned, explicitly note how the plan accommodates them.`;

    const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash" });
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    return NextResponse.json({ plan: text });
  } catch (error) {
    console.error("Gemini API error:", error);
    return NextResponse.json(
      { error: "Failed to generate plan. Please try again." },
      { status: 500 }
    );
  }
}
