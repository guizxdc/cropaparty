"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, MapPin, Ticket, LogOut, Save, TriangleAlert, CheckCircle2 } from "lucide-react";
import type { EventConfig } from "@/lib/eventConfig";

export default function AdminEventForm({ initialConfig }: { initialConfig: EventConfig }) {
  const router = useRouter();
  const [date, setDate] = useState(initialConfig.date);
  const [location, setLocation] = useState(initialConfig.location);
  const [price, setPrice] = useState(String(initialConfig.price));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(false);
    try {
      const res = await fetch("/api/admin/event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date, location, price: Number(price) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error || "Não foi possível salvar.");
      } else {
        setSuccess(true);
        router.refresh();
      }
    } catch {
      setError("Falha ao conectar. Tente novamente.");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <main className="min-h-screen bg-ink px-5 py-10 sm:py-16">
      <div className="mx-auto max-w-lg">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display text-3xl text-bone">
            PAINEL <span className="text-gold-300">CROPA FEST</span>
          </h1>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 text-sm text-bone/60 hover:text-gold-200 transition"
          >
            <LogOut size={15} /> Sair
          </button>
        </div>

        <div className="mb-6 flex items-start gap-2 rounded-xl border border-gold-400/30 bg-gold-400/5 px-4 py-3">
          <TriangleAlert size={18} className="text-gold-300 shrink-0 mt-0.5" />
          <p className="text-sm text-gold-100">
            As alterações são gravadas no servidor e aparecem para todos os visitantes do
            site. Em hospedagens serverless (como a Vercel), o arquivo pode não persistir
            entre deploys — veja o aviso no README sobre alternativas para produção.
          </p>
        </div>

        <form onSubmit={handleSave} className="glass rounded-2xl p-6 sm:p-8 space-y-5">
          <div>
            <label className="text-xs text-bone/60 uppercase tracking-wide" htmlFor="date">
              Data do evento
            </label>
            <div className="mt-1.5 relative">
              <CalendarDays size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-300/70" />
              <input
                id="date"
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="12 de Setembro — Sábado"
                className="w-full rounded-xl bg-ink/60 border border-gold-400/25 pl-11 pr-4 py-3 text-bone placeholder:text-bone/30 focus:border-gold-300 outline-none transition"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-bone/60 uppercase tracking-wide" htmlFor="location">
              Local
            </label>
            <div className="mt-1.5 relative">
              <MapPin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-300/70" />
              <input
                id="location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Casa Alugada"
                className="w-full rounded-xl bg-ink/60 border border-gold-400/25 pl-11 pr-4 py-3 text-bone placeholder:text-bone/30 focus:border-gold-300 outline-none transition"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-bone/60 uppercase tracking-wide" htmlFor="price">
              Preço do ingresso (R$)
            </label>
            <div className="mt-1.5 relative">
              <Ticket size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-300/70" />
              <input
                id="price"
                type="number"
                min="1"
                step="0.5"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="15"
                className="w-full rounded-xl bg-ink/60 border border-gold-400/25 pl-11 pr-4 py-3 text-bone placeholder:text-bone/30 focus:border-gold-300 outline-none transition"
              />
            </div>
          </div>

          {error && <p className="text-sm text-red-400">{error}</p>}
          {success && (
            <p className="text-sm text-gold-200 flex items-center gap-1.5" role="status">
              <CheckCircle2 size={15} /> Alterações salvas com sucesso!
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-full bg-gold-gradient py-4 font-bold text-ink transition-transform hover:scale-[1.02] active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Save size={18} />
            {saving ? "Salvando..." : "Salvar alterações"}
          </button>
        </form>

        <p className="text-xs text-bone/40 mt-6">
          Observação: o banner (imagem do topo do site) tem o preço e a data desenhados na
          própria arte. Alterar os campos acima atualiza os textos do site, mas não a
          imagem — para isso, troque o arquivo <code className="text-bone/60">public/hero.png</code>.
        </p>
      </div>
    </main>
  );
}
