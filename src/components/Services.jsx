import { CreditCard, RotateCcw, Headphones, Truck } from "lucide-react";

const services = [
  { title: "Secure Payment", description: "100% secure payment", icon: CreditCard },
  { title: "30 Days Return", description: "Easy returns on eligible items", icon: RotateCcw },
  { title: "24/7 Support", description: "We're here to help", icon: Headphones },
  { title: "Free Delivery", description: "On qualifying orders", icon: Truck },
];

export default function Services() {
  return (
    <section id="services" className="service-section text-white" data-aos="fade-up">
      <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 py-10 lg:grid-cols-4 lg:px-8 lg:py-12">
        {services.map(({ title, description, icon: Icon }) => (
          <div
            key={title}
            className="flex min-h-28 flex-col items-center justify-center px-3 text-center"
          >
            <Icon size={34} strokeWidth={1.7} />
            <h3 className="mt-5 text-sm font-bold sm:text-base">{title}</h3>
            <p className="mt-1 text-xs text-blue-300 sm:text-sm">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
