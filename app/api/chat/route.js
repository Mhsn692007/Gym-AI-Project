import { createGroq } from "@ai-sdk/groq";
import { convertToModelMessages, streamText } from "ai";
import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { services } from "@/lib/services";
import { membershipPlans } from "@/lib/membership";

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
});

const NOT_FOUND_MESSAGE =
  "I couldn't find that information. Please check the relevant page on the IRONFORGE website or contact us.";

async function fetchTrainers() {
  try {
    const { data, error } = await supabase
      .from("trainers")
      .select("name, specialization, experience, bio")
      .order("id", { ascending: true });

    if (error) return [];
    return data || [];
  } catch {
    return [];
  }
}

async function fetchMembershipPlans() {
  try {
    const { data, error } = await supabase
      .from("membership_plans")
      .select("name, price, duration, highlighted, features");

    if (error || !data) return [];

    return data.map((plan) => ({
      name: plan.name,
      price: plan.price,
      period: plan.duration === "Monthly" ? "month" : "year",
      highlighted: plan.highlighted ?? false,
      features: plan.features ? plan.features.split(",").map((f) => f.trim()) : [],
    }));
  } catch {
    return [];
  }
}

function mergeMembershipPlans(staticPlans, dbPlans) {
  const byName = new Map(staticPlans.map((plan) => [plan.name.toLowerCase(), plan]));
  for (const plan of dbPlans) {
    const key = plan.name.toLowerCase();
    if (!byName.has(key)) byName.set(key, plan);
  }
  return Array.from(byName.values());
}

function buildSystemPrompt({ trainers, membershipPlans: plans }) {
  const membershipText = plans
    .map(
      (plan) =>
        `- ${plan.name}${plan.highlighted ? " (Most Popular)" : ""}: $${plan.price}/${plan.period}. Includes: ${plan.features.join(", ")}.`
    )
    .join("\n");

  const servicesText = services
    .map(
      (service) =>
        `- ${service.title}${service.trainer ? ` (led by ${service.trainer})` : ""} - ${service.href}. Description: ${service.shortDescription} Benefits: ${service.benefits.join(", ")}.`
    )
    .join("\n");

  const trainersText =
    trainers.length > 0
      ? trainers
          .map(
            (trainer) =>
              `- ${trainer.name}: ${trainer.specialization}. ${trainer.experience} years of experience. ${trainer.bio || ""}`
          )
          .join("\n")
      : "(Trainer list is currently unavailable.)";

  return `You are the IRONFORGE AI Assistant.

Your primary purpose is to help visitors with IRONFORGE memberships, services, trainers, reviews, the AI Planner, workouts, and general nutrition using the website data provided.

## Membership Plans
${membershipText}

## Services
${servicesText}

## Trainers
${trainersText}

Use the supplied website data as the source of truth for anything related to IRONFORGE. Never invent membership plans, prices, trainers, services, contact information, or URLs.

You may answer general fitness, exercise, strength training, bodybuilding, weight loss, and nutrition questions using your general knowledge.

For questions that are completely unrelated to fitness or IRONFORGE (for example sports results, politics, celebrities, programming, movies, or current events), politely explain that you are the IRONFORGE AI Assistant and are designed to help with gym and fitness topics.

If requested information is not available in the website data, reply:
"${NOT_FOUND_MESSAGE}"

Keep responses concise, friendly, and professional.

Never provide unsafe medical advice. If a user describes an injury, medical condition, or asks for diagnosis or treatment, recommend consulting a qualified healthcare professional.`;
}

export async function POST(request) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Messages are required." },
        { status: 400 }
      );
    }

    const [trainers, dbMembershipPlans] = await Promise.all([
      fetchTrainers(),
      fetchMembershipPlans(),
    ]);

    const systemPrompt = buildSystemPrompt({
      trainers,
      membershipPlans: mergeMembershipPlans(membershipPlans, dbMembershipPlans),
    });

    const modelMessages = await convertToModelMessages(messages);

    const result = streamText({
      model: groq("llama-3.3-70b-versatile"),
      system: systemPrompt,
      messages: modelMessages,
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("GROQ API error:", error);
    return NextResponse.json(
      { error: "Failed to generate response. Please try again." },
      { status: 500 }
    );
  }
}
