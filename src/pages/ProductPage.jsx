
import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";

import { BsSearch, BsGrid } from "react-icons/bs";

export default function ProductPage() {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (isLoading) {
            axios
                .get(import.meta.env.VITE_API_URL + "/api/products")
                .then((response) => {
                    setProducts(response.data);
                    setIsLoading(false);
                })
                .catch((error) => {
                    console.error("Error fetching products:", error);
                    setIsLoading(false);
                    toast.error("Failed to load products");
                });
        }
    }, [isLoading]);

    return (
        <main className="min-h-[calc(100vh-85px)] w-full bg-gray-50">

            {/* Page Header */}
            <section className="relative overflow-hidden bg-accent px-5 py-14 text-white sm:px-8 sm:py-20">

                {/* Background Decorations */}
                <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-primary/20 blur-[100px]" />

                <div className="pointer-events-none absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-primary/10 blur-[100px]" />

                <div className="relative mx-auto max-w-7xl">

                    {/* Breadcrumb */}
                    <div className="mb-6 flex items-center justify-center gap-2 text-xs font-medium text-white/50 sm:justify-start">
                        <span>Home</span>
                        <span>/</span>
                        <span className="text-white">Products</span>
                    </div>

                    {/* Heading */}
                    <div className="text-center sm:text-left">

                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur-sm">
                            <span className="h-2 w-2 rounded-full bg-primary" />
                            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
                                Explore Our Collection
                            </span>
                        </div>

                        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                            Find Your
                            <span className="text-primary"> Perfect Tech.</span>
                        </h1>

                        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/60 sm:mx-0 sm:text-base">
                            Discover quality products, explore the latest
                            technology, and find everything you need
                            in one place.
                        </p>

                    </div>

                    {/* Search Bar */}
                    <div className="mt-9 flex w-full max-w-2xl items-center rounded-2xl border border-white/10 bg-white p-2 shadow-xl shadow-black/10">

                        <BsSearch className="ml-4 shrink-0 text-lg text-gray-400" />

                        <input
                            type="text"
                            onChange={async (e) => {
                                try {
                                    if (e.target.value == "") {
                                        setIsLoading(true);
                                    } else {
                                        const searchResult = await axios.get(
                                            import.meta.env.VITE_API_URL +
                                            "/api/products/search/" +
                                            e.target.value
                                        );

                                        setProducts(searchResult.data);
                                    }
                                } catch {
                                    toast.error("Search failed");
                                }
                            }}
                            placeholder="Search for products..."
                            className="h-12 w-full min-w-0 border-none bg-transparent px-4 text-sm text-secondary outline-none placeholder:text-gray-400 focus:ring-0"
                        />

                        <div className="hidden shrink-0 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white sm:block">
                            Search
                        </div>

                    </div>

                </div>
            </section>

            {/* Product Catalogue */}
            <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">

                {/* Catalogue Header */}
                <div className="mb-9 flex flex-wrap items-center justify-between gap-4">

                    <div>
                        <div className="flex items-center gap-2">
                            <BsGrid className="text-lg text-primary" />

                            <h2 className="text-2xl font-extrabold tracking-tight text-secondary sm:text-3xl">
                                Our Products
                            </h2>
                        </div>

                        <p className="mt-2 text-sm text-gray-500">
                            Discover our collection of quality products.
                        </p>
                    </div>

                    <div className="rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-gray-500">
                        {products.length} Products
                    </div>

                </div>

                {/* Products */}
                {isLoading ? (
                    <div className="flex min-h-[350px] items-center justify-center">
                        <Loader />
                    </div>
                ) : (
                    products.length > 0 ? (
                        <div className="grid grid-cols-1 justify-items-center gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {products.map((item) => (
                                <div
                                    key={item.productID}
                                    className="w-full max-w-[320px] transition-transform duration-300 hover:-translate-y-1"
                                >
                                    <ProductCard product={item} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex min-h-[350px] flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-white px-5 text-center">

                            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                                <BsSearch className="text-2xl text-primary" />
                            </div>

                            <h3 className="text-xl font-bold text-secondary">
                                No Products Found
                            </h3>

                            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-400">
                                We couldn't find any products matching
                                your search. Try searching with a
                                different keyword.
                            </p>

                        </div>
                    )
                )}

            </section>

        </main>
    );
}
