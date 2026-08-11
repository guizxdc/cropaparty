export default function Footer({ date }: { date: string }) {
  return (
    <footer className="border-t border-gold-700/30 py-10 px-5 text-center">
      <p className="font-display text-2xl text-bone">
        CROPA<span className="text-gold-300">FEST</span>
      </p>
      <p className="text-gold-100 text-sm mt-1 tracking-wide">A FESTA DA TROPA!</p>
      <p className="text-bone/50 text-sm mt-1">{date.toUpperCase()}</p>

      <p className="text-bone/40 text-xs mt-6">© 2026 CROPA FEST</p>
      <p className="text-bone/30 text-xs mt-1 max-w-sm mx-auto">
        Evento privado. Ingressos sujeitos à confirmação mediante pagamento.
      </p>
    </footer>
  );
}
