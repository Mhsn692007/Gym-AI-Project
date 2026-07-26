import { services, getServiceBySlug } from "@/lib/services";
import ServiceDetail from "@/components/ServiceDetail";

export function generateStaticParams() {
  return services
    .filter((s) => s.slug !== "ai-fitness-planner")
    .map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }) {
  const service = getServiceBySlug(params.slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.title} - IronForge Gym`,
    description: service.shortDescription,
  };
}

export default function ServiceDetailPage({ params }) {
  const service = getServiceBySlug(params.slug);
  return <ServiceDetail service={service} />;
}
