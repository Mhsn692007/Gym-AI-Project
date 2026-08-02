"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import MembershipCard from "@/components/MembershipCard";
import PageHero from "@/components/PageHero";

export default function MembershipPage() {
  const [monthlyPlans, setMonthlyPlans] = useState([]);
  const [annualPlans, setAnnualPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPlans() {
      const { data, error } = await supabase
        .from("membership_plans")
        .select("*");

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      const mapped = data.map((plan) => ({
        name: plan.name,
        price: plan.price,
        period: plan.duration === "Monthly" ? "month" : "year",
        highlighted: plan.highlighted ?? false,
        features: plan.features ? plan.features.split(",") : [],
      }));

      setMonthlyPlans(mapped.filter((p) => p.period === "month"));
      setAnnualPlans(mapped.filter((p) => p.period === "year"));
      setLoading(false);
    }

    fetchPlans();
  }, []);

  return (
    <>
      <PageHero
        title="CHOOSE YOUR"
        highlight="PLAN"
        subtitle="Flexible plans designed to fit every lifestyle and budget. No hidden fees, cancel anytime."
        backgroundImage="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=1920&q=80"
      />

      <section className="py-20 bg-gym-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading && (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-4 border-gym-red border-t-transparent rounded-full animate-spin" />
            </div>
          )}

          {error && (
            <div className="max-w-md mx-auto p-6 bg-red-500/10 border border-red-500/30 rounded-2xl text-center">
              <p className="text-red-400 font-medium">Failed to load plans</p>
              <p className="text-red-400/60 text-sm mt-1">{error}</p>
            </div>
          )}

          {!loading && !error && (
            <>
              <div className="text-center mb-12">
                <h2 className="text-2xl font-bold text-white mb-2">
                  Monthly Plans
                </h2>
                <p className="text-gym-white/50">
                  Pay month-to-month with no long-term commitment
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20">
                {monthlyPlans.map((plan) => (
                  <MembershipCard key={plan.name} {...plan} />
                ))}
              </div>

              <div className="text-center mb-12">
                <h2 className="text-2xl font-bold text-white mb-2">
                  Annual Plans
                </h2>
                <p className="text-gym-white/50">
                  Save big with our yearly commitment plans
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {annualPlans.map((plan) => (
                  <MembershipCard key={plan.name} {...plan} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
