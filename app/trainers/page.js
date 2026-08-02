"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import TrainerCard from "@/components/TrainerCard";
import PageHero from "@/components/PageHero";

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
      <PageHero
        title="MEET OUR"
        highlight="TRAINERS"
        subtitle="Our certified professionals bring years of experience and passion to help you reach your fitness goals."
        backgroundImage="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1920&q=80"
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
