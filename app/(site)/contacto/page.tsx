import Image from "next/image";
import Link from "next/link";
import { Heart, MapPin, Phone, Instagram } from "lucide-react";
import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";
import WhatsAppFab from "@/components/WhatsAppFab";
import Footer from "@/components/Footer";

/* ────────────────────────────────────────────────────────
 * Contacto — Contact page for Amaranto Infantil
 * Sections: Hero · Form · WhatsApp divider · Info · Map
 * ──────────────────────────────────────────────────────── */

/** WhatsApp business number (Costa Rica). */
const WHATSAPP_NUMBER = "50685181520";

/** External links used across the contact page. */
const LINKS = {
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
  instagram: "https://www.instagram.com/amaranto.infantil/",
  googleMaps: "https://maps.app.goo.gl/8Abzue36zZCr6F539",
} as const;

/** SEO metadata for the Contacto page. */
export const metadata = {
  title: "Contacto – Amaranto Infantil",
  description:
    "Agenda tu cita o déjanos tus dudas sobre nutrición materno-infantil. Estamos para escucharte.",
};

/* ── Sub-components ─────────────────────────────────────── */

/**
 * Hero section with icon, heading, and subtitle.
 */
function ContactHero() {
  return (
    <section className="mb-8 mt-4 text-center px-6">
      {/* Decorative icon */}
      <div className="inline-flex items-center justify-center p-3 mb-4 rounded-full bg-primary/10 text-primary">
        <Heart className="w-5 h-5" />
      </div>

      <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-2 leading-tight">
        Estamos para <br className="sm:hidden" />
        escucharte 💜
      </h1>
      <p className="text-gray-500 text-sm sm:text-base max-w-sm mx-auto">
        Agenda tu cita o déjanos tus dudas sobre nutrición materno-infantil.
      </p>
    </section>
  );
}

/**
 * Card wrapper containing the contact form.
 */
function ContactFormCard() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
      <ContactForm />
    </div>
  );
}

/**
 * Divider with "or prefer direct chat" and a WhatsApp link button.
 */
function WhatsAppDivider() {
  return (
    <div className="mb-8">
      {/* Text divider */}
      <div className="flex items-center gap-3 mb-2 px-2">
        <div className="h-px bg-gray-200 flex-grow" />
        <span className="text-xs text-gray-400 font-medium">
          O prefieres chat directo
        </span>
        <div className="h-px bg-gray-200 flex-grow" />
      </div>

      {/* WhatsApp button */}
      <Link
        href={LINKS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/20 text-[#128C7E] font-semibold py-3.5 px-6 rounded-xl transition-all flex items-center justify-center gap-2 min-h-[48px]"
      >
        <WhatsAppSvg />
        <span>Escribir al WhatsApp</span>
      </Link>
    </div>
  );
}

/** Inline WhatsApp SVG icon. */
function WhatsAppSvg() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

/**
 * Single contact info row with icon, label, and linked value.
 * @param icon - Lucide icon element.
 * @param label - Upper label text (e.g. "Ubicación").
 * @param value - Displayed value (e.g. "San Ramón, Costa Rica").
 * @param href - Optional link destination.
 */
function ContactInfoRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = href ? (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-sm text-gray-700 font-medium hover:text-primary transition-colors"
    >
      {value}
    </Link>
  ) : (
    <p className="text-sm text-gray-700 leading-relaxed">{value}</p>
  );

  return (
    <div className="flex items-start gap-4 group min-h-[48px]">
      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
        {icon}
      </div>
      <div>
        <p className="text-xs text-gray-400 font-medium mb-0.5 uppercase tracking-wide">
          {label}
        </p>
        {content}
      </div>
    </div>
  );
}

/**
 * Contact information card with location, phone, and Instagram.
 */
function ContactInfoCard() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 space-y-5">
      <h3 className="font-heading font-semibold text-gray-900 mb-2 text-lg">
        Información de contacto
      </h3>

      <ContactInfoRow
        icon={<MapPin className="w-5 h-5" />}
        label="Ubicación"
        value="San Ramón, Alajuela, Costa Rica"
        href={LINKS.googleMaps}
      />

      <ContactInfoRow
        icon={<Phone className="w-5 h-5" />}
        label="Teléfono"
        value="+506 8518 1520"
        href={LINKS.whatsapp}
      />

      <ContactInfoRow
        icon={<Instagram className="w-5 h-5" />}
        label="Síguenos"
        value="@amarantoinfantil"
        href={LINKS.instagram}
      />
    </div>
  );
}

/**
 * Map placeholder card with an animated location pin overlay.
 */
function MapCard() {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 relative h-48 sm:h-56 md:h-64">
      {/* Placeholder map image */}
      <Image
        src="/placeholder-map.svg"
        alt="Mapa de San Ramón, Costa Rica"
        fill
        className="object-cover opacity-80"
        sizes="(max-width: 768px) 100vw, 50vw"
      />

      {/* Animated pin overlay */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          {/* Ping animation */}
          <div className="w-4 h-4 bg-primary rounded-full animate-ping absolute opacity-75" />
          {/* Pin icon */}
          <div className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-primary relative z-10 border-2 border-primary">
            <MapPin className="w-5 h-5" />
          </div>
          {/* Label */}
          <div className="absolute top-12 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded shadow text-[10px] font-bold whitespace-nowrap text-gray-800">
            Amaranto
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Page ────────────────────────────────────────────────── */

/**
 * Contacto page — Contact section of Amaranto Infantil.
 * Renders hero, form, WhatsApp CTA, contact info, and map.
 */
export default function ContactoPage() {
  return (
    <>
      <Navbar />

      <main className="w-full min-h-screen pt-16 md:pt-20 pb-8 relative overflow-hidden bg-background-light">
        {/* Constrained content wrapper */}
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <ContactHero />
          <ContactFormCard />
          <WhatsAppDivider />

          {/* Info + Map grid */}
          <div className="grid grid-cols-1 gap-4 mb-8">
            <ContactInfoCard />
            <MapCard />
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppFab />
    </>
  );
}
