import type { Service, Testimonial, BlogPost, TeamMember } from "@/types";

export const services: Service[] = [
  {
    id: "lactancia",
    title: "Asesoría en Lactancia",
    description:
      "Apoyo profesional para lograr una lactancia exitosa y sin dolor desde el primer día.",
    icon: "Baby",
    featured: true,
  },
  {
    id: "alimentacion",
    title: "Alimentación Complementaria",
    description:
      "Introducción de sólidos, método BLW y manejo de selectividad alimentaria.",
    icon: "UtensilsCrossed",
  },
  {
    id: "crianza",
    title: "Crianza y Acompañamiento",
    description:
      "Guía empática para padres primerizos, sueño infantil y rutinas saludables.",
    icon: "HeartHandshake",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote:
      "Gracias a Amaranto, la lactancia dejó de ser dolorosa. Ahora disfruto cada momento con mi bebé Leo.",
    name: "María González",
    role: "Mamá de Leo",
    avatar: "/placeholder-avatar-1.svg",
  },
  {
    id: "2",
    quote:
      "Increíble la paciencia y el amor con el que nos explicaron el inicio de la alimentación complementaria.",
    name: "Carlos Ruiz",
    role: "Papá de Sofi",
    avatar: "/placeholder-avatar-2.svg",
  },
  {
    id: "3",
    quote:
      "Me sentí escuchada y comprendida. El taller de sueño nos devolvió las noches tranquilas.",
    name: "Ana Vargas",
    role: "Mamá de Javi",
    avatar: "/placeholder-avatar-3.svg",
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "5-mitos-sobre-blw",
    title: "5 mitos sobre el BLW que debes olvidar",
    excerpt:
      "Descubre la verdad detrás de los mitos más comunes sobre el Baby Led Weaning.",
    image: "/placeholder-blog-1.svg",
    tag: "BLW",
    author: { name: "Dra. Amaranto", avatar: "/placeholder-author.svg" },
    date: "15 Oct 2023",
    readTime: "4 min",
    content: `La llegada de un bebé transforma nuestro mundo por completo. Entre pañales y desvelos, surge una de las experiencias más desafiantes y hermosas: la alimentación complementaria.

Muchas familias se preguntan cuál es la mejor forma de introducir sólidos. El Baby Led Weaning (BLW) se ha popularizado, pero con él han surgido también mitos que generan temor innecesario.`,
  },
  {
    slug: "crisis-de-lactancia",
    title: "Crisis de lactancia: ¿Qué son y cómo superarlas?",
    excerpt:
      "Las crisis de lactancia son normales. Te explicamos qué esperar y cómo manejarlas.",
    image: "/placeholder-blog-2.svg",
    tag: "Lactancia",
    author: { name: "Dra. Amaranto", avatar: "/placeholder-author.svg" },
    date: "12 Oct 2023",
    readTime: "5 min",
    content: `La llegada de un bebé transforma nuestro mundo por completo. Entre pañales y desvelos, surge una de las experiencias más desafiantes y hermosas: la lactancia materna. No es solo alimento; es un sistema de comunicación único.

Muchas madres se preguntan si lo están haciendo bien. La respuesta corta es: sí, lo estás haciendo increíble. Tu cuerpo está diseñado con una sabiduría milenaria para proveer exactamente lo que tu pequeño necesita en cada etapa de su desarrollo.`,
  },
  {
    slug: "beneficios-lactancia-materna",
    title: "Beneficios de la Lactancia Materna: Una Guía con Amor",
    excerpt:
      "Todo lo que necesitas saber sobre los beneficios de la lactancia para mamá y bebé.",
    image: "/placeholder-blog-3.svg",
    tag: "Lactancia",
    author: { name: "Dra. Amaranto", avatar: "/placeholder-author.svg" },
    date: "10 Oct 2023",
    readTime: "6 min",
    content: `La llegada de un bebé transforma nuestro mundo por completo. Entre pañales y desvelos, surge una de las experiencias más desafiantes y hermosas: la lactancia materna. No es solo alimento; es un sistema de comunicación único.

Muchas madres se preguntan si lo están haciendo bien. La respuesta corta es: sí, lo estás haciendo increíble. Tu cuerpo está diseñado con una sabiduría milenaria para proveer exactamente lo que tu pequeño necesita en cada etapa de su desarrollo.`,
  },
  {
    slug: "alimentacion-complementaria-cuando-empezar",
    title: "Alimentación complementaria: ¿Cuándo empezar?",
    excerpt: "Señales de que tu bebé está listo para iniciar sólidos.",
    image: "/placeholder-blog-4.svg",
    tag: "Nutrición",
    author: { name: "Dra. Amaranto", avatar: "/placeholder-author.svg" },
    date: "8 Oct 2023",
    readTime: "4 min",
    content: `El momento de iniciar la alimentación complementaria es uno de los hitos más importantes en el desarrollo de tu bebé. Pero, ¿cómo saber cuándo está realmente listo?

Los expertos recomiendan esperar hasta los 6 meses, pero más allá de la edad, existen señales claras que indican que tu pequeño está preparado para explorar nuevos sabores y texturas.`,
  },
];

export const relatedPosts: BlogPost[] = [
  {
    slug: "alimentacion-complementaria-cuando-empezar",
    title: "Alimentación complementaria: ¿Cuándo empezar?",
    excerpt: "",
    image: "/placeholder-blog-4.svg",
    tag: "Nutrición",
    author: { name: "Dra. Amaranto", avatar: "/placeholder-author.svg" },
    date: "8 Oct 2023",
    readTime: "4 min",
  },
  {
    slug: "sueno-bebe-primeros-meses",
    title: "El sueño del bebé en los primeros meses",
    excerpt: "",
    image: "/placeholder-blog-5.svg",
    tag: "Maternidad",
    author: { name: "Dra. Amaranto", avatar: "/placeholder-author.svg" },
    date: "5 Oct 2023",
    readTime: "6 min",
  },
  {
    slug: "papillas-ricas-en-hierro",
    title: "Papillas ricas en hierro",
    excerpt: "",
    image: "/placeholder-blog-6.svg",
    tag: "Recetas",
    author: { name: "Dra. Amaranto", avatar: "/placeholder-author.svg" },
    date: "1 Oct 2023",
    readTime: "3 min",
  },
];

/**
 * Team members displayed on the Nosotros page.
 * Each member has a name, professional role, and avatar image.
 */
export const teamMembers: TeamMember[] = [
  {
    name: "Dra. Ana Solís",
    role: "Nutricionista Pediátrica",
    image: "/placeholder-team-1.svg",
  },
  {
    name: "Carlos Méndez",
    role: "Chef Ejecutivo",
    image: "/placeholder-team-2.svg",
  },
  {
    name: "Sofía Vargas",
    role: "Especialista en Lactancia",
    image: "/placeholder-team-3.svg",
  },
  {
    name: "Dr. Luis Mora",
    role: "Pediatra",
    image: "/placeholder-team-4.svg",
  },
];
