
import React, { useState } from "react";
import { BsCart3 } from "react-icons/bs";
import { MdMenu, MdClose } from "react-icons/md";
import { Link } from "react-router-dom";

import UserData from "./UserData";
import UserDataMobile from "./UserDataMobile";

export default function HomePage() {
    const [isSideBarOpen, setIsSidebarOpen] = useState(false);

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: "About", path: "/about" },
        { name: "Contact", path: "/contact" },
    ];

    return (
        <header className="sticky top-0 z-50 w-full bg-accent text-white shadow-lg shadow-black/5">

            {/* Main Navbar */}
            <div className="mx-auto flex h-[85px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsSidebarOpen(true)}
                    className="flex items-center justify-center rounded-xl p-2 text-2xl transition-colors hover:bg-white/10 lg:hidden"
                    aria-label="Open menu"
                >
                    <MdMenu />
                </button>

                {/* Logo */}
                <Link
                    to="/"
                    className="flex h-full shrink-0 items-center"
                >
                    <img
                        src="/logo.png"
                        alt="Logo"
                        className="h-[75px] w-[150px] object-contain sm:w-[170px]"
                    />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden h-full items-center justify-center gap-8 lg:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className="group relative flex h-full items-center text-sm font-medium tracking-wide text-white/80 transition-colors duration-300 hover:text-white"
                        >
                            {link.name}

                            <span className="absolute bottom-6 left-0 h-[2px] w-0 rounded-full bg-primary transition-all duration-300 group-hover:w-full" />
                        </Link>
                    ))}
                </nav>

                {/* Right Actions */}
                <div className="flex h-full shrink-0 items-center gap-3 sm:gap-5">

                    {/* User Account */}
                    <div className="hidden items-center lg:flex">
                        <UserData />
                    </div>

                    {/* Cart */}
                    <Link
                        to="/cart"
                        aria-label="Shopping cart"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xl transition-all duration-300 hover:border-primary hover:bg-primary hover:text-accent"
                    >
                        <BsCart3 />
                    </Link>

                </div>
            </div>

            {/* Mobile Sidebar */}
            {isSideBarOpen && (
                <div
                    className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                >

                    {/* Sidebar */}
                    <aside
                        className="absolute left-0 top-0 flex h-full w-[300px] max-w-[85%] flex-col bg-white text-secondary shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* Sidebar Header */}
                        <div className="flex h-[85px] items-center justify-between border-b border-gray-100 bg-accent px-5">

                            <Link
                                to="/"
                                onClick={() => setIsSidebarOpen(false)}
                            >
                                <img
                                    src="/logo.png"
                                    alt="Logo"
                                    className="h-[70px] w-[145px] object-contain"
                                />
                            </Link>

                            <button
                                onClick={() => setIsSidebarOpen(false)}
                                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition-colors hover:bg-white/20"
                                aria-label="Close menu"
                            >
                                <MdClose />
                            </button>
                        </div>

                        {/* Mobile Navigation */}
                        <nav className="flex flex-col px-4 py-6">

                            <p className="mb-4 px-3 text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
                                Menu
                            </p>

                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsSidebarOpen(false)}
                                    className="flex items-center justify-between rounded-xl px-4 py-4 text-sm font-semibold transition-all duration-200 hover:bg-primary/10 hover:text-primary"
                                >
                                    {link.name}

                                    <span className="text-gray-300">→</span>
                                </Link>
                            ))}

                            <div className="my-4 border-t border-gray-100" />

                            <Link
                                to="/cart"
                                onClick={() => setIsSidebarOpen(false)}
                                className="flex items-center gap-4 rounded-xl px-4 py-4 text-sm font-semibold transition-colors hover:bg-primary/10 hover:text-primary"
                            >
                                <BsCart3 className="text-xl" />
                                Shopping Cart
                            </Link>

                        </nav>

                        {/* Mobile User Account */}
                        <div className="mt-auto border-t border-gray-100 p-5">
                            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
                                Your Account
                            </p>

                            <UserDataMobile />
                        </div>

                    </aside>
                </div>
            )}

        </header>
    );
}
