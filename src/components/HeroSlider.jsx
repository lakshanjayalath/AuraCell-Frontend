
import React from "react";
import { Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import { Link } from "react-router-dom";

const slides = [
    {
        title: "Premium Quality",
        subtitle: "Designed for modern lifestyles",
        image: "/4k-monitor.jpg",
    },
    {
        title: "New Arrivals",
        subtitle: "Discover the latest trends",
        image: "/smart-watch.jpg",
    },
    {
        title: "Exclusive Deals",
        subtitle: "Limited offers available now",
        image: "/earbuds.jpg",
    },
];

export default function HeroSlider() {
    return (
        <section className="relative w-full h-[75vh] min-h-[500px] max-h-[800px] overflow-hidden bg-black">

            <Swiper
                slidesPerView={1}
                loop={true}
                autoplay={{
                    delay: 4000,
                    disableOnInteraction: false,
                }}
                pagination={{ clickable: true }}
                modules={[Pagination, Autoplay]}
                className="h-full [&_.swiper-pagination]:!bottom-8 [&_.swiper-pagination-bullet]:!h-2 [&_.swiper-pagination-bullet]:!w-2 [&_.swiper-pagination-bullet]:!bg-white/60 [&_.swiper-pagination-bullet]:!opacity-100 [&_.swiper-pagination-bullet-active]:!w-8 [&_.swiper-pagination-bullet-active]:!rounded-full [&_.swiper-pagination-bullet-active]:!bg-primary"
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        <div
                            className="relative h-full w-full bg-cover bg-center"
                            style={{
                                backgroundImage: `url(${slide.image})`,
                            }}
                        >
                            {/* Background overlays */}
                            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/20" />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

                            {/* Decorative glow */}
                            <div className="absolute -left-40 top-1/4 h-[400px] w-[400px] rounded-full bg-primary/20 blur-[130px]" />

                            {/* Hero content */}
                            <div className="relative z-10 flex h-full items-center">
                                <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-16">

                                    <div className="max-w-2xl text-white">

                                        {/* Badge */}
                                        <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">
                                            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />

                                            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/90 sm:text-sm">
                                                Discover Something New
                                            </span>
                                        </div>

                                        {/* Heading */}
                                        <h1 className="mb-6 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                                            {slide.title}
                                            <span className="mt-2 block text-primary">
                                                Starts Here.
                                            </span>
                                        </h1>

                                        {/* Subtitle */}
                                        <p className="mb-9 max-w-lg text-base leading-relaxed text-gray-300 sm:text-lg md:text-xl">
                                            {slide.subtitle}. Experience
                                            innovation, quality, and style
                                            with every purchase.
                                        </p>

                                        {/* Buttons */}
                                        <div className="flex flex-wrap items-center gap-5">

                                            <Link
                                                to="/products"
                                                className="group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 font-semibold text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/30"
                                            >
                                                Shop Now

                                                <span className="transition-transform duration-300 group-hover:translate-x-1">
                                                    →
                                                </span>
                                            </Link>

                                            <Link
                                                to="/products"
                                                className="border-b border-white/40 pb-1 text-sm font-medium text-white/80 transition-colors duration-300 hover:border-white hover:text-white sm:text-base"
                                            >
                                                Explore Collection
                                            </Link>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
}
