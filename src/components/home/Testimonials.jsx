import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Rajesh Sharma",
    company: "ABC Manufacturing",
    image: "https://i.pravatar.cc/150?img=11",
    review:
      "Midhil Technologies transformed our SAP landscape. Their consultants were highly skilled and delivered the project ahead of schedule.",
  },
  {
    name: "Priya Verma",
    company: "Healthcare Solutions",
    image: "https://i.pravatar.cc/150?img=25",
    review:
      "Excellent implementation support and outstanding customer service. Highly recommended for SAP consulting.",
  },
  {
    name: "Amit Kapoor",
    company: "Retail Group",
    image: "https://i.pravatar.cc/150?img=36",
    review:
      "Professional team with deep SAP knowledge. They helped us migrate smoothly to SAP S/4HANA.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-gradient-to-br from-slate-900 to-blue-950 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">

          <span className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white">
            Testimonials
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            What Our Clients Say
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">
            We build long-term partnerships through quality SAP consulting,
            innovation, and reliable customer support.
          </p>

        </div>

        <Swiper
          slidesPerView={1}
          spaceBetween={30}
          loop={true}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          modules={[Autoplay, Pagination]}
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur-lg transition duration-300 hover:-translate-y-2 hover:bg-white/15">

                <div className="mb-6 flex items-center gap-4">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 rounded-full border-2 border-blue-500 object-cover"
                  />

                  <div>
                    <h3 className="font-bold text-white">
                      {item.name}
                    </h3>

                    <p className="text-sm text-slate-300">
                      {item.company}
                    </p>
                  </div>

                </div>

                <div className="mb-6 flex gap-1 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>

                <p className="leading-7 text-slate-200">
                  "{item.review}"
                </p>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}