import Link from "next/link";
import Image from "next/image";
import { MapPin, Map, Mail, Phone, Heart } from "lucide-react";

/* ────────────────────────────────────────────────────────
 * Footer — Amaranto platform-wide footer
 * ──────────────────────────────────────────────────────── */

/* ── Constants ──────────────────────────────────────────── */

/** Main site navigation links shown in the footer. */
const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/blog", label: "Blog" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
] as const;

/** Service-specific links matching `lib/data.ts` services. */
const SERVICE_LINKS = [
  { href: "/servicios#lactancia", label: "Asesoría en Lactancia" },
  { href: "/servicios#alimentacion", label: "Alimentación Complementaria" },
  { href: "/servicios#crianza", label: "Crianza y Acompañamiento" },
] as const;

/** WhatsApp business number (Costa Rica). */
const WHATSAPP_NUMBER = "50685181520";

/** Social & contact external links. */
const EXTERNAL_LINKS = {
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
  instagram: "https://www.instagram.com/amaranto.infantil/",
  waze: "https://www.waze.com/es/live-map/directions?to=ll.10.079634%2C-84.477718",
  googleMaps: "https://maps.app.goo.gl/8Abzue36zZCr6F539",
  email: "mailto:info@amarantoinfantil.com",
} as const;

/* ── Sub-components ─────────────────────────────────────── */

/**
 * Custom Instagram SVG icon.
 * Lucide-react doesn't ship a branded Instagram icon.
 */
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.069-4.85.069-3.204 0-3.584-.012-4.849-.069-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

/**
 * Custom WhatsApp SVG icon.
 * Lucide-react's MessageCircle doesn't convey "WhatsApp" branding.
 */
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/**
 * Column heading used in footer grid sections.
 * @param title - Heading text to display.
 */
function FooterHeading({ title }: { title: string }) {
  return (
    <h4 className="font-heading font-bold text-base sm:text-lg text-gray-900 mb-4 sm:mb-6">
      {title}
    </h4>
  );
}

/**
 * Renders a list of internal navigation links.
 * Each link has a hover color transition and a min touch target.
 */
function FooterNavLinks({
  links,
}: {
  links: ReadonlyArray<{ href: string; label: string }>;
}) {
  return (
    <ul className="space-y-2 sm:space-y-3">
      {links.map(({ href, label }) => (
        <li key={href}>
          <Link
            href={href}
            className="text-text-muted hover:text-primary transition-colors duration-200 text-sm sm:text-base inline-block min-h-[48px] sm:min-h-0 leading-[48px] sm:leading-normal"
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * Social media icon button with hover scale + color effects.
 * Opens in a new tab with security attributes.
 */
function SocialIconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="text-text-muted hover:text-primary transition-all duration-200 hover:scale-110 transform inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/80 hover:bg-primary/10 shadow-sm"
    >
      {children}
    </Link>
  );
}

/* ── Main Footer ────────────────────────────────────────── */

/**
 * Platform-wide footer component.
 *
 * Layout:
 * - Mobile: single stacked column
 * - Tablet (md): 2-column grid
 * - Desktop (lg): 4-column grid
 *
 * Sections: Brand / Navigation / Services / Contact & Social
 */
export default function Footer() {
  return (
    <footer className="bg-soft-beige relative">
      {/* Gradient accent top border */}
      <div
        className="h-1 w-full bg-gradient-to-r from-primary via-primary-light to-warm-beige"
        aria-hidden="true"
      />

      {/* ── Main grid ──────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1 — Brand */}
          <BrandColumn />

          {/* Column 2 — Navigation */}
          <div>
            <FooterHeading title="Navegación" />
            <FooterNavLinks links={NAV_LINKS} />
          </div>

          {/* Column 3 — Services */}
          <div>
            <FooterHeading title="Servicios" />
            <FooterNavLinks links={SERVICE_LINKS} />
          </div>

          {/* Column 4 — Contact & Social */}
          <ContactColumn />
        </div>
      </div>

      {/* ── Bottom strip ───────────────────────────────── */}
      <BottomStrip />
    </footer>
  );
}

/* ── Column sub-components ──────────────────────────────── */

/**
 * Brand column: logo, name, tagline, and a brief mission statement.
 */
function BrandColumn() {
  return (
    <div className="space-y-4">
      {/* Logo + brand name */}
      <Link href="/" className="flex items-center gap-3 group">
        <Image
          src="/logo.webp"
          alt="Amaranto logo"
          width={44}
          height={44}
          className="rounded-full shadow-sm group-hover:scale-105 transition-transform duration-200"
        />
        <span className="font-heading font-bold text-xl sm:text-2xl text-primary tracking-tight">
          Amaranto
        </span>
      </Link>

      {/* Tagline */}
      <p className="text-text-main font-medium text-sm sm:text-base">
        Nutrición Materno-Infantil
      </p>

      {/* Mission */}
      <p className="text-text-muted text-sm sm:text-base leading-relaxed">
        Acompañamos a familias con amor, ciencia y respeto en cada
        etapa de la crianza y la alimentación infantil.
      </p>

      {/* Social icons row */}
      <div className="flex gap-3 pt-2">
        <SocialIconLink href={EXTERNAL_LINKS.instagram} label="Instagram">
          <InstagramIcon className="w-5 h-5" />
        </SocialIconLink>
        <SocialIconLink href={EXTERNAL_LINKS.whatsapp} label="WhatsApp">
          <WhatsAppIcon className="w-5 h-5" />
        </SocialIconLink>
        <SocialIconLink href={EXTERNAL_LINKS.waze} label="Cómo llegar en Waze">
          <MapPin className="w-5 h-5" />
        </SocialIconLink>
        <SocialIconLink href={EXTERNAL_LINKS.googleMaps} label="Google Maps">
          <Map className="w-5 h-5" />
        </SocialIconLink>
      </div>
    </div>
  );
}

/**
 * Contact column: phone, email, location, and a WhatsApp CTA button.
 */
function ContactColumn() {
  return (
    <div>
      <FooterHeading title="Contacto" />

      {/* Contact details */}
      <ul className="space-y-3 sm:space-y-4 mb-6">
        {/* WhatsApp */}
        <ContactItem
          href={EXTERNAL_LINKS.whatsapp}
          icon={<Phone className="w-4 h-4" />}
          label="+506 8518 1520"
        />
        {/* Email */}
        <ContactItem
          href={EXTERNAL_LINKS.email}
          icon={<Mail className="w-4 h-4" />}
          label="info@amarantoinfantil.com"
        />
        {/* Location */}
        <ContactItem
          href={EXTERNAL_LINKS.googleMaps}
          icon={<MapPin className="w-4 h-4" />}
          label="San Ramón, Costa Rica"
        />
      </ul>

      {/* WhatsApp CTA */}
      <Link
        href={EXTERNAL_LINKS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold text-sm px-5 py-3 rounded-full transition-colors duration-200 shadow-sm shadow-orange-200 min-h-[48px]"
      >
        <WhatsAppIcon className="w-4 h-4" />
        Escríbenos
      </Link>
    </div>
  );
}

/**
 * Single contact info row with icon + linked text.
 * @param href - Link destination.
 * @param icon - Lucide icon element.
 * @param label - Visible text label.
 */
function ContactItem({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <li className="flex items-center gap-3 min-h-[48px] sm:min-h-0">
      <span className="text-primary flex-shrink-0">{icon}</span>
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-text-muted hover:text-primary transition-colors duration-200 text-sm sm:text-base"
      >
        {label}
      </Link>
    </li>
  );
}

/**
 * Bottom strip with copyright, location, and a love note.
 */
function BottomStrip() {
  return (
    <div className="border-t border-orange-100">
      <div className="max-w-7xl mx-auto px-6 py-5 sm:py-6 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-xs sm:text-sm text-text-muted">
        {/* Copyright */}
        <p>
          © {new Date().getFullYear()} Amaranto Infantil. Todos los derechos
          reservados.
        </p>

        {/* Love note */}
        <p className="flex items-center gap-1">
          Hecho con
          <Heart
            className="w-3.5 h-3.5 text-primary fill-primary animate-pulse"
            aria-label="amor"
          />
          en Costa Rica
        </p>
      </div>
    </div>
  );
}
