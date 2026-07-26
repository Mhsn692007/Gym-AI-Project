"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import TrainerCard from "@/components/TrainerCard";

export default function FeaturedTrainers() {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchTrainers() {
      const { data, error } = await supabase
        .from("trainers")
        .select("*")
        .order("id", { ascending: true })
        .limit(3);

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

  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <div className="w-10 h-10 border-4 border-gym-red border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto p-6 bg-red-500/10 border border-red-500/30 rounded-2xl text-center">
        <p className="text-red-400 font-medium">Failed to load trainers</p>
        <p className="text-red-400/60 text-sm mt-1">{error}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
      {trainers.map((trainer) => (
        <TrainerCard key={trainer.id} {...trainer} />
      ))}
    </div>
  );
}
