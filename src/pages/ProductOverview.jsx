
import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useParams } from "react-router-dom";

import Loader from "../components/Loader";
import ImageSlider from "../components/ImageSlider";
import { addToCart, loadCart } from "../utils/cart";

import {
    BsCart3,
    BsLightningCharge,
    BsShieldCheck,
    BsTruck,
    BsTag
} from "react-icons/bs";

export default function ProductOverview() {
    const params = useParams();

    const [status, setStatus] = useState("loading");
    const [product, setProduct] = useState(null);

    useEffect(() => {
        axios
            .get(import.meta.env.VITE_API_URL + "/api/products/" + params.id)
            .then((res) => {
                setProduct(res.data);
                setStatus("Success");
            })
            .catch(() => {
                toast.error("Failed to load product details");
                setStatus("Error");
            });
    }, []);

    return (
        <main className="min-h-screen w-full bg-gray-50 text-secondary">

            {/* Loading */}
            {status === "loading" && (
                <div className="flex min-h-[70vh] items-center justify-center">
                    <Loader />
                </div>
            )}

            {/* Product Details */}
            {status === "Success" && product && (
                <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-10 lg:py-16">

                    {/* Breadcrumb */}
                    <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-gray-400">
                        <Link
                            to="/"
                            className="transition-colors hover:text-secondary/30"
                        >
                            Home
                        </Link>

                        <span>/</span>

                        <Link
                            to="/products"
                            className="transition-colors hover:text-secondary/30"
                        >
                            Products
                        </Link>

                        <span>/</span>

                        <span className="font-medium text-secondary">
                            {product.name}
                        </span>
                    </div>

                    {/* Main Product Layout */}
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">

                        {/* Product Image */}
                        <div className="relative">

                            <div className="sticky top-24 overflow-hidden rounded-3xl border border-gray-100 bg-white p-4 shadow-sm sm:p-8">

                                {/* Product Badge */}
                                <div className="absolute left-7 top-7 z-10 flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-accent">
                                    <BsTag />
                                    Product Details
                                </div>

                                <div className="flex min-h-[350px] items-center justify-center pt-8 sm:min-h-[480px]">
                                    <ImageSlider images={product.images} />
                                </div>

                                <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-400">
                                    <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                                    Premium Product Collection
                                </div>

                            </div>
                        </div>

                        {/* Product Information */}
                        <div className="flex flex-col">

                            {/* Product ID */}
                            <div className="mb-5 flex flex-wrap items-center gap-3">

                                <span className="rounded-full bg-primary/10 px-4 py-2 text-xs font-bold tracking-wider text-accent">
                                    {product.productID}
                                </span>

                                <span className="rounded-full bg-green-500/15 px-4 py-2 text-xs font-medium text-accent shadow-sm">
                                    {product.category}
                                </span>

                            </div>

                            {/* Product Title */}
                            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-secondary sm:text-4xl lg:text-5xl">
                                {product.name}
                            </h1>

                            {/* Alternative Names */}
                            {product.altNames?.length > 0 && (
                                <div className="mt-4 flex flex-wrap items-center gap-2">
                                    {product.altNames.map((name, index) => (
                                        <span
                                            key={index}
                                            className="text-sm text-gray-400"
                                        >
                                            {index > 0 && (
                                                <span className="mr-2">|</span>
                                            )}
                                            {name}
                                        </span>
                                    ))}
                                </div>
                            )}

                            {/* Divider */}
                            <div className="my-7 h-px w-full bg-gray-200" />

                            {/* Price */}
                            <div className="rounded-2xl border border-gray-100 bg-white p-5 sm:p-6">

                                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
                                    Our Price
                                </p>

                                {product.labelledPrice > product.price ? (
                                    <div className="flex flex-wrap items-center gap-3">

                                        <span className="text-lg text-gray-400 line-through">
                                            LKR {product.labelledPrice.toFixed(2)}
                                        </span>

                                        <span className="rounded-lg bg-red-50 px-3 py-1 text-xs font-bold text-red-500">
                                            {Math.round(
                                                ((product.labelledPrice - product.price) /
                                                    product.labelledPrice) * 100
                                            )}% OFF
                                        </span>

                                    </div>
                                ) : null}

                                <p className="mt-2 text-3xl font-extrabold tracking-tight text-accent sm:text-4xl">
                                    LKR {product.price.toFixed(2)}
                                </p>

                            </div>

                            {/* Description */}
                            <div className="mt-8">

                                <h3 className="mb-3 text-lg font-bold text-secondary">
                                    Product Description
                                </h3>

                                <p className="text-sm leading-8 text-gray-500 sm:text-base">
                                    {product.description}
                                </p>

                            </div>

                            {/* Product Benefits */}
                            <div className="my-8 grid grid-cols-1 gap-4 border-y border-gray-200 py-6 sm:grid-cols-2">

                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary">
                                        <BsShieldCheck />
                                    </div>

                                    <div>
                                        <p className="text-sm font-bold text-secondary">
                                            Quality Products
                                        </p>
                                        <p className="text-xs text-gray-400">
                                            Carefully selected
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary">
                                        <BsTruck />
                                    </div>

                                    <div>
                                        <p className="text-sm font-bold text-secondary">
                                            Shopping Made Easy
                                        </p>
                                        <p className="text-xs text-gray-400">
                                            Simple checkout process
                                        </p>
                                    </div>
                                </div>

                            </div>

                            {/* Action Buttons */}
                            <div className="mt-auto flex flex-col gap-4 sm:flex-row">

                                <button
                                    className="flex min-h-[56px] flex-1 items-center justify-center gap-3 rounded-xl bg-accent px-6 py-4 font-bold text-white shadow-lg shadow-accent/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/30 active:scale-[0.98]"
                                    onClick={() => {
                                        addToCart(product, 1);
                                        toast.success("Added to cart");
                                    }}
                                >
                                    <BsCart3 className="text-xl" />
                                    Add to Cart
                                </button>

                                <Link
                                    to="/checkout"
                                    state={[{
                                        image: product.images[0],
                                        productID: product.productID,
                                        name: product.name,
                                        price: product.price,
                                        labelledPrice: product.labelledPrice,
                                        quantity: 1
                                    }]}
                                    className="flex min-h-[56px] flex-1 items-center justify-center gap-3 rounded-xl border-2 border-accent bg-primary px-6 py-4 font-bold text-accent transition-all duration-300 hover:-translate-y-1 hover:bg-primary/90 active:scale-[0.98]"
                                >
                                    <BsLightningCharge className="text-xl" />
                                    Buy Now
                                </Link>

                            </div>

                            {/* Additional Note */}
                            <p className="mt-5 text-center text-xs leading-relaxed text-gray-400">
                                Thank you for shopping with us. Enjoy discovering your next favorite product.
                            </p>

                        </div>

                    </div>
                </section>
            )}

            {/* Error */}
            {status === "Error" && (
                <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">

                    <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-3xl text-red-500">
                        !
                    </div>

                    <h2 className="text-2xl font-bold text-secondary">
                        Product Not Available
                    </h2>

                    <p className="mt-3 text-sm text-gray-500">
                        We couldn't load the product details. Please try again.
                    </p>

                    <Link
                        to="/products"
                        className="mt-7 rounded-xl bg-accent px-7 py-3 font-semibold text-white transition-colors hover:bg-accent/80"
                    >
                        Browse Products
                    </Link>

                </div>
            )}

        </main>
    );
}
