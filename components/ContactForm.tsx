"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import { Send } from "lucide-react";

/* ────────────────────────────────────────────────────────
 * ContactForm — Client component for the Contacto page
 * Builds a WhatsApp message URL from form fields and opens it.
 * ──────────────────────────────────────────────────────── */

/** Business WhatsApp number (Costa Rica). */
const WHATSAPP_NUMBER = "50685181520";

/** Shape of the contact form state. */
interface ContactFormState {
  name: string;
  whatsapp: string;
  message: string;
}

/** Initial empty state for the form. */
const INITIAL_STATE: ContactFormState = {
  name: "",
  whatsapp: "",
  message: "",
};

/**
 * Builds a WhatsApp click-to-chat URL with a pre-filled message.
 * @param data - Form field values.
 * @returns Encoded wa.me URL string.
 */
function buildWhatsAppUrl(data: ContactFormState): string {
  const text = `Hola, soy ${data.name}.\nMi WhatsApp: ${data.whatsapp}\n\n${data.message}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/**
 * Contact form with name, WhatsApp number, and message fields.
 * On submit, opens a WhatsApp chat with the pre-filled message.
 */
export default function ContactForm() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_STATE);

  /** Updates a single field in the form state. */
  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  }

  /** Opens WhatsApp with the pre-filled message. */
  function handleSubmit(e: FormEvent<HTMLFormElement>): void {
    e.preventDefault();
    const url = buildWhatsAppUrl(form);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      {/* Name field */}
      <FormField
        id="name"
        label="Nombre"
        placeholder="Tu nombre completo"
        type="text"
        value={form.name}
        onChange={handleChange}
      />

      {/* WhatsApp number field */}
      <FormField
        id="whatsapp"
        label="WhatsApp"
        placeholder="+506 0000 0000"
        type="tel"
        value={form.whatsapp}
        onChange={handleChange}
      />

      {/* Message textarea */}
      <div>
        <label
          htmlFor="message"
          className="block text-xs font-medium text-gray-500 mb-1 ml-1 uppercase tracking-wider"
        >
          Mensaje
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="¿En qué podemos ayudarte hoy?"
          value={form.message}
          onChange={handleChange}
          className="w-full bg-background-light border-0 ring-1 ring-gray-200 focus:ring-2 focus:ring-primary rounded-xl py-3 px-4 text-gray-800 placeholder-gray-400 transition-all outline-none resize-none min-h-[48px]"
        />
      </div>

      {/* Submit button */}
      <button
        type="submit"
        className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3.5 px-6 rounded-xl shadow-lg shadow-primary/20 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 mt-2 min-h-[48px]"
      >
        <span>Enviar Mensaje</span>
        <Send className="w-4 h-4" />
      </button>
    </form>
  );
}

/* ── Form sub-component ────────────────────────────────── */

/** Props for a single form text/tel input field. */
interface FormFieldProps {
  id: string;
  label: string;
  placeholder: string;
  type: "text" | "tel" | "email";
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

/**
 * Reusable input field with label and consistent styling.
 */
function FormField({
  id,
  label,
  placeholder,
  type,
  value,
  onChange,
}: FormFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-medium text-gray-500 mb-1 ml-1 uppercase tracking-wider"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full bg-background-light border-0 ring-1 ring-gray-200 focus:ring-2 focus:ring-primary rounded-xl py-3 px-4 text-gray-800 placeholder-gray-400 transition-all outline-none min-h-[48px]"
      />
    </div>
  );
}
