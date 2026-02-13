import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Share2, Clock, Quote } from "lucide-react";
import WhatsAppFab from "@/components/WhatsAppFab";
import { blogPosts, relatedPosts } from "@/lib/data";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug) ?? blogPosts[0];

  return (
    <>
      {/* Sticky header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-100 transition-all duration-300">
        <div className="px-6 h-16 md:h-20 flex items-center justify-between max-w-7xl mx-auto">
          <Link
            href="/blog"
            aria-label="Volver"
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>

          <div className="flex items-center gap-2">
            <span className="text-primary font-heading font-bold text-lg md:text-xl tracking-tight">
              Amaranto
            </span>
          </div>

          <button
            aria-label="Compartir artículo"
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-700 transition-colors"
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="pt-20 md:pt-28 pb-24">
        {/* Hero image */}
        <div className="max-w-5xl mx-auto px-6 mb-8 md:mb-12">
           <div className="relative w-full aspect-[4/3] md:aspect-[21/9] rounded-3xl overflow-hidden shadow-sm group">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1200px"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary text-white text-xs md:text-sm font-bold tracking-wide uppercase shadow-sm">
                #{post.tag}
              </span>
            </div>
          </div>
        </div>

        {/* Article content */}
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-gray-900 leading-tight mb-6">
            {post.title}
          </h1>

          {/* Byline */}
          <div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-8">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm relative">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                fill
                className="object-cover"
                sizes="48px"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold text-gray-900">
                {post.author.name}
              </span>
              <span className="text-sm text-gray-500">
                {post.date} &bull; {post.readTime} de lectura
              </span>
            </div>
          </div>

          {/* Body */}
          <article className="prose prose-lg prose-orange text-gray-700 max-w-none mb-16">
            <p className="lead">
              La llegada de un bebé transforma nuestro mundo por completo. Entre
              pañales y desvelos, surge una de las experiencias más desafiantes y
              hermosas: la lactancia materna. No es solo alimento; es un sistema
              de comunicación único.
            </p>

            <p>
              Muchas madres se preguntan si lo están haciendo bien. La respuesta
              corta es: sí, lo estás haciendo increíble. Tu cuerpo está diseñado
              con una sabiduría milenaria para proveer exactamente lo que tu
              pequeño necesita en cada etapa de su desarrollo.
            </p>

            {/* Quote block */}
            <div className="my-10 pl-8 border-l-4 border-primary bg-orange-50/50 rounded-r-2xl p-8 relative">
              <Quote className="w-8 h-8 text-primary/20 absolute top-4 left-4" />
              <p className="text-xl md:text-2xl font-heading font-medium text-gray-900 italic leading-relaxed">
                &ldquo;La lactancia es el vínculo más puro entre mamá y bebé, un
                regalo de salud que dura para toda la vida.&rdquo;
              </p>
            </div>

            <h3>
              Nutrición que evoluciona
            </h3>

            <p>
              A diferencia de las fórmulas, la leche materna es un fluido vivo.
              Cambia su composición nutricional día a día, e incluso durante una
              misma toma, para adaptarse a si tu bebé tiene sed, hambre o
              necesita anticuerpos específicos porque hay un virus en el
              ambiente.
            </p>

            <p>
              Además de los beneficios inmunológicos, el contacto piel con piel
              durante la lactancia regula la temperatura del bebé, su ritmo
              cardíaco y reduce sus niveles de estrés.
            </p>
          </article>

           {/* Related articles */}
          <div className="pt-12 border-t border-gray-100">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold font-heading text-gray-900">
                Artículos Relacionados
              </h2>
              <Link
                href="/blog"
                className="text-primary font-bold hover:text-primary-dark transition-colors"
              >
                Ver todo
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-gray-100"
                >
                  <div className="h-48 w-full relative overflow-hidden">
                    <Image
                      src={related.image}
                      alt={related.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-xs uppercase font-bold text-primary tracking-wider mb-2 block">
                      {related.tag}
                    </span>
                    <h3 className="font-heading font-bold text-gray-900 text-lg leading-tight mb-3 group-hover:text-primary transition-colors">
                      {related.title}
                    </h3>
                    <div className="flex items-center text-gray-400 text-sm">
                      <Clock className="w-4 h-4 mr-1.5" />
                      {related.readTime}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <WhatsAppFab />
    </>
  );
}
