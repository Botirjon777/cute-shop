"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import Image from "next/image";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const banners = [
  {
    id: 1,
    title: "Summer Collection 2024",
    subtitle: "Cute & Comfy Styles for Your Little Ones",
    image: "/images/banner1.jpg",
    color: "from-pink-300 to-purple-300",
  },
  {
    id: 2,
    title: "New Arrivals",
    subtitle: "Adorable Dresses & Outfits",
    image: "/images/banner2.jpg",
    color: "from-purple-300 to-pink-300",
  },
  {
    id: 3,
    title: "Special Offer",
    subtitle: "Up to 30% Off on Selected Items",
    image: "/images/banner3.jpg",
    color: "from-pink-400 to-purple-400",
  },
];

export default function Banner() {
  return (
    <div className="relative w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          bulletActiveClass: "swiper-pagination-bullet-active !bg-pink-500",
        }}
        effect="fade"
        loop={true}
        className="h-full"
      >
        {banners.map((banner) => (
          <SwiperSlide key={banner.id}>
            <div
              className={`relative w-full h-full bg-linear-to-r ${banner.color} flex items-center justify-center`}
            >
              <div className="text-center z-10 px-4">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-slideDown">
                  {banner.title}
                </h2>
                <p className="text-xl md:text-2xl text-white/90 mb-8 animate-slideUp">
                  {banner.subtitle}
                </p>
                <button className="px-8 py-4 bg-white text-pink-500 font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                  Shop Now
                </button>
              </div>
              {/* Decorative elements */}
              <div className="absolute top-10 left-10 w-20 h-20 bg-white/20 rounded-full animate-float" />
              <div
                className="absolute bottom-10 right-10 w-32 h-32 bg-white/20 rounded-full animate-float"
                style={{ animationDelay: "1s" }}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style jsx global>{`
        .swiper-pagination-bullet {
          background: white;
          opacity: 0.5;
        }
        .swiper-pagination-bullet-active {
          opacity: 1;
        }
      `}</style>
    </div>
  );
}
