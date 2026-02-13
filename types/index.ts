export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  tag: string;
  author: {
    name: string;
    avatar: string;
  };
  date: string;
  readTime: string;
  content?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}
