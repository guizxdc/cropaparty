"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data?.error || "Senha incorreta.");
        setLoading(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Falha ao conectar. Tente novamente.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-ink flex items-center justify-center px-5">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm glass rounded-2xl p-8 shadow-goldGlowLg"
      >
        <div className="flex items-center gap-2 justify-center mb-1">
          <Lock size={20} className="text-gold-300" />
          <h1 className="font-display text-2xl text-bone">Painel CROPA FEST</h1>
        </div>
        <p className="text-sm text-bone/60 text-center mb-6">
          Entre com a senha de administrador.
        </p>

        <label className="text-xs text-bone/60 uppercase tracking-wide" htmlFor="password">
          Senha
        </label>
        <input
          id="password"
          type="password"
          autoFocus
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1.5 w-full rounded-xl bg-ink/60 border border-gold-400/25 px-4 py-3 text-bone placeholder:text-bone/30 focus:border-gold-300 outline-none transition"
          placeholder="••••••••"
        />

        {error && <p className="text-sm text-red-400 mt-3">{error}</p>}

        <button
          type="submit"
          disabled={loading || !password}
          className="mt-6 w-full rounded-full bg-gold-gradient py-3.5 font-bold text-ink transition-transform hover:scale-[1.02] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </main>
  );
}
