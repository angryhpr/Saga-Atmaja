import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

import { Autoplay, EffectFade, Pagination } from "swiper/modules";

const slides = [
  {
    img: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
    title: "Buah Segar Berkualitas",
    desc: "Dipetik langsung dari sumber terbaik"
  },
  {
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
    title: "Sayuran Organik",
    desc: "Sehat, segar, dan penuh nutrisi"
  },
  {
    img: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f",
    title: "Daging Pilihan",
    desc: "Kualitas premium untuk kebutuhan Anda"
  },
  {
    img: "gambar10.png",
    title: "Beras Berkualitas",
    desc: "Beras pilihan untuk cita rasa terbaik"
  }
];

function HeroSlider() {
  return (
    <div className="w-full h-[250px] md:h-[300px]">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        loop={true}
        className="h-full"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div className="relative w-full h-full">

              {/* Image */}
              <img
                src={`${slide.img}?auto=format&fit=crop&w=1200&q=80`}
                alt="slide"
                className="w-full h-full object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40"></div>

              {/* Glass Text */}
              <div className="absolute inset-0 flex items-center justify-center px-4">
                <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl text-center text-white shadow-lg">
                  <h2 className="text-xl md:text-2xl font-bold mb-1">
                    {slide.title}
                  </h2>
                  <p className="text-sm md:text-base opacity-90">
                    {slide.desc}
                  </p>
                </div>
              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default HeroSlider;