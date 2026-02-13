import Image from "next/image";
import { MapPin, Send } from "lucide-react";
import Navbar from "@/components/Navbar";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import BlogGrid from "@/components/BlogGrid";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import { services, testimonials, blogPosts } from "@/lib/data";

export default function ServiciosPage() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen relative bg-white overflow-hidden">
        {/* Main content */}
        <main className="pt-20 pb-24">
          {/* Hero intro */}
          <section className="px-6 mb-12 md:mb-20 text-center max-w-4xl mx-auto pt-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 font-heading mb-4">
              Cuidando el futuro,{" "}
              <span className="text-primary">paso a paso.</span>
            </h1>
            <p className="text-gray-600 leading-relaxed text-lg md:text-xl max-w-2xl mx-auto">
              Acompañamiento integral en nutrición materno-infantil para criar
              niños sanos y felices.
            </p>
          </section>

          {/* Services */}
          <section className="px-6 mb-12 md:mb-20 max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 font-heading">
                Nuestros Servicios
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </section>

          {/* Testimonials */}
          <TestimonialCarousel testimonials={testimonials} />

          {/* Blog grid */}
          <BlogGrid posts={blogPosts.slice(0, 2)} />

          {/* Contact */}
          <section className="px-6 pb-6 md:pb-20 max-w-7xl mx-auto">
            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden flex flex-col md:flex-row">
              <div className="p-8 md:p-12 bg-primary text-white md:w-1/3 flex flex-col justify-between">
                <div>
                  <h2 className="text-3xl font-bold font-heading mb-4">
                    Hablemos
                  </h2>
                  <p className="text-white/90 text-lg leading-relaxed mb-8">
                    ¿Tienes dudas sobre la alimentación de tu bebé? Escríbenos y con gusto te orientaremos.
                  </p>
                </div>
                <div className="hidden md:block">
                  <div className="w-16 h-1 w-16 bg-white/20 rounded-full mb-8" />
                  <p className="text-sm text-white/80">
                    San Ramón, Alajuela <br />
                    Costa Rica
                  </p>
                </div>
              </div>

              <div className="p-8 md:p-12 md:w-2/3">
                <form className="space-y-6 max-w-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Tu Nombre
                      </label>
                      <input
                        id="name"
                        type="text"
                        placeholder="Ej: Ana Rodríguez"
                        className="w-full rounded-xl border-gray-300 bg-gray-50 p-3 text-sm focus:ring-primary focus:border-primary placeholder:text-gray-400 focus:ring-2 transition-all outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="whatsapp"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        WhatsApp
                      </label>
                      <input
                        id="whatsapp"
                        type="tel"
                        placeholder="+506 8888-8888"
                        className="w-full rounded-xl border-gray-300 bg-gray-50 p-3 text-sm focus:ring-primary focus:border-primary placeholder:text-gray-400 focus:ring-2 transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Mensaje
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Hola, me gustaría agendar una cita..."
                      className="w-full rounded-xl border-gray-300 bg-gray-50 p-3 text-sm focus:ring-primary focus:border-primary placeholder:text-gray-400 focus:ring-2 transition-all outline-none resize-none"
                    />
                  </div>

                  <div className="flex flex-col md:flex-row gap-6 items-center pt-2">
                    <button
                      type="button"
                      className="w-full md:w-auto bg-primary hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 active:scale-95"
                    >
                      Enviar Mensaje
                      <Send className="w-4 h-4" />
                    </button>
                    <p className="text-xs text-gray-400 text-center md:text-left">
                      Te responderemos lo antes posible.
                    </p>
                  </div>
                </form>

                {/* Location Map - Moved below form on mobile, or side/bottom on desktop? kept bottom for now within form/content area but styled better */}
                <div className="mt-12 pt-8 border-t border-gray-100">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="w-5 h-5 text-primary" />
                    <p className="text-sm font-bold text-gray-700 uppercase tracking-wider">
                      Ubicación
                    </p>
                  </div>
                  <div className="relative w-full h-48 md:h-64 rounded-2xl overflow-hidden shadow-sm group cursor-pointer bg-gray-200">
                    <Image
                      src="/placeholder-map.svg"
                      alt="Mapa de ubicación en San Ramón, Costa Rica"
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 800px"
                    />
                    <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>

      <WhatsAppFab />
    </>
  );
}
