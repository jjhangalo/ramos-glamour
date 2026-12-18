"use client";

import { useState } from "react";
import toast from "react-hot-toast";

type ContactFormClientProps = {
  whatsappDigits: string | null;
};

export function ContactFormClient({ whatsappDigits }: ContactFormClientProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      toast.error("Por favor, preencha todos os campos.");
      return;
    }

    const formattedText = [
      "Olá Ramos Glamour! Mensagem enviada pelo site:",
      `Nome: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      `Mensagem: ${trimmedMessage}`,
    ].join("\n");

    if (whatsappDigits) {
      const url = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(formattedText)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      toast.success("A abrir o WhatsApp com a sua mensagem!");
    } else {
      const mailto = `mailto:geral@ramosglamour.com?subject=${encodeURIComponent(
        `Contacto Site — ${trimmedName}`,
      )}&body=${encodeURIComponent(formattedText)}`;
      window.location.href = mailto;
      toast.success("A abrir o seu cliente de email!");
    }

    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-12">
      <div className="space-y-2 border-b border-brand-midnight/10 pb-4">
        <label
          htmlFor="name"
          className="text-[9px] font-bold tracking-[0.3em] text-brand-midnight/40 uppercase"
        >
          Nome
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-transparent text-sm font-medium tracking-wide outline-none placeholder:text-brand-midnight/10"
          required
        />
      </div>

      <div className="space-y-2 border-b border-brand-midnight/10 pb-4">
        <label
          htmlFor="email"
          className="text-[9px] font-bold tracking-[0.3em] text-brand-midnight/40 uppercase"
        >
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-transparent text-sm font-medium tracking-wide outline-none placeholder:text-brand-midnight/10"
          required
        />
      </div>

      <div className="space-y-2 border-b border-brand-midnight/10 pb-4">
        <label
          htmlFor="message"
          className="text-[9px] font-bold tracking-[0.3em] text-brand-midnight/40 uppercase"
        >
          Mensagem
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full bg-transparent text-sm font-medium tracking-wide outline-none resize-none placeholder:text-brand-midnight/10"
          required
        />
      </div>

      {submitted && (
        <p className="text-xs tracking-wide text-brand-gold">
          Obrigado pelo contacto. Caso a janela não tenha aberto automaticamente,
          escreva-nos diretamente para geral@ramosglamour.com.
        </p>
      )}

      <button
        type="submit"
        className="group relative w-full py-6 text-[10px] font-bold tracking-[0.4em] text-brand-midnight transition-colors border border-brand-midnight/10 hover:bg-brand-midnight hover:text-brand-white"
      >
        {whatsappDigits ? "ENVIAR VIA WHATSAPP" : "ENVIAR MENSAGEM"}
      </button>
    </form>
  );
}
