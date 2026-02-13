import Image from "next/image";
import { Quote } from "lucide-react";
import type { Testimonial } from "@/types";

export default function TestimonialCarousel({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  return (
    <section className="mb-10 py-12 md:py-20 bg-orange-50/50">
      <div className="px-6 mb-8 md:mb-12 max-w-7xl mx-auto text-center md:text-left">
        <span className="text-primary font-bold tracking-wider uppercase text-sm block mb-2">Comunidad</span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-heading">
          Historias de Mamás
        </h2>
      </div>

      <div className="flex overflow-x-auto snap-x snap-mandatory px-6 gap-4 pb-8 no-scrollbar max-w-7xl mx-auto md:grid md:grid-cols-2 lg:grid-cols-3 md:overflow-visible md:pb-0 md:gap-8">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="snap-center shrink-0 w-[280px] md:w-full bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-orange-100 relative hover:shadow-md transition-shadow h-full flex flex-col"
          >
            <Quote className="w-8 h-8 md:w-10 md:h-10 text-primary/20 absolute top-6 right-6" />
            <p className="text-gray-600 italic text-sm md:text-base mb-6 leading-relaxed flex-grow">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="flex items-center gap-4 mt-auto">
              <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden relative shadow-sm">
                <Image
                  src={t.avatar}
                  alt={`Foto de ${t.name}`}
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <div>
                <p className="text-base font-bold text-gray-900">{t.name}</p>
                <p className="text-xs md:text-sm text-primary font-medium">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
