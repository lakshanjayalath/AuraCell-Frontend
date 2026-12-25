
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import axios from "axios";
import ProductCard from "./ProductCard";

export default function NewArrivals() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios
            .get(import.meta.env.VITE_API_URL + "/api/products")
            .then((res) => {
                const sorted = [...res.data]
                    .sort((a, b) => (a._id < b._id ? 1 : -1))
                    .slice(0, 5);

                setProducts(sorted);
            })
            .catch((err) => console.error(err));
    }, []);

    return (
        <section className="w-full overflow-hidden bg-white py-16 sm:py-20 lg:py-24">

            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

                {/* Section Header */}
                <div className="mb-10 flex flex-col gap-5 sm:mb-12 md:flex-row md:items-end md:justify-between">

                    <div>
                        <div className="mb-3 flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-primary" />
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                                Just Landed
                            </span>
                        </div>

                        <h2 className="text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl lg:text-5xl">
                            New Arrivals
                            <span className="text-primary">.</span>
                        </h2>

                        <p className="mt-3 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
                            Discover our latest products and explore
                            what's new in our collection.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 text-sm font-medium text-gray-500">
                        <span>Explore our latest collection</span>
                        <span className="text-lg text-primary">→</span>
                    </div>

                </div>

                {/* Product Slider */}
                <div className="relative">

                    <Swiper
                        modules={[Navigation]}
                        navigation={true}
                        slidesPerView="auto"
                        spaceBetween={20}
                        grabCursor={true}
                        className="w-full"
                    >
                        {products.map((product) => (
                            <SwiperSlide
                                key={product.productID}
                                className="!h-auto !w-[260px] sm:!w-[280px] lg:!w-[290px]"
                            >
                                <ProductCard product={product} />
                            </SwiperSlide>
                        ))}
                    </Swiper>

                </div>

                {/* Bottom Section */}
                <div className="mt-12 flex items-center justify-center">
                    <div className="h-px w-16 bg-gray-200" />
                    <div className="mx-3 h-2 w-2 rounded-full bg-primary" />
                    <div className="h-px w-16 bg-gray-200" />
                </div>

            </div>
        </section>
    );
}
