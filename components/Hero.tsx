"use client";

import { CalendarDays, CupSoda, Ticket } from "lucide-react";

export default function Hero() {
  const scrollToBuy = () => {
    document.getElementById("comprar")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[100svh] flex items-end sm:items-center overflow-hidden">
      {/* Background image — replace /public/hero.png with the CROPA FEST flyer/photo */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/hero.png')" }}
        role="img"
        aria-label="CROPA FEST"
      />
      {/* Dark gradient overlay for legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/50" />
      <div className="absolute inset-0 bg-radial-fade" />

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

      <div className="relative z-10 mx-auto max-w-6xl w-full px-5 pb-28 sm:pb-16 pt-32 sm:pt-24">
        <div className="animate-fadeUp max-w-xl">
          <p className="font-display text-gold-300 tracking-[0.35em] text-sm sm:text-base">
            VEM AÍ
          </p>
          <h1 className="font-display font-display-tight text-6xl sm:text-8xl leading-[0.95] mt-2 text-bone drop-shadow-[0_4px_30px_rgba(0,0,0,0.6)]">
            CROPA
            <br />
            <span className="text-transparent bg-clip-text bg-gold-gradient">FEST</span>
          </h1>
          <p className="mt-4 font-display text-xl sm:text-2xl text-gold-100 tracking-wide">
            A FESTA DA TROPA!
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <span className="glass rounded-full px-4 py-2 flex items-center gap-2 text-sm">
              <CalendarDays size={16} className="text-gold-300" />
              12 de Setembro — Sábado
            </span>
            <span className="glass rounded-full px-4 py-2 flex items-center gap-2 text-sm">
              <Ticket size={16} className="text-gold-300" />
              Ingresso R$ 15
            </span>
            <span className="glass rounded-full px-4 py-2 flex items-center gap-2 text-sm">
              <CupSoda size={16} className="text-gold-300" />
              + bebida da sua preferência
            </span>
          </div>

          <button
            onClick={scrollToBuy}
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-gold-gradient px-8 py-4 text-base sm:text-lg font-bold text-ink shadow-goldGlow transition-transform duration-300 hover:scale-105 hover:shadow-goldGlowLg animate-pulseGlow"
          >
            <Ticket size={20} strokeWidth={2.5} />
            COMPRAR INGRESSO
          </button>
        </div>
      </div>
    </section>
  );
}
