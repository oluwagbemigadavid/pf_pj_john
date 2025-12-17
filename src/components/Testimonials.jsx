"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Button from "./Button";

const reviews = [
    {
        name: "Richards Johnson",
        role: "Creative Director & Lead Designer",
        content: "Working with Meily was a seamless experience. Her ability to merge creativity with functionality resulted in designs that not only looked stunning but also drove meaningful engagement. Highly recommended!",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
        rating: 5,
    },
    {
        name: "June Lee",
        role: "CEO of GreenRoots",
        content: "Meily's strategic approach to design brought our brand vision to life. The packaging and brand elements she developed elevated our aesthetic and aligned perfectly with our sustainability values.",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
        rating: 5,
    },
    {
        name: "Michael Roberts",
        role: "Founder, TechFlow",
        content: "The rebranding was a game-changer. The new visual identity is modern, clean, and perfectly captures who we are as a company.",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
        rating: 5,
    },
];

const stats = [
    { value: "180+", label: "design projects completed." },
    { value: "96%", label: "Client satisfaction rate." },
    { value: "15+", label: "Years of experience" },
];

const Testimonials = () => {
    return (
        <section className="py-24 px-6 max-w-7xl mx-auto overflow-x-hidden">
            <div className="grid lg:grid-cols-2 gap-16 items-start mb-24">
                {/* Left Column: Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative h-[500px] w-full rounded-2xl overflow-hidden bg-gray-900 hidden lg:block"
                >
                    <img
                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200"
                        alt="Client Reviews"
                        className="w-full h-full object-cover grayscale"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/50 to-transparent" />
                </motion.div>

                {/* Right Column: Content */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col justify-center h-full"
                >
                    <div className="mb-4">
                        <span className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm text-gray-300 mb-6 font-medium">
                            ● Reviews
                        </span>
                        <h2 className="text-6xl md:text-8xl tracking-tighter mb-8 leading-[1.1]">
                            Client<br />Reviews
                        </h2>
                        <p className="text-xl text-gray-400 max-w-md mb-10 leading-relaxed">
                            Real feedback from clients who trusted my design expertise to elevate their brands successfully.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-4">
                        <Button href="/contact" variant="secondary">
                            Book a Free Call
                        </Button>
                        <Button href="#services" variant="secondary">
                            See Services
                        </Button>
                    </div>
                </motion.div>
            </div>

            {/* Testimonials Carousel */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-24"
            >
                <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide -mx-6 px-6 md:mx-0 md:px-0">
                    {reviews.map((review, index) => (
                        <div
                            key={index}
                            className="flex-none w-[85vw] md:w-[600px] p-8 md:p-12 rounded-2xl bg-[#0A0A0A] border border-white/5 relative group"
                        >
                            {/* Gradient Glow */}
                            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-r-2xl pointer-events-none" />

                            <div className="flex items-center gap-4 mb-8 relative z-10">
                                <img
                                    src={review.avatar}
                                    alt={review.name}
                                    className="w-16 h-16 rounded-full object-cover grayscale"
                                />
                                <div>
                                    <h4 className="text-2xl font-bold mb-1">{review.name}</h4>
                                    <p className="text-gray-500 text-sm font-medium tracking-wide">{review.role}</p>
                                </div>
                            </div>

                            <p className="text-gray-400 text-lg leading-relaxed mb-8 italic relative z-10">
                                "{review.content}"
                            </p>

                            <div className="flex gap-1">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* Stats Bar */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 bg-[#0A0A0A] rounded-3xl border border-white/5 p-8 md:p-12"
            >
                {stats.map((stat, index) => (
                    <div key={index} className="flex flex-col items-center text-center py-6 md:py-0">
                        <span className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</span>
                        <span className="text-gray-500">{stat.label}</span>
                    </div>
                ))}
            </motion.div>
        </section>
    );
};

export default Testimonials;
