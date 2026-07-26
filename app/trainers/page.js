"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import TrainerCard from "@/components/TrainerCard";

export default function TrainersPage() {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchTrainers() {
      const { data, error } = await supabase
        .from("trainers")
        .select("*")
        .order("id", { ascending: true });

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      setTrainers(data);
      setLoading(false);
    }

    fetchTrainers();
  }, []);

  return (
    <>
      <section className="pt-32 pb-20 bg-gym-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="px-4 py-2 bg-gym-red/10 border border-gym-red/30 rounded-full text-gym-red text-sm font-medium tracking-wide uppercase">
              Our Team
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mt-6 mb-6">
              MEET OUR <span className="text-gym-red">TRAINERS</span>
            </h1>
            <p className="text-lg text-gym-white/60 leading-relaxed">
              Our certified professionals bring years of experience and
              passion to help you reach your fitness goals.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gym-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading && (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-4 border-gym-red border-t-transparent rounded-full animate-spin" />
            </div>
          )}

          {error && (
            <div className="max-w-md mx-auto p-6 bg-red-500/10 border border-red-500/30 rounded-2xl text-center">
              <p className="text-red-400 font-medium">
                Failed to load trainers
              </p>
              <p className="text-red-400/60 text-sm mt-1">{error}</p>
            </div>
          )}

          {!loading && !error && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {trainers.map((trainer) => (
                <TrainerCard key={trainer.id} {...trainer} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
