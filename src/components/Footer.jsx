"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Button from "./Button";
import { Twitter, Dribbble, Globe } from "lucide-react"; // Using Globe for Website icon as generic

const Footer = () => {
    return (
        <footer className="py-24 px-6 relative bg-transparent min-h-[50vh] flex flex-col justify-end">
            {/* Background Gradient Effect - Subtle for now as per instructions to ignore the specific wavy one */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/5 pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center w-full">
                {/* Available for Work Pill */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-12 backdrop-blur-sm"
                >
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-sm font-medium text-gray-300">Available For Work</span>
                </motion.div>

                {/* Main Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-xl md:text-2xl lg:text-3xl font-bold tracking-tighter mb-12 max-w-4xl leading-[1.1]"
                >
                    Curious about what we can create together? Let's bring something extraordinary to life!
                </motion.h2>

                {/* CTA Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="mb-20"
                >
                    <Button href="/contact" variant="secondary" className="!px-8 !py-4 !text-base">
                        Book a Free Call
                    </Button>
                </motion.div>

                {/* Social Links Row */}
                <div className="flex items-center gap-8 mb-24">
                    {[
                        { name: "Behance", href: "#", label: "Bē" },
                        { name: "X", href: "#", icon: Twitter },
                        { name: "Dribbble", href: "#", icon: Dribbble },
                    ].map((social, index) => (
                        <Link
                            key={index}
                            href={social.href}
                            className="text-gray-400 hover:text-white transition-colors text-xl font-medium"
                        >
                            {social.icon ? <social.icon size={24} /> : social.label}
                        </Link>
                    ))}
                </div>

                {/* Bottom Footer Info */}
                <div className="w-full flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500 pt-8 border-t border-white/5">
                    <a href="mailto:hello@framebase.design" className="hover:text-white transition-colors">
                        kingdavidoluwagbemiga@gmail.com
                    </a>

                    <span className="flex items-center gap-1">

                    </span>

                    <span>
                        All rights reserved, ©{new Date().getFullYear()}
                    </span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
