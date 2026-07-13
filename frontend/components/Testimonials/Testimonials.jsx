"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import Image from "next/image";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "John Smith",
    designation: "Operations Director",
    company: "ABC Industries",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Matrix Industries exceeded our expectations with outstanding engineering expertise and timely project delivery.",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    designation: "Project Manager",
    company: "Global Manufacturing",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Their team delivered exceptional quality, professionalism, and innovative solutions throughout the project.",
  },
  {
    id: 3,
    name: "David Wilson",
    designation: "Engineering Head",
    company: "FutureTech Ltd.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Excellent communication, technical knowledge, and commitment. Highly recommended engineering partner.",
  },
  {
    id: 4,
    name: "David Wilson",
    designation: "Engineering Head",
    company: "FutureTech Ltd.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Excellent communication, technical knowledge, and commitment. Highly recommended engineering partner.",
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#070707]" id="testimonials">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[6px] text-green-400 font-semibold">
            Testimonials
          </p>

          <h2 className="text-5xl font-bold text-white mt-4">
            What Our Clients Say
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-5">
            Trusted by organizations worldwide for delivering innovative
            engineering and industrial solutions.
          </p>
        </div>

        <Swiper className=""
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          centeredSlides={false}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          navigation
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
            1200: {
              slidesPerView: 3,
            },
          }}
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="group h-full rounded-3xl border border-zinc-800 bg-[#111111] p-8 transition-all duration-500 hover:-translate-y-3 hover:border-green-500 hover:shadow-[0_0_40px_rgba(34,197,94,0.15)]">

                <Quote
                  size={42}
                  className="text-green-500 mb-6 opacity-60"
                />

                <div className="flex mb-6">
                  {[1,2,3,4,5].map((star)=>(
                    <Star
                      key={star}
                      size={18}
                      className="text-green-400 fill-green-400"
                    />
                  ))}
                </div>

                <p className="text-gray-300 leading-8 min-h-[170px]">
                  {item.review}
                </p>

                <div className="flex items-center gap-4 mt-8">

                  <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-green-500">

                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-110"
                    />

                  </div>

                  <div>

                    <h4 className="text-xl font-semibold text-white">
                      {item.name}
                    </h4>

                    <p className="text-green-400 text-sm">
                      {item.designation}
                    </p>

                    <p className="text-gray-500 text-sm">
                      {item.company}
                    </p>

                  </div>

                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}