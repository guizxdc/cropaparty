"use client";

import { useState } from "react";
import { ArrowLeft, Copy, Check, TriangleAlert } from "lucide-react";
import { formatBRL } from "./TicketSelector";

const PIX_KEY = "09261815561";

export default function PixPayment({
  total,
  onBack,
  onContinue,
}: {
  total: number;
  onBack: () => void;
  onContinue: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PIX_KEY);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="p-6 sm:p-8">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1 text-sm text-bone/60 hover:text-gold-200 transition"
      >
        <ArrowLeft size={15} /> Voltar
      </button>

      <p className="text-xs uppercase tracking-[0.25em] text-gold-300 font-semibold mt-4">
        Passo 3 de 3
      </p>
      <h3 className="font-display text-2xl sm:text-3xl mt-1 text-bone">
        PAGAMENTO VIA PIX
      </h3>

      <div className="mt-6 glass rounded-2xl p-5">
        <p className="text-sm text-bone/60">Valor do pedido</p>
        <p className="font-display text-3xl text-gold-200">{formatBRL(total)}</p>
      </div>

      <p className="mt-5 text-sm text-bone/70 leading-relaxed">
        Faça o Pix no valor exato do pedido para a chave abaixo.
      </p>

      <div className="mt-3">
        <label className="text-xs text-bone/60 uppercase tracking-wide">Chave Pix</label>
        <div className="mt-1.5 flex items-center gap-2">
          <span className="flex-1 rounded-xl bg-ink/60 border border-gold-400/25 px-4 py-3 text-bone font-mono tracking-wide">
            {PIX_KEY}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-xl bg-gold-gradient px-4 py-3 font-semibold text-ink flex items-center gap-2 transition-transform hover:scale-105 active:scale-95 shrink-0"
          >
            {copied ? <Check size={17} /> : <Copy size={17} />}
            <span className="hidden xs:inline">{copied ? "Copiada!" : "Copiar"}</span>
          </button>
        </div>
        {copied && (
          <p className="text-xs text-gold-200 mt-1.5" role="status">
            Chave Pix copiada!
          </p>
        )}
      </div>

      <div className="mt-5 flex items-start gap-2 rounded-xl border border-gold-400/30 bg-gold-400/5 px-4 py-3">
        <TriangleAlert size={18} className="text-gold-300 shrink-0 mt-0.5" />
        <p className="text-sm text-gold-100">
          Confira o valor antes de realizar o pagamento.
        </p>
      </div>

      <button
        onClick={onContinue}
        className="mt-7 w-full rounded-full bg-gold-gradient py-4 font-bold text-ink transition-transform hover:scale-[1.02] active:scale-[0.99]"
      >
        JÁ FIZ O PIX, CONTINUAR
      </button>
    </div>
  );
}
