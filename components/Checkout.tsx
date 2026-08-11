"use client";

import { useState } from "react";
import { ArrowLeft, User, Phone } from "lucide-react";

export default function Checkout({
  quantity,
  names,
  whatsapp,
  onChangeNames,
  onChangeWhatsapp,
  onBack,
  onContinue,
}: {
  quantity: number;
  names: string[];
  whatsapp: string;
  onChangeNames: (names: string[]) => void;
  onChangeWhatsapp: (value: string) => void;
  onBack: () => void;
  onContinue: () => void;
}) {
  const [touched, setTouched] = useState(false);

  const namesValid = names.every((n) => n.trim().length > 1);
  const whatsappValid = whatsapp.trim().replace(/\D/g, "").length >= 10;
  const isValid = namesValid && whatsappValid;

  const handleNameChange = (index: number, value: string) => {
    const next = [...names];
    next[index] = value;
    onChangeNames(next);
  };

  const handleContinue = () => {
    setTouched(true);
    if (isValid) onContinue();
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
        Passo 2 de 3
      </p>
      <h3 className="font-display text-2xl sm:text-3xl mt-1 text-bone">
        Quem vai à festa?
      </h3>
      <p className="text-sm text-bone/60 mt-1">
        Os nomes cadastrados serão utilizados para identificar os participantes na entrada.
      </p>

      <div className="mt-6 space-y-4">
        {names.map((name, i) => (
          <div key={i}>
            <label className="text-xs text-bone/60 uppercase tracking-wide" htmlFor={`participant-${i}`}>
              {quantity > 1 ? `Participante ${i + 1}` : "Nome completo de quem vai à festa"}
            </label>
            <div className="mt-1.5 relative">
              <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-300/70" />
              <input
                id={`participant-${i}`}
                type="text"
                value={name}
                onChange={(e) => handleNameChange(i, e.target.value)}
                placeholder="Nome completo"
                className="w-full rounded-xl bg-ink/60 border border-gold-400/25 pl-11 pr-4 py-3 text-bone placeholder:text-bone/30 focus:border-gold-300 outline-none transition"
              />
            </div>
            {touched && name.trim().length <= 1 && (
              <p className="text-xs text-red-400 mt-1">Informe o nome completo.</p>
            )}
          </div>
        ))}

        <div>
          <label className="text-xs text-bone/60 uppercase tracking-wide" htmlFor="whatsapp">
            WhatsApp do comprador
          </label>
          <div className="mt-1.5 relative">
            <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-300/70" />
            <input
              id="whatsapp"
              type="tel"
              value={whatsapp}
              onChange={(e) => onChangeWhatsapp(e.target.value)}
              placeholder="(00) 00000-0000"
              className="w-full rounded-xl bg-ink/60 border border-gold-400/25 pl-11 pr-4 py-3 text-bone placeholder:text-bone/30 focus:border-gold-300 outline-none transition"
            />
          </div>
          {touched && !whatsappValid && (
            <p className="text-xs text-red-400 mt-1">Informe um WhatsApp válido.</p>
          )}
        </div>
      </div>

      <button
        onClick={handleContinue}
        className="mt-7 w-full rounded-full bg-gold-gradient py-4 font-bold text-ink transition-transform hover:scale-[1.02] active:scale-[0.99]"
      >
        CONTINUAR PARA PAGAMENTO
      </button>
    </div>
  );
}
