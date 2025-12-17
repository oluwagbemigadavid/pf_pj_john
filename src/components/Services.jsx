"use client";

import { motion } from "framer-motion";
import { Boxes, Edit3, Package, Layers, Play, PenTool, Layout, Share2, Monitor, Aperture, Copy, Zap, Rocket, Star } from "lucide-react";
import Button from "./Button";

const services = [
    {
        title: "Brand Identity",
        description: "Crafting unique, memorable brand identities that resonate with your audience — from logos to visual systems — ensuring every touchpoint reflects your brand's essence.",
        icon: Edit3,
    },
    {
        title: "Brand Design",
        description: "Designing sleek, impactful packaging that not only looks stunning but also connects with your ideal customers — turning first impressions into lasting brand loyalty.",
        icon: Boxes,
    },
    {
        title: "Package Design",
        description: "Bringing your brand to life through high-fidelity product mockups, giving you a clear, realistic preview of how your packaging and visuals will stand out in the real world.",
        icon: Package,
    },
    {
        title: "Mockup Design",
        description: "Tailored design mockups that align perfectly with your brand's aesthetic — because every detail matters when showcasing your product's true potential.",
        icon: Layers,
    },
];

const marqueeTags1 = [
    { icon: Monitor, label: "Slide Decks" },
    { icon: Edit3, label: "Copywriting" },
    { icon: Layers, label: "Brand Graphics" },
    { icon: Share2, label: "Brand Migration" },
    { icon: Package, label: "Package Design" },
    { icon: Star, label: "Branding" },
    // Duplicate for seamless loop
    { icon: Monitor, label: "Slide Decks" },
    { icon: Edit3, label: "Copywriting" },
    { icon: Layers, label: "Brand Graphics" },
    { icon: Share2, label: "Brand Migration" },
    { icon: Package, label: "Package Design" },
    { icon: Star, label: "Branding" },
];

const marqueeTags2 = [
    { icon: Zap, label: "Optimization" },
    { icon: Layout, label: "Brand Landing Pages" },
    { icon: Share2, label: "Social Media" },
    { icon: Aperture, label: "Icons" },
    { icon: Rocket, label: "Brand Visibility" },
    { icon: Copy, label: "Brand Integrity" },
    // Duplicate for seamless loop
    { icon: Zap, label: "Optimization" },
    { icon: Layout, label: "Brand Landing Pages" },
    { icon: Share2, label: "Social Media" },
    { icon: Aperture, label: "Icons" },
    { icon: Rocket, label: "Brand Visibility" },
    { icon: Copy, label: "Brand Integrity" },
];

const Services = () => {
    return (
        <section id="services" className="py-24 px-6 max-w-7xl mx-auto overflow-hidden">
            {/* Header Section */}
            <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
                <div>
                    <span className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm text-gray-300 mb-6 font-medium">
                        ● Design services
                    </span>
                    <h2 className="text-6xl md:text-8xl tracking-tighter mb-8">Services</h2>
                    <p className="text-xl text-gray-400 mb-8 max-w-lg leading-relaxed">
                        Helping businesses standout with brand identity packaging that captivates and converts effectively.
                    </p>

                    <div className="flex flex-wrap gap-2 mb-10">
                        {["Product Design", "Brand Identity Design", "Branding", "Packaging Design", "Mockup Design"].map((tag, i) => (
                            <span key={i} className="px-3 py-1.5 rounded-md bg-[#111] border border-white/5 text-xs text-gray-400">
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div className="flex flex-wrap gap-4">
                        <Button href="/contact" variant="secondary">
                            Book a Free Call
                        </Button>
                        <Button href="/work" variant="secondary">
                            See Projects
                        </Button>
                    </div>
                </div>

                {/* Hero Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative h-[500px] w-full rounded-2xl overflow-hidden bg-gray-900"
                >
                    <img
                        src="https://images.unsplash.com/photo-1617080090911-91409e3496ad?q=80&w=1164&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                        alt="Packaging Design"
                        className="w-full h-full object-cover grayscale"
                    />
                    {/* Soft gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent" />
                </motion.div>
            </div>

            {/* Services Grid */}
            <div className="grid md:grid-cols-2 gap-6 mb-32 group/grid">
                {services.map((service, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="p-10 rounded-2xl bg-[#0A0A0A] border border-white/5 hover:border-white/10 transition-colors group"
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <service.icon className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
                            <h3 className="text-xl font-bold text-white max-w-[200px]">{service.title}</h3>
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors">
                            {service.description}
                        </p>
                    </motion.div>
                ))}
            </div>

            {/* Infinite Marquee Section */}
            <div className="space-y-6">
                {/* Row 1: Left Animation */}
                <div className="flex overflow-hidden fade-mask-x relative">
                    <motion.div
                        className="flex gap-4 flex-nowrap"
                        animate={{ x: "-50%" }}
                        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    >
                        {[...marqueeTags1, ...marqueeTags1].map((tag, i) => (
                            <div key={i} className="flex items-center gap-3 px-6 py-3 rounded-full bg-[#0A0A0A] border border-white/5 whitespace-nowrap min-w-max">
                                <tag.icon size={16} className="text-gray-500" />
                                <span className="text-sm text-gray-400 font-medium">{tag.label}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Row 2: Right Animation */}
                <div className="flex overflow-hidden fade-mask-x relative">
                    <motion.div
                        className="flex gap-4 flex-nowrap"
                        animate={{ x: "0%" }}
                        initial={{ x: "-50%" }}
                        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    >
                        {[...marqueeTags2, ...marqueeTags2].map((tag, i) => (
                            <div key={i} className="flex items-center gap-3 px-6 py-3 rounded-full bg-[#0A0A0A] border border-white/5 whitespace-nowrap min-w-max">
                                <tag.icon size={16} className="text-gray-500" />
                                <span className="text-sm text-gray-400 font-medium">{tag.label}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Services;
