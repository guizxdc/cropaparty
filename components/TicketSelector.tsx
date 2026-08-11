"use client";

import { Minus, Plus } from "lucide-react";

const PRICE = 15;
const MAX_TICKETS = 10;

function formatBRL(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function TicketSelector({
  quantity,
  onChangeQuantity,
  onContinue,
}: {
  quantity: number;
  onChangeQuantity: (q: number) => void;
  onContinue: () => void;
}) {
  const total = quantity * PRICE;

  const dec = () => onChangeQuantity(Math.max(1, quantity - 1));
  const inc = () => onChangeQuantity(Math.min(MAX_TICKETS, quantity + 1));

  return (
    <div className="p-6 sm:p-8">
      <p className="text-xs uppercase tracking-[0.25em] text-gold-300 font-semibold">
        Passo 1 de 3
      </p>
      <h3 className="font-display text-2xl sm:text-3xl mt-1 text-bone">
        Quantos ingressos?
      </h3>

      <div className="mt-6 flex items-center justify-between glass rounded-2xl p-5">
        <div>
          <p className="text-sm text-bone/60">Preço unitário</p>
          <p className="text-2xl font-display text-gold-200">{formatBRL(PRICE)}</p>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={dec}
            aria-label="Diminuir quantidade"
            disabled={quantity <= 1}
            className="w-11 h-11 rounded-full border border-gold-400/40 flex items-center justify-center text-gold-200 transition hover:bg-gold-400/10 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <Minus size={18} />
          </button>
          <span className="w-8 text-center font-display text-2xl text-bone" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            onClick={inc}
            aria-label="Aumentar quantidade"
            disabled={quantity >= MAX_TICKETS}
            className="w-11 h-11 rounded-full border border-gold-400/40 flex items-center justify-center text-gold-200 transition hover:bg-gold-400/10 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <span className="text-bone/70">Total</span>
        <span className="font-display text-3xl text-transparent bg-clip-text bg-gold-gradient">
          {formatBRL(total)}
        </span>
      </div>

      <button
        onClick={onContinue}
        className="mt-7 w-full rounded-full bg-gold-gradient py-4 font-bold text-ink transition-transform hover:scale-[1.02] active:scale-[0.99]"
      >
        CONTINUAR PARA PAGAMENTO
      </button>
    </div>
  );
}

export { PRICE, MAX_TICKETS, formatBRL };
