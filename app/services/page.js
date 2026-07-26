import ServiceCard from "@/components/ServiceCard";
import { services } from "@/lib/services";

export default function ServicesPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-gym-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="px-4 py-2 bg-gym-red/10 border border-gym-red/30 rounded-full text-gym-red text-sm font-medium tracking-wide uppercase">
              What We Offer
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mt-6 mb-6">
              OUR <span className="text-gym-red">SERVICES</span>
            </h1>
            <p className="text-lg text-gym-white/60 leading-relaxed">
              More than a gym. A complete fitness experience built around your
              goals.
            </p>
          </div>
        </div>
      </section>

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
