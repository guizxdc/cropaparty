"use client";

import { CalendarDays, MapPin, Ticket, CupSoda, Music4, Flame, Users, Zap } from "lucide-react";
import { formatBRL } from "@/lib/format";

const highlights = [
  { icon: Music4, label: "Boa música" },
  { icon: Flame, label: "Muita resenha" },
  { icon: CupSoda, label: "Bebida da preferência" },
  { icon: Users, label: "Tropa reunida" },
  { icon: Zap, label: "Energia até o fim" },
];

export default function EventInfo({
  date,
  location,
  price,
}: {
  date: string;
  location: string;
  price: number;
}) {
  return (
    <section className="relative py-20 sm:py-28 px-5" id="sobre">
      <div className="mx-auto max-w-4xl text-center animate-fadeUp">
        <h2 className="font-display text-4xl sm:text-5xl text-bone">
          CROPA<span className="text-gold-300"> FEST</span>
        </h2>
        <p className="mt-4 text-lg sm:text-xl text-gold-100 font-display tracking-wide">
          A festa da tropa está chegando!
        </p>
        <p className="mt-5 text-bone/70 max-w-2xl mx-auto leading-relaxed">
          Uma noite para reunir a galera, curtir uma boa música, aproveitar a casa e fazer
          aquela resenha que vai ficar na memória.
        </p>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
          <InfoPill icon={CalendarDays} title="Quando" value={date} />
          <InfoPill icon={MapPin} title="Onde" value={location} />
          <InfoPill icon={Ticket} title="Ingresso" value={`A partir de ${formatBRL(price)}`} />
          <InfoPill icon={CupSoda} title="Inclui" value="Bebida à sua escolha" />
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-3">
          {highlights.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="glass rounded-full px-4 py-2 flex items-center gap-2 text-sm text-bone/90"
            >
              <Icon size={16} className="text-gold-300" />
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function InfoPill({
  icon: Icon,
  title,
  value,
}: {
  icon: React.ElementType;
  title: string;
  value: string;
}) {
  return (
    <div className="glass rounded-2xl p-4">
      <Icon size={18} className="text-gold-300 mb-2" />
      <p className="text-xs uppercase tracking-wider text-bone/50">{title}</p>
      <p className="text-sm font-semibold text-bone mt-0.5">{value}</p>
    </div>
  );
}
