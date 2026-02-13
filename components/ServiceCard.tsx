import { ArrowRight, Baby, UtensilsCrossed, HeartHandshake } from "lucide-react";
import type { Service } from "@/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Baby,
  UtensilsCrossed,
  HeartHandshake,
};

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = iconMap[service.icon] ?? Baby;

  return (
    <div
      className={`group rounded-xl p-5 border shadow-sm hover:shadow-md transition-all ${
        service.featured
          ? "bg-orange-50 border-orange-100"
          : "bg-white border-gray-100"
      }`}
    >
      <div className="flex items-start justify-between">
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center shadow-sm text-primary mb-3 ${
            service.featured ? "bg-white" : "bg-orange-50"
          }`}
        >
          <Icon className="w-6 h-6" />
        </div>
        <button
          aria-label={`Ver más sobre ${service.title}`}
          className={`w-8 h-8 rounded-full flex items-center justify-center ${
            service.featured
              ? "bg-primary/10 text-primary"
              : "bg-gray-100 text-gray-500"
          }`}
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-1">{service.title}</h3>
      <p className="text-sm text-gray-600 line-clamp-2">
        {service.description}
      </p>
    </div>
  );
}
