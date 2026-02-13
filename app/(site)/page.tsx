import Image from "next/image";
import { Star, CalendarDays, MessageCircle, ArrowRight } from "lucide-react"; // Added ArrowRight
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SectionCard from "@/components/SectionCard";
import WhatsAppFab from "@/components/WhatsAppFab";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main className="w-full bg-warm-beige/30 min-h-screen pt-16 pb-24 relative overflow-hidden">
        {/* Decorative background blob */}
        <div className="absolute top-0 right-0 w-64 h-64 md:w-[800px] md:h-[800px] bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

        {/* Hero */}
        <Hero />

        {/* Mission quote */}
        <SectionCard quote="Trabajamos con corazón, amor y respeto." />

        {/* About Us */}
        <section className="px-6 pb-12 md:py-20 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12 gap-4">
            <div className="max-w-2xl">
              <span className="text-primary font-bold tracking-wider uppercase text-sm">Nuestra Esencia</span>
              <h3 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mt-2">
                Sobre Nosotros
              </h3>
              <p className="text-gray-600 mt-4 text-lg hidden md:block">
                Somos un equipo multidisciplinario comprometido con la salud y el bienestar de tu familia.
              </p>
            </div>
            <a
              href="/nosotros"
              className="group inline-flex items-center text-primary font-bold hover:text-primary-dark transition-colors"
            >
              Conoce al equipo
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
            {/* Text content for mobile/tablet if needed, currently reusing the grid */}
             
            {/* 2x2 Photo Grid - Centered or Full Width */}
             <div className="grid grid-cols-2 gap-4 md:gap-6 max-w-2xl mx-auto md:mx-0 w-full">
              {/* Item 1: Large vertical */}
              <div className="relative rounded-2xl overflow-hidden shadow-md aspect-[3/4] group col-span-1 row-span-2">
                <Image
                  src="/placeholder-about-1.svg"
                  alt="Nutricionista consultando con una madre"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4">
                  <p className="text-white text-lg font-bold font-heading">
                    Dra. Sofía
                  </p>
                  <p className="text-white/80 text-sm">Lactancia</p>
                </div>
              </div>

              {/* Item 2: Square */}
              <div className="relative rounded-2xl overflow-hidden shadow-md aspect-square group">
                <Image
                  src="/placeholder-about-2.svg"
                  alt="Bebé sosteniendo un dedo"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
              </div>

              {/* Item 3: Stat card */}
              <div className="relative rounded-2xl overflow-hidden shadow-md aspect-square bg-white group flex items-center justify-center border border-orange-50">
                <div className="text-center p-4">
                  <div className="bg-orange-50 p-4 rounded-full inline-flex items-center justify-center mb-3 shadow-sm text-primary">
                    <Star className="w-6 h-6 fill-primary" />
                  </div>
                  <p className="text-primary font-bold text-xl md:text-2xl">5 años</p>
                  <p className="text-gray-600 text-sm leading-tight mt-1">
                    Cuidando familias
                  </p>
                </div>
              </div>
            </div>

            {/* Additional content or decorative elements for desktop right col */}
            <div className="hidden md:block space-y-8">
               <div className="bg-white p-8 rounded-3xl shadow-sm border border-orange-50">
                 <h4 className="font-heading font-bold text-2xl text-gray-900 mb-4">¿Por qué elegirnos?</h4>
                 <ul className="space-y-4">
                   {[
                     "Atención personalizada y empática",
                     "Basado en evidencia científica actualizada",
                     "Acompañamiento respetuoso de tus decisiones",
                     "Equipo multidisciplinario"
                   ].map((item, i) => (
                     <li key={i} className="flex items-center gap-3 text-gray-700">
                       <div className="w-2 h-2 rounded-full bg-primary" />
                       {item}
                     </li>
                   ))}
                 </ul>
               </div>
            </div>
          </div>

          {/* Peek carousel / Info Cards */}
          <div className="mt-12 md:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-orange-50 flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer group">
              <div className="bg-orange-100 p-3 rounded-xl text-primary group-hover:scale-110 transition-transform">
                <CalendarDays className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-lg text-gray-800">Próximos Talleres</p>
                <p className="text-sm text-gray-500">Aprende con nosotras • 24 Oct</p>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-300 ml-auto group-hover:text-primary transition-colors" />
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-orange-50 flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer group">
              <div className="bg-orange-100 p-3 rounded-xl text-primary group-hover:scale-110 transition-transform">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-lg text-gray-800">Consultas</p>
                <p className="text-sm text-gray-500">Virtuales y Presenciales</p>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-300 ml-auto group-hover:text-primary transition-colors" />
            </div>
             {/* Added 3rd card for balance on desktop */}
             <div className="hidden lg:flex bg-white p-6 rounded-2xl shadow-sm border border-orange-50 items-center gap-4 hover:shadow-md transition-shadow cursor-pointer group">
              <div className="bg-orange-100 p-3 rounded-xl text-primary group-hover:scale-110 transition-transform">
                <Star className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-lg text-gray-800">Recursos Gratuitos</p>
                <p className="text-sm text-gray-500">Guías y descargables</p>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-300 ml-auto group-hover:text-primary transition-colors" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFab />
    </>
  );
}
