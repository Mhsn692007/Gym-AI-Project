import ServiceCard from "@/components/ServiceCard";
import PageHero from "@/components/PageHero";
import { services } from "@/lib/services";

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="OUR"
        highlight="SERVICES"
        subtitle="More than a gym. A complete fitness experience built around your goals."
        backgroundImage="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1920&q=80"
      />

      <section className="py-20 bg-gym-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.title}
                href={service.href}
                icon={service.icon}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
