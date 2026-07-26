"use client";

import { useState } from "react";

const TABS = [
  {
    id: "schedule",
    label: "Schedule",
    keywords: [
      "weekly workout schedule",
      "workout schedule",
      "weekly schedule",
    ],
    iconPath:
      "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  },
  {
    id: "exercises",
    label: "Exercises",
    keywords: [
      "exercises",
      "exercise program",
      "exercise list",
      "exercise plan",
    ],
    iconPath: "M13 10V3L4 14h7v7l9-11h-7z",
  },
  {
    id: "cardio",
    label: "Cardio",
    keywords: ["cardio recommendations", "cardiovascular", "cardio"],
    iconPath:
      "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
  },
  {
    id: "recovery",
    label: "Recovery",
    keywords: ["recovery advice", "rest and recovery", "recovery"],
    iconPath:
      "M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z",
  },
  {
    id: "nutrition",
    label: "Nutrition",
    keywords: ["nutrition tips", "diet and nutrition", "nutrition"],
    iconPath:
      "M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z",
  },
];

const GOAL_LABELS = {
  "lose-weight": "Lose Weight",
  "build-muscle": "Build Muscle",
  endurance: "Improve Endurance",
  strength: "Increase Strength",
  flexibility: "Better Flexibility",
  general: "General Fitness",
};

const EXPERIENCE_LABELS = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

function parsePlanMarkdown(text) {
  const lines = text.split("\n");
  const elements = [];
  let key = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith("## ")) {
      elements.push(
        <h3
          key={key++}
          className="text-lg font-bold text-white mt-8 mb-4 pb-2 border-b border-gym-gray-light/50"
        >
          {line.replace("## ", "")}
        </h3>,
      );
    } else if (line.startsWith("### ")) {
      elements.push(
        <h4
          key={key++}
          className="text-base font-semibold text-gym-red mt-5 mb-2"
        >
          {line.replace("### ", "")}
        </h4>,
      );
    } else if (line.startsWith("- ") || line.startsWith("* ")) {
      const content = line.replace(/^[-*]\s+/, "");
      elements.push(
        <li
          key={key++}
          className="text-gym-white/80 text-sm leading-relaxed ml-4 mb-1 list-disc"
        >
          <span
            dangerouslySetInnerHTML={{
              __html: formatInlineMarkdown(content),
            }}
          />
        </li>,
      );
    } else if (/^\d+\.\s/.test(line)) {
      const content = line.replace(/^\d+\.\s+/, "");
      elements.push(
        <li
          key={key++}
          className="text-gym-white/80 text-sm leading-relaxed ml-4 mb-1 list-decimal"
        >
          <span
            dangerouslySetInnerHTML={{
              __html: formatInlineMarkdown(content),
            }}
          />
        </li>,
      );
    } else if (line.trim() === "") {
      elements.push(<div key={key++} className="h-2" />);
    } else {
      elements.push(
        <p
          key={key++}
          className="text-gym-white/80 text-sm leading-relaxed mb-2"
          dangerouslySetInnerHTML={{
            __html: formatInlineMarkdown(line),
          }}
        />,
      );
    }
  }

  return elements;
}

function formatInlineMarkdown(text) {
  return text
    .replace(
      /\*\*(.+?)\*\*/g,
      '<strong class="text-white font-semibold">$1</strong>',
    )
    .replace(/\*(.+?)\*/g, '<em class="text-gym-white/90">$1</em>');
}

function parsePlanResponse(text) {
  const sections = {};
  const lines = text.split("\n");
  let currentTab = null;
  let currentContent = [];

  for (const line of lines) {
    if (line.startsWith("## ")) {
      if (currentTab && currentContent.length > 0) {
        sections[currentTab] = currentContent.join("\n").trim();
      }

      const heading = line.replace("## ", "").trim().toLowerCase();
      currentTab = null;

      for (const tab of TABS) {
        if (
          tab.keywords.some(
            (kw) => heading.includes(kw) || kw.includes(heading),
          )
        ) {
          currentTab = tab.id;
          break;
        }
      }

      currentContent = [];
    } else if (currentTab) {
      currentContent.push(line);
    }
  }

  if (currentTab && currentContent.length > 0) {
    sections[currentTab] = currentContent.join("\n").trim();
  }

  return {
    sections,
    parseFailed: Object.keys(sections).length === 0,
  };
}

export default function AiPlannerPage() {
  const [formData, setFormData] = useState({
    age: "",
    weight: "",
    height: "",
    goal: "",
    experience: "",
    daysPerWeek: "",
    duration: "",
    equipment: "",
    injuries: "",
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState("");
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("schedule");
  const [parsedSections, setParsedSections] = useState({});
  const [parseFailed, setParseFailed] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsGenerating(true);
    setError("");
    setGeneratedPlan("");
    setActiveTab("schedule");
    setParsedSections({});
    setParseFailed(false);

    try {
      const res = await fetch("/api/generate-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to generate plan.");
      }

      setGeneratedPlan(data.plan);

      const { sections, parseFailed } = parsePlanResponse(data.plan);
      setParsedSections(sections);
      setParseFailed(parseFailed);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <>
      <section className="pt-32 pb-20 bg-gym-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-gym-red/10 border border-gym-red/30 rounded-full text-gym-red text-sm font-medium tracking-wide uppercase">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              AI Powered
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mt-6 mb-6">
              AI FITNESS <span className="text-gym-red">PLANNER</span>
            </h1>
            <p className="text-lg text-gym-white/60 leading-relaxed">
              Tell us about yourself and your goals, and our AI will generate
              a personalized workout plan just for you.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gym-dark">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="p-8 bg-gym-gray rounded-2xl border border-gym-gray-light/50">
              <h2 className="text-xl font-bold text-white mb-6">
                Personal Info
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gym-white/70 mb-2">
                    Age
                  </label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gym-dark border border-gym-gray-light/50 rounded-lg text-white placeholder-gym-white/30 focus:outline-none focus:border-gym-red transition-colors"
                    placeholder="25"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gym-white/70 mb-2">
                    Weight (lbs)
                  </label>
                  <input
                    type="number"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gym-dark border border-gym-gray-light/50 rounded-lg text-white placeholder-gym-white/30 focus:outline-none focus:border-gym-red transition-colors"
                    placeholder="170"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gym-white/70 mb-2">
                    Height
                  </label>
                  <input
                    type="text"
                    name="height"
                    value={formData.height}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gym-dark border border-gym-gray-light/50 rounded-lg text-white placeholder-gym-white/30 focus:outline-none focus:border-gym-red transition-colors"
                    placeholder="5'10&quot;"
                  />
                </div>
              </div>
            </div>

            <div className="p-8 bg-gym-gray rounded-2xl border border-gym-gray-light/50">
              <h2 className="text-xl font-bold text-white mb-6">
                Fitness Goals
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gym-white/70 mb-2">
                    Primary Goal
                  </label>
                  <select
                    name="goal"
                    value={formData.goal}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gym-dark border border-gym-gray-light/50 rounded-lg text-white focus:outline-none focus:border-gym-red transition-colors"
                  >
                    <option value="">Select your goal</option>
                    <option value="lose-weight">Lose Weight</option>
                    <option value="build-muscle">Build Muscle</option>
                    <option value="endurance">Improve Endurance</option>
                    <option value="strength">Increase Strength</option>
                    <option value="flexibility">Better Flexibility</option>
                    <option value="general">General Fitness</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gym-white/70 mb-2">
                    Experience Level
                  </label>
                  <select
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gym-dark border border-gym-gray-light/50 rounded-lg text-white focus:outline-none focus:border-gym-red transition-colors"
                  >
                    <option value="">Select level</option>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gym-white/70 mb-2">
                    Days Per Week
                  </label>
                  <select
                    name="daysPerWeek"
                    value={formData.daysPerWeek}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gym-dark border border-gym-gray-light/50 rounded-lg text-white focus:outline-none focus:border-gym-red transition-colors"
                  >
                    <option value="">Select days</option>
                    <option value="2">2 days</option>
                    <option value="3">3 days</option>
                    <option value="4">4 days</option>
                    <option value="5">5 days</option>
                    <option value="6">6 days</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gym-white/70 mb-2">
                    Session Duration
                  </label>
                  <select
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gym-dark border border-gym-gray-light/50 rounded-lg text-white focus:outline-none focus:border-gym-red transition-colors"
                  >
                    <option value="">Select duration</option>
                    <option value="30">30 minutes</option>
                    <option value="45">45 minutes</option>
                    <option value="60">60 minutes</option>
                    <option value="90">90 minutes</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="p-8 bg-gym-gray rounded-2xl border border-gym-gray-light/50">
              <h2 className="text-xl font-bold text-white mb-6">
                Additional Info
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gym-white/70 mb-2">
                    Available Equipment
                  </label>
                  <textarea
                    name="equipment"
                    value={formData.equipment}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-3 bg-gym-dark border border-gym-gray-light/50 rounded-lg text-white placeholder-gym-white/30 focus:outline-none focus:border-gym-red transition-colors resize-none"
                    placeholder="e.g., Full gym, dumbbells, barbells, machines, cables..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gym-white/70 mb-2">
                    Injuries or Limitations
                  </label>
                  <textarea
                    name="injuries"
                    value={formData.injuries}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-3 bg-gym-dark border border-gym-gray-light/50 rounded-lg text-white placeholder-gym-white/30 focus:outline-none focus:border-gym-red transition-colors resize-none"
                    placeholder="e.g., Lower back pain, knee issues, shoulder injury..."
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isGenerating}
              className="w-full py-4 bg-gym-red hover:bg-gym-red-dark text-white font-bold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-gym-red/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {isGenerating ? (
                <>
                  <svg
                    className="w-5 h-5 animate-spin"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Generating Your Plan...
                </>
              ) : (
                <>
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                  Generate My Workout Plan
                </>
              )}
            </button>
          </form>

          {error && (
            <div className="mt-8 p-6 bg-red-900/20 border border-red-500/30 rounded-2xl">
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          {generatedPlan && (
            <div className="mt-12 space-y-6">
              <div className="p-6 bg-gym-gray rounded-2xl border border-gym-gray-light/50">
                <div className="flex items-center gap-3 mb-5">
                  <svg
                    className="w-5 h-5 text-gym-red"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <h2 className="text-lg font-bold text-white">
                    Your Personalized Plan
                  </h2>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                  <div>
                    <p className="text-xs text-gym-white/40 uppercase tracking-wider mb-1">
                      Goal
                    </p>
                    <p className="text-sm font-medium text-white">
                      {GOAL_LABELS[formData.goal] || formData.goal || "—"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gym-white/40 uppercase tracking-wider mb-1">
                      Experience
                    </p>
                    <p className="text-sm font-medium text-white">
                      {EXPERIENCE_LABELS[formData.experience] ||
                        formData.experience ||
                        "—"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gym-white/40 uppercase tracking-wider mb-1">
                      Training Days
                    </p>
                    <p className="text-sm font-medium text-white">
                      {formData.daysPerWeek
                        ? `${formData.daysPerWeek} days/week`
                        : "—"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gym-white/40 uppercase tracking-wider mb-1">
                      Session Length
                    </p>
                    <p className="text-sm font-medium text-white">
                      {formData.duration
                        ? `${formData.duration} min`
                        : "—"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gym-white/40 uppercase tracking-wider mb-1">
                      Workout Split
                    </p>
                    <p className="text-sm font-medium text-white">
                      {formData.daysPerWeek
                        ? `${formData.daysPerWeek}-Day Split`
                        : "—"}
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
                role="tablist"
              >
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                      activeTab === tab.id
                        ? "bg-gym-red text-white shadow-lg shadow-gym-red/25"
                        : "bg-gym-gray text-gym-white/60 hover:text-white hover:bg-gym-gray-light/50 border border-gym-gray-light/50"
                    }`}
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d={tab.iconPath}
                      />
                    </svg>
                    {tab.label}
                  </button>
                ))}
              </div>

              <div
                role="tabpanel"
                className="p-8 bg-gym-gray rounded-2xl border border-gym-gray-light/50"
              >
                {parseFailed ? (
                  <div className="space-y-1">
                    {parsePlanMarkdown(generatedPlan)}
                  </div>
                ) : parsedSections[activeTab] ? (
                  <div className="space-y-1">
                    {parsePlanMarkdown(parsedSections[activeTab])}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gym-white/40 text-sm">
                      No content available for this section.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {!generatedPlan && !isGenerating && !error && (
            <div className="mt-12 p-8 bg-gym-gray rounded-2xl border border-gym-gray-light/50 text-center">
              <p className="text-gym-white/40 text-sm">
                Fill out the form above and click Generate to get your
                personalized AI workout plan.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
