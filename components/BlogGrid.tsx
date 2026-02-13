import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@/types";

export default function BlogGrid({ posts }: { posts: BlogPost[] }) {
  return (
    <section className="px-6 mb-10 md:mb-20 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <span className="text-primary font-bold tracking-wider uppercase text-sm block mb-2">Recursos</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-heading">
            Blog &amp; Consejos
          </h2>
        </div>
        <Link
          href="/blog"
          className="hidden md:flex items-center gap-2 text-primary font-bold hover:text-primary-dark transition-colors"
        >
          Ver todos
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 md:gap-8 md:grid-cols-3 lg:grid-cols-4">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="flex flex-col gap-3 group cursor-pointer"
          >
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden shadow-sm bg-gray-100">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              <span className="absolute top-3 right-3 bg-white/95 backdrop-blur px-3 py-1 rounded-full text-[10px] md:text-xs font-bold text-primary uppercase tracking-wide shadow-sm">
                #{post.tag}
              </span>
            </div>
            <h3 className="text-sm md:text-lg font-bold text-gray-900 leading-tight group-hover:text-primary transition-colors">
              {post.title}
            </h3>
          </Link>
        ))}
      </div>

      <Link
        href="/blog"
        className="md:hidden block w-full mt-8 py-4 text-center font-bold text-primary border border-primary/30 rounded-xl hover:bg-primary/5 transition-colors"
      >
        Ver todos los artículos
      </Link>
    </section>
  );
}
