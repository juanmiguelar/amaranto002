import Image from "next/image";
import { Quote } from "lucide-react";

export default function SectionCard({
  quote,
}: {
  quote: string;
}) {
  return (
    <section className="px-6 py-12 md:py-20 max-w-7xl mx-auto">
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-orange-50 text-center relative overflow-hidden max-w-4xl mx-auto hover:shadow-md transition-shadow">
        <Quote className="w-12 h-12 md:w-16 md:h-16 text-primary/10 absolute top-6 left-6 -scale-x-100" />
        {/* Decorative brand watermark */}
        <Image
          src="/logo.webp"
          alt=""
          width={80}
          height={80}
          className="absolute bottom-4 right-4 md:bottom-6 md:right-6 opacity-[0.08] pointer-events-none"
          aria-hidden="true"
        />
        <h2 className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl text-gray-900 relative z-10 leading-relaxed">
          &ldquo;{quote}&rdquo;
        </h2>
        <div className="mt-6 md:mt-8 flex justify-center">
          <div className="h-1.5 w-20 bg-primary rounded-full opacity-30" />
        </div>
      </div>
    </section>
  );
}
