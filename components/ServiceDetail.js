"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";

export default function ServiceDetail({ service }) {
  const [trainer, setTrainer] = useState(null);

  useEffect(() => {
    if (!service?.trainer) return;

    async function fetchTrainer() {
      const { data } = await supabase
        .from("trainers")
        .select("*")
        .ilike("name", service.trainer)
        .single();

      if (data) setTrainer(data);
    }

    fetchTrainer();
  }, [service?.trainer]);

  if (!service) {
    return (
      <section className="pt-32 pb-20 bg-gym-black min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-black text-white mb-4">
            Service Not Found
          </h1>
          <Link
            href="/services"
            className="text-gym-red hover:underline font-medium"
          >
            Back to Services
          </Link>
        </div>
      </section>
    );
  }

  const words = service.title.toUpperCase().split(" ");

  return (
    <>
      <section className="pt-32 pb-20 bg-gym-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="px-4 py-2 bg-gym-red/10 border border-gym-red/30 rounded-full text-gym-red text-sm font-medium tracking-wide uppercase">
              Our Services
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mt-6 mb-6">
              {words.map((word, i) => (
                <span key={word}>
                  {i === words.length - 1 ? (
                    <span className="text-gym-red">{word}</span>
                  ) : (
                    word + " "
                  )}
                </span>
              ))}
            </h1>
            <p className="text-lg text-gym-white/60 leading-relaxed">
              {service.shortDescription}
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gym-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-white mb-6">
                About This Service
              </h2>
              <p className="text-gym-white/60 leading-relaxed mb-8">
                {service.fullDescription}
              </p>

              <h3 className="text-xl font-bold text-white mb-4">
                What You&apos;ll Get
              </h3>
              <ul className="space-y-3 mb-8">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-gym-red mt-0.5 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gym-white/60">{benefit}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/membership"
                className="inline-block px-8 py-4 bg-gym-red hover:bg-gym-red-dark text-white font-bold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-gym-red/25"
              >
                Get Started
              </Link>
            </div>

            {service.trainer && (
              <div className="lg:col-span-1">
                <div className="bg-gym-gray rounded-2xl border border-gym-gray-light/50 overflow-hidden sticky top-24">
                  <div className="relative aspect-[4/3] bg-gradient-to-br from-gym-gray-light to-gym-dark flex items-center justify-center overflow-hidden">
                    {trainer?.image_url ? (
                      <Image
                        src={trainer.image_url}
                        alt={trainer.name}
                        fill
                        sizes="33vw"
                        className="object-cover"
                        unoptimized
                      />
                    ) : (
                      <div className="w-24 h-24 rounded-full bg-gym-red/20 flex items-center justify-center">
                        <svg
                          className="w-12 h-12 text-gym-red/60"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h4 className="text-lg font-bold text-white mb-1">
                      {service.trainer}
                    </h4>
                    <p className="text-gym-red text-sm font-medium mb-1">
                      {trainer?.specialization || service.title}
                    </p>
                    {trainer?.experience && (
                      <p className="text-gym-white/40 text-xs mb-3">
                        {trainer.experience} years experience
                      </p>
                    )}
                    {trainer?.bio && (
                      <p className="text-gym-white/50 text-sm leading-relaxed">
                        {trainer.bio}
                      </p>
                    )}
                    {!trainer && (
                      <p className="text-gym-white/50 text-sm leading-relaxed">
                        Certified specialist dedicated to helping you achieve
                        results in {service.title.toLowerCase()}.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
