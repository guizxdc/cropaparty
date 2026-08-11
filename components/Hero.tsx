"use client";

import { Ticket } from "lucide-react";

export default function Hero() {
  const scrollToBuy = () => {
    document.getElementById("comprar")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden">
      {/* Ambient background tone behind the artwork */}
      <div className="absolute inset-0 bg-ink" aria-hidden="true" />
      <div className="absolute inset-0 bg-radial-fade" aria-hidden="true" />

      {/* Drifting gold glow particles ("smoke") — decorative, aria-hidden */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {[10, 25, 45, 65, 80, 92].map((left, i) => (
          <span
            key={left}
            className="absolute bottom-0 rounded-full bg-gold-300/40 blur-md animate-drift"
            style={{
              left: `${left}%`,
              width: `${6 + (i % 3) * 4}px`,
              height: `${6 + (i % 3) * 4}px`,
              animationDelay: `${i * 1.3}s`,
              animationDuration: `${7 + i}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-2xl w-full px-4 pt-20 sm:pt-24 pb-8 sm:pb-12">
        {/* Official CROPA FEST artwork — replace /public/hero.png to update it */}
        <div className="animate-fadeUp rounded-2xl overflow-hidden shadow-goldGlowLg ring-1 ring-gold-400/25">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero.png"
            alt="CROPA FEST — Vem aí! 12 de Setembro, Sábado. Ingresso R$15 + bebida da sua preferência."
            className="w-full h-auto block"
          />
        </div>

        <button
          onClick={scrollToBuy}
          className="mt-6 w-full sm:w-auto sm:mx-auto sm:flex inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient px-8 py-4 text-base sm:text-lg font-bold text-ink shadow-goldGlow transition-transform duration-300 hover:scale-105 hover:shadow-goldGlowLg animate-pulseGlow"
        >
          <Ticket size={20} strokeWidth={2.5} />
          COMPRAR INGRESSO
        </button>
      </div>
    </section>
  );
}
