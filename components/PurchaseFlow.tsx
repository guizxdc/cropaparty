"use client";

import { useEffect, useState } from "react";
import TicketSelector from "./TicketSelector";
import Checkout from "./Checkout";
import PixPayment from "./PixPayment";
import WhatsAppConfirmation from "./WhatsAppConfirmation";

type Step = "select" | "details" | "payment" | "confirm";

export default function PurchaseFlow({ price }: { price: number }) {
  const [step, setStep] = useState<Step>("select");
  const [quantity, setQuantity] = useState(1);
  const [names, setNames] = useState<string[]>([""]);
  const [whatsapp, setWhatsapp] = useState("");

  // Keep the names array length in sync with quantity
  useEffect(() => {
    setNames((prev) => {
      const next = [...prev];
      while (next.length < quantity) next.push("");
      return next.slice(0, quantity);
    });
  }, [quantity]);

  const total = quantity * price;

  return (
    <section id="comprar" className="relative py-20 sm:py-28 px-5">
      <div className="mx-auto max-w-lg animate-fadeUp">
        <div className="text-center mb-8">
          <h2 className="font-display text-4xl sm:text-5xl text-bone">
            GARANTA SEU <span className="text-gold-300">INGRESSO</span>
          </h2>
        </div>

        {/* Ticket stub card */}
        <div className="relative ticket-perforation rounded-3xl glass shadow-goldGlowLg overflow-visible">
          <span className="ticket-notch-left" aria-hidden="true" />
          <span className="ticket-notch-right" aria-hidden="true" />

          {step === "select" && (
            <TicketSelector
              quantity={quantity}
              price={price}
              onChangeQuantity={setQuantity}
              onContinue={() => setStep("details")}
            />
          )}

          {step === "details" && (
            <Checkout
              quantity={quantity}
              names={names}
              whatsapp={whatsapp}
              onChangeNames={setNames}
              onChangeWhatsapp={setWhatsapp}
              onBack={() => setStep("select")}
              onContinue={() => setStep("payment")}
            />
          )}

          {step === "payment" && (
            <PixPayment
              total={total}
              onBack={() => setStep("details")}
              onContinue={() => setStep("confirm")}
            />
          )}

          {step === "confirm" && (
            <WhatsAppConfirmation
              names={names}
              quantity={quantity}
              total={total}
              onBack={() => setStep("payment")}
            />
          )}
        </div>
      </div>
    </section>
  );
}
