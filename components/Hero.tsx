import Image from "next/image";
import { Heart, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative px-6 pt-8 pb-12 md:pt-20 md:pb-20 max-w-7xl mx-auto">
      {/* Decorative blob */}
      <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="flex flex-col md:grid md:grid-cols-2 gap-8 md:gap-16 items-center">
        {/* Headline */}
        <div className="space-y-4 relative z-10 md:order-1">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-primary text-xs md:text-sm font-semibold shadow-sm border border-orange-100">
            <Heart className="w-3 h-3 md:w-4 md:h-4 fill-primary" />
            Nutrición Materno-Infantil
          </span>

          <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl leading-[1.15] md:leading-[1.1] text-gray-900">
            ¿Preguntas lactancia?
            <br />
            <span className="text-primary">Te acompañamos</span> con amor
          </h1>

          <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-lg">
            Expertas en nutrición que entienden tu proceso. Un espacio seguro
            para mamá y bebé.
          </p>

          {/* CTA */}
          <div className="pt-2 md:pt-4">
            <button className="w-full md:w-auto bg-primary hover:bg-orange-600 text-white font-heading font-bold py-4 px-8 rounded-xl shadow-md shadow-orange-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group text-lg">
              Agenda tu cita
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Hero image card */}
        <div className="relative group rounded-2xl overflow-hidden shadow-lg aspect-[4/3] md:aspect-square w-full md:order-2">
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-10" />
          <Image
            src="/placeholder-hero.svg"
            alt="Equipo de nutricionistas de Amaranto sonriendo cálidamente"
            fill
            className="object-cover transform transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />

          {/* Floating badge */}
          <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 z-20 bg-white/95 backdrop-blur-sm px-4 py-2 md:px-6 md:py-3 rounded-xl shadow-md flex items-center gap-3">
            <div className="flex -space-x-2 md:-space-x-3">
              <div className="w-6 h-6 md:w-8 md:h-8 rounded-full border-2 border-white bg-orange-200" />
              <div className="w-6 h-6 md:w-8 md:h-8 rounded-full border-2 border-white bg-orange-300" />
            </div>
            <span className="text-xs md:text-sm font-semibold text-gray-800">
              +2k Familias
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
