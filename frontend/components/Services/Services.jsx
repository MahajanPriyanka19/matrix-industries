import { services } from "@/constants/data";
import ServiceCard from "./ServiceCard";

export default function Services() {
  return (
    <section
      id="services"
      className="py-28 bg-[#050505]"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

       <div className="text-center mb-20">

  <p className="text-green-400 uppercase tracking-[5px] font-semibold">
    Our Services
  </p>

  <h2 className="mt-4 text-5xl md:text-6xl font-bold">
    Engineering Solutions
    <span className="text-green-400"> That Matter</span>
  </h2>

  <p className="mt-6 max-w-3xl mx-auto text-gray-400 leading-8">
    We provide innovative engineering, consulting and manufacturing
    solutions that help organizations improve efficiency, reduce risk,
    and achieve sustainable growth.
  </p>

</div>

        {/* Cards */}

       

<div className="grid grid-cols-3 gap-4">
 {services.map((service) => (
  <ServiceCard key={service.id} service={service} />

))}
</div>

      </div>
    </section>
  );
}