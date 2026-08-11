"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, MessageCircle, Clock, PartyPopper } from "lucide-react";
import { formatBRL } from "./TicketSelector";

const WHATSAPP_NUMBER = "5571991850295"; // +55 71 99185-0295

export default function WhatsAppConfirmation({
  names,
  quantity,
  total,
  onBack,
}: {
  names: string[];
  quantity: number;
  total: number;
  onBack: () => void;
}) {
  const [sent, setSent] = useState(false);

  const waLink = useMemo(() => {
    const nameList = names.filter((n) => n.trim()).join(", ");
    const message = `Olá! Quero confirmar meu ingresso da CROPA FEST.

Nome(s) do(s) participante(s):
${nameList}

Quantidade de ingressos:
${quantity}

Valor pago:
${formatBRL(total)}

Estou enviando o comprovante do Pix.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }, [names, quantity, total]);

  const handleSend = () => {
    window.open(waLink, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  if (sent) {
    return (
      <div className="p-6 sm:p-8 text-center">
        <PartyPopper size={38} className="text-gold-300 mx-auto animate-floatSlow" />
        <h3 className="font-display text-3xl mt-3 text-bone">QUASE LÁ!</h3>
        <p className="text-bone/70 mt-2">
          Seu pedido foi registrado. Agora é só aguardar a confirmação do pagamento.
        </p>

        <div className="mt-6 glass rounded-2xl p-5 text-left space-y-3">
          <Row label="Nome(s) informado(s)" value={names.filter((n) => n.trim()).join(", ")} />
          <Row label="Quantidade de ingressos" value={String(quantity)} />
          <Row label="Valor total" value={formatBRL(total)} />
          <div className="flex items-center justify-between pt-2 border-t border-gold-400/20">
            <span className="text-sm text-bone/60">Status</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-400/15 border border-gold-400/40 px-3 py-1 text-xs font-semibold text-gold-200">
              <Clock size={13} /> Aguardando confirmação
            </span>
          </div>
        </div>

        <button
          onClick={handleSend}
          className="mt-6 w-full rounded-full bg-gold-gradient py-4 font-bold text-ink transition-transform hover:scale-[1.02] active:scale-[0.99] flex items-center justify-center gap-2"
        >
          <MessageCircle size={19} />
          ENVIAR COMPROVANTE PELO WHATSAPP
        </button>

        <p className="text-xs text-bone/50 mt-4">
          Guarde o comprovante até a confirmação do ingresso.
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-8">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1 text-sm text-bone/60 hover:text-gold-200 transition"
      >
        <ArrowLeft size={15} /> Voltar
      </button>

      <p className="text-xs uppercase tracking-[0.25em] text-gold-300 font-semibold mt-4">
        Último passo
      </p>
      <h3 className="font-display text-2xl sm:text-3xl mt-1 text-bone">
        Envie o comprovante para confirmar seu ingresso.
      </h3>
      <p className="text-sm text-bone/70 mt-3 leading-relaxed">
        Após realizar o Pix, envie o comprovante pelo WhatsApp junto com o nome da pessoa que
        irá à festa.
      </p>

      <button
        onClick={handleSend}
        className="mt-7 w-full rounded-full bg-gold-gradient py-4 font-bold text-ink transition-transform hover:scale-[1.02] active:scale-[0.99] flex items-center justify-center gap-2 animate-pulseGlow"
      >
        <MessageCircle size={19} />
        ENVIAR COMPROVANTE PELO WHATSAPP
      </button>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm text-bone/60">{label}</span>
      <span className="text-sm font-semibold text-bone text-right">{value}</span>
    </div>
  );
}
