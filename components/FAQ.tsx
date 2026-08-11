"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { formatBRL } from "@/lib/format";

export default function FAQ({ location, price }: { location: string; price: number }) {
  const [open, setOpen] = useState<number | null>(0);

  const faqs = [
    {
      q: "Quanto custa o ingresso?",
      a: `${formatBRL(price)} por pessoa.`,
    },
    {
      q: "Como faço para pagar?",
      a: "O pagamento é feito via Pix utilizando a chave informada no site.",
    },
    {
      q: "Como confirmo meu ingresso?",
      a: "Após realizar o Pix, envie o comprovante pelo WhatsApp junto com o nome da pessoa que irá à festa.",
    },
    {
      q: "Posso comprar mais de um ingresso?",
      a: "Sim. Você pode selecionar a quantidade desejada e informar o nome de cada participante.",
    },
    {
      q: "Onde será a festa?",
      a: `O evento será realizado em: ${location}. Os detalhes podem ser informados posteriormente aos participantes confirmados.`,
    },
  ];

  return (
    <section className="py-20 sm:py-28 px-5" id="faq">
      <div className="mx-auto max-w-2xl">
        <h2 className="font-display text-4xl sm:text-5xl text-center text-bone mb-10">
          PERGUNTAS <span className="text-gold-300">FREQUENTES</span>
        </h2>

        <div className="space-y-3">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="glass rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-semibold text-bone">{item.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-gold-300 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-4 text-bone/70 text-sm leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
