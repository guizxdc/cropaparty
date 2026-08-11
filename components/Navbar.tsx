"use client";

import { Ticket } from "lucide-react";

export default function Navbar() {
  const scrollToBuy = () => {
    document.getElementById("comprar")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-ink/70 backdrop-blur-md border-b border-gold-700/30">
      <nav className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between">
        <span className="font-display text-xl tracking-wide text-bone">
          CROPA<span className="text-gold-300">FEST</span>
        </span>
        <button
          onClick={scrollToBuy}
          className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gold-gradient px-5 py-2 text-sm font-semibold text-ink transition-transform hover:scale-105"
        >
          <Ticket size={16} strokeWidth={2.5} />
          Comprar ingresso
        </button>
      </nav>
    </header>
  );
}
