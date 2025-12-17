"use client";

import { useState } from "react";
import { MoveRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./Button";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const menuVariants = {
        closed: {
            opacity: 0,
            y: "-100%",
            transition: {
                duration: 0.5,
                ease: "easeInOut",
            },
        },
        open: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: "easeInOut",
            },
        },
    };

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="text-2xl font-bold tracking-tighter">
                    John
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex gap-8 items-center">
                    <Link href="#services" className="text-sm font-medium hover:text-gray-300 transition-colors">
                        Services
                    </Link>
                    <Link href="#work" className="text-sm font-medium hover:text-gray-300 transition-colors">
                        Work
                    </Link>
                    <Link href="#about" className="text-sm font-medium hover:text-gray-300 transition-colors">
                        About
                    </Link>
                </div>

                {/* Desktop CTA */}
                <div className="hidden md:flex">
                    <Button href="#contact" variant="primary" className="!px-5 !py-2 text-sm">
                        Let's Talk
                    </Button>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden flex items-center">
                    <button onClick={toggleMenu} className="text-white focus:outline-none">
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={menuVariants}
                        className="fixed inset-0 bg-black z-40 flex flex-col items-center justify-center space-y-8 md:hidden"
                    >
                        {/* Close Button Positioned absolutely if needed, but the nav header is fixed so button stays visible? 
                 Actually, since the nav is fixed and z-50, and this overlay is fixed inset-0 z-40, the nav header (including the close button) sits ON TOP of this overlay.
                 So we don't need another close button inside.
             */}

                        <Link onClick={toggleMenu} href="#services" className="text-3xl font-bold tracking-tight hover:text-gray-300">
                            Services
                        </Link>
                        <Link onClick={toggleMenu} href="#work" className="text-3xl font-bold tracking-tight hover:text-gray-300">
                            Work
                        </Link>
                        <Link onClick={toggleMenu} href="#about" className="text-3xl font-bold tracking-tight hover:text-gray-300">
                            About
                        </Link>
                        <Link
                            onClick={toggleMenu}
                            href="#contact"
                            className="mt-8 flex items-center gap-2 bg-white text-black px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-200 transition-colors"
                        >
                            Let's Talk <MoveRight size={20} />
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
