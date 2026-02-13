import Image from "next/image";
import { Award, Heart, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import SectionCard from "@/components/SectionCard";
import WhatsAppFab from "@/components/WhatsAppFab";
import Footer from "@/components/Footer";
import { teamMembers } from "@/lib/data";
import type { TeamMember } from "@/types";

/* ────────────────────────────────────────────────────────
 * Nosotros — About page for Amaranto Infantil
 * Sections: Hero · Historia · Equipo · Cita · Certificaciones
 * ──────────────────────────────────────────────────────── */

/** SEO metadata for the Nosotros page. */
export const metadata = {
  title: "Nosotros – Amaranto Infantil",
  description:
    "Conoce al equipo de Amaranto: profesionales comprometidos con la nutrición materno-infantil en Costa Rica.",
};

/* ── Sub-components ─────────────────────────────────────── */

/**
 * Full-width hero with a background image, gradient overlay,
 * and centered heading text.
 */
function NosotrosHero() {
  return (
    <section className="relative w-full h-[350px] sm:h-[400px] md:h-[500px] lg:h-[550px] flex items-end overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/placeholder-about-1.svg"
          alt="Madre e hija sonriendo calidamente"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        {/* Gradient overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      </div>

      {/* Text content */}
      <div className="relative z-10 p-6 sm:p-8 md:p-12 lg:p-16 pb-8 sm:pb-10 w-full text-center max-w-4xl mx-auto">
        <span className="inline-block px-3 py-1 mb-3 text-xs font-medium tracking-wider text-white uppercase bg-primary/80 rounded-full backdrop-blur-sm">
          Sobre Nosotros
        </span>
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white leading-tight drop-shadow-sm">
          Nuestra Misión: Acompañarte con Amor
        </h1>
        <p className="mt-2 text-white/90 text-sm sm:text-base font-light max-w-xl mx-auto">
          Nutrición consciente para el futuro de Costa Rica
        </p>
      </div>
    </section>
  );
}

/**
 * Story section with warm beige background describing the
 * brand origin and mission.
 */
function StorySection() {
  return (
    <section className="bg-primary-light/60 px-6 py-10 md:py-16">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-6">
          Nuestra Historia
        </h2>
        <div className="space-y-4">
          <p className="text-base sm:text-lg leading-relaxed text-gray-800">
            Amaranto nació del deseo profundo de transformar la alimentación
            infantil en Costa Rica. Creemos que cada bocado cuenta y que la
            nutrición es el primer acto de amor que podemos ofrecer a nuestros
            hijos.
          </p>
          <p className="text-base sm:text-lg leading-relaxed text-gray-800">
            Desde nuestros inicios en una pequeña cocina familiar, hemos
            crecido manteniendo intacta nuestra esencia: ingredientes reales,
            sin procesados y llenos de cariño.
          </p>
          <p className="text-base sm:text-lg leading-relaxed text-gray-800">
            Hoy, somos una familia extendida que acompaña a padres y madres
            en la maravillosa aventura de criar niños sanos y felices.
          </p>
        </div>
      </div>
    </section>
  );
}

/**
 * Single team member card with circular avatar, name, and role.
 * @param member - Team member data object.
 */
function TeamMemberCard({ member }: { member: TeamMember }) {
  return (
    <div className="flex flex-col items-center text-center group">
      {/* Circular avatar */}
      <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-3 relative">
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="rounded-full object-cover border-4 border-background-light shadow-md group-hover:shadow-lg transition-shadow"
          sizes="(max-width: 640px) 80px, (max-width: 768px) 96px, 112px"
        />
      </div>
      <h3 className="font-bold text-gray-900 text-sm sm:text-base">
        {member.name}
      </h3>
      <span className="text-xs sm:text-sm font-medium text-primary mt-1">
        {member.role}
      </span>
    </div>
  );
}

/**
 * Team grid section displaying all team members in a responsive grid.
 */
function TeamSection() {
  return (
    <section className="px-6 py-12 md:py-16 bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-gray-900">
            Conoce al Equipo
          </h2>
          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Profesionales comprometidos con tu familia
          </p>
        </div>

        {/* Team grid — 2 cols mobile, 4 cols desktop */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-8 md:gap-y-10">
          {teamMembers.map((member) => (
            <TeamMemberCard key={member.name} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Certification icons section with hover effects.
 * Displays trust signals at the bottom of the page.
 */
function CertificationsSection() {
  /** Certification items with icon and label. */
  const certifications = [
    { icon: ShieldCheck, label: "Seguro" },
    { icon: Heart, label: "Amor" },
    { icon: Award, label: "Calidad" },
  ];

  return (
    <section className="px-6 pt-6 pb-16 md:pb-20 bg-background-light border-t border-gray-100">
      <div className="flex flex-col items-center max-w-4xl mx-auto">
        <span className="text-xs uppercase tracking-widest text-gray-500 mb-4 font-semibold">
          Certificados y Aprobados
        </span>

        {/* Icon row */}
        <div className="flex items-center justify-center gap-8 sm:gap-12 text-gray-400">
          {certifications.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-1 group cursor-default"
            >
              <Icon className="w-8 h-8 group-hover:text-primary transition-colors" />
              <span className="text-[10px] sm:text-xs uppercase">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Page ────────────────────────────────────────────────── */

/**
 * Nosotros page — "About Us" section of Amaranto Infantil.
 * Renders hero, story, team grid, inspirational quote, and certifications.
 */
export default function NosotrosPage() {
  return (
    <>
      <Navbar />

      <main className="w-full min-h-screen pt-16 relative overflow-hidden">
        <NosotrosHero />
        <StorySection />
        <TeamSection />

        {/* Inspirational quote block — reuses SectionCard component */}
        <SectionCard quote="Trabajamos con corazón, amor y respeto." />

        <CertificationsSection />
      </main>

      <Footer />
      <WhatsAppFab />
    </>
  );
}
