"use client";

import { useState } from "react";
import toast from "react-hot-toast";

type NewsletterFormProps = {
  whatsappDigits: string | null;
};

export function NewsletterForm({ whatsappDigits }: NewsletterFormProps) {
  const [email, setEmail] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    const message = `Olá Ramos Glamour! Gostaria de subscrever as novidades com o email: ${trimmed}`;
    if (whatsappDigits) {
      window.open(
        `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`,
        "_blank",
        "noopener,noreferrer",
      );
      toast.success("A concluir subscrição via WhatsApp!");
    } else {
      window.location.href = `mailto:geral@ramosglamour.com?subject=${encodeURIComponent(
        "Subscrição Newsletter Ramos Glamour",
      )}&body=${encodeURIComponent(message)}`;
      toast.success("A abrir o email para concluir a subscrição!");
    }

    setEmail("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex border-b border-brand-white/20 py-2"
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="EMAIL@EXEMPLO.COM"
        aria-label="Endereço de email para newsletter"
        className="bg-transparent text-[10px] tracking-[0.2em] outline-none flex-1 placeholder:text-brand-white/20"
      />
      <button
        type="submit"
        className="text-[10px] font-bold tracking-[0.2em] text-brand-gold transition-colors hover:text-brand-white"
      >
        OK
      </button>
    </form>
  );
}
