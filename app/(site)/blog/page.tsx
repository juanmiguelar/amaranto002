import Navbar from "@/components/Navbar";
import BlogGrid from "@/components/BlogGrid";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import { blogPosts } from "@/lib/data";

export default function BlogListPage() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen relative bg-white overflow-hidden">
        <main className="pt-20 pb-24">
          <section className="px-6 mb-12 md:mb-20 text-center max-w-4xl mx-auto pt-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 font-heading mb-4">
              Blog &amp; <span className="text-primary">Recursos</span>
            </h1>
            <p className="text-gray-600 leading-relaxed text-lg md:text-xl max-w-2xl mx-auto">
              Artículos, guías y consejos para acompañarte en cada etapa.
            </p>
          </section>

          <BlogGrid posts={blogPosts} />
        </main>

        <Footer />
      </div>

      <WhatsAppFab />
    </>
  );
}
