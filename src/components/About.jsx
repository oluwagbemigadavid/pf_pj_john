"use client";

import { motion } from "framer-motion";
import { ArrowDownCircle, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const skills = [
    "Product Design",
    "Brand Identity Design",
    "UX Design",
    "Branding",
    "Packaging Design",
    "Figma",
    "Photoshop",
];

const experience = [
    { role: "Freelance", company: "GreenLeaf Co", period: "Currently" },
    { role: "Brand Designer", company: "UrbanFit Studio", period: "2023-24" },
    { role: "Package Designer", company: "GreenK Studio", period: "2020-22" },
];

const About = () => {
    return (
        <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16 items-start">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-5xl md:text-7xl  tracking-tighter mb-8">Meet John</h2>
                    <p className="text-lg text-gray-400 mb-12 leading-relaxed max-w-lg">
                        I'm John, a passionate Brand Identity & Package Designer based in Tokyo. I specialize in crafting bold visual identities and packaging that captivate and inspire, blending creativity with strategy to elevate brands.
                    </p>

                    {/* Skills Tags */}
                    <div className="flex flex-wrap gap-3 mb-12">
                        {skills.map((skill, index) => (
                            <span
                                key={index}
                                className="px-4 py-2 rounded-lg bg-[#111] border border-white/5 text-sm text-gray-300 font-medium"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>

                    <div className="border-t border-white/10 my-10 w-full" />

                    {/* Experience Grid */}
                    <div className="space-y-6">
                        {experience.map((item, index) => (
                            <div key={index} className="grid grid-cols-3 pb-4 gap-2items-center text-sm md:text-base">
                                <span className="text-gray-400">{item.role}</span>
                                <span className="text-gray-200">{item.company}</span>
                                <span className="text-gray-500 text-right">{item.period}</span>
                            </div>
                        ))}
                    </div>

                    {/* Recent Works Link */}
                    <div className="mt-8">
                        <Link href="#work" className="inline-flex items-center gap-3 text-xl text-gray-300 hover:text-white transition-colors group">
                            Recent Works
                            <ArrowDownCircle className="w-8 h-8 text-gray-400 group-hover:text-white transition-colors" strokeWidth={1.5} />
                        </Link>
                    </div>
                </motion.div>

                {/* Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative aspect-square md:aspect-[4/3] overflow-hidden rounded-sm bg-gray-900"
                >
                    <img
                        src="https://images.unsplash.com/photo-1629425733761-caae3b5f2e50?q=80&w=2700&auto=format&fit=crop"
                        alt="Meily Portrait"
                        className="w-full h-full object-cover object-[50%_10%] grayscale hover:grayscale-0 transition-all duration-700"
                    />
                </motion.div>
            </div>

            {/* Project Carousel */}
            {/* Project Carousel */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-24 relative group/carousel"
            >
                {/* Navigation Arrows - Using simple CSS-based scroll handling for now, or just Visual Indicators as per request */}
                <div className="absolute top-1/2 -translate-y-1/2 right-4 z-10 hidden md:flex gap-2">
                    <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white cursor-pointer hover:bg-white/20 transition-colors">
                        <ArrowUpRight className="rotate-45" size={24} />
                    </div>
                </div>

                <div className="flex gap-4 overflow-x-auto pb-8 scrollbar-hide -mx-6 px-6 md:mx-0 md:px-0">
                    {[
                        "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?q=80&w=1200",
                        "https://images.unsplash.com/photo-1562931715-536816af4a8a?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200",
                        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1200",
                        "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=1200",
                    ].map((src, i) => (
                        <div key={i} className="group relative flex-none w-[300px] aspect-square md:w-[350px] overflow-hidden rounded-xl bg-gray-900">
                            <img
                                src={src}
                                alt="Project thumbnail"
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-in-out"
                            />

                            {/* Glass button overlay - Always Visible */}
                            <div className="absolute bottom-4 left-4 right-4">
                                <Link
                                    href="#"
                                    className="flex w-full items-center justify-between px-6 py-3 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-white font-medium hover:bg-white/30 transition-colors"
                                >
                                    <span>View Casestudy</span>
                                    <ArrowUpRight size={18} />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default About;
