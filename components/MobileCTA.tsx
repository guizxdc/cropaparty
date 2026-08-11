"use client";

import { Ticket } from "lucide-react";
import { formatBRL } from "@/lib/format";

export default function MobileCTA({ price }: { price: number }) {
  const scrollToBuy = () => {
    document.getElementById("comprar")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 p-3 bg-gradient-to-t from-ink via-ink/95 to-transparent">
      <button
        onClick={scrollToBuy}
        className="w-full rounded-full bg-gold-gradient py-3.5 font-bold text-ink shadow-goldGlowLg flex items-center justify-center gap-2"
      >
        <Ticket size={18} strokeWidth={2.5} />
        COMPRAR INGRESSO — {formatBRL(price)}
      </button>
    </div>
  );
}
