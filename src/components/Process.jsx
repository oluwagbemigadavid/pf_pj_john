"use client";

import { motion } from "framer-motion";
import { Lightbulb, List, Rocket } from "lucide-react";
import Button from "./Button";

const steps = [
    {
        number: "1",
        title: "Define Your Vision",
        description: "Find the perfect plan tailored to your needs, offering the right balance of features, flexibility, and value to help you achieve your goals effortlessly.",
        icon: Lightbulb,
    },
    {
        number: "2",
        title: "Submit Your Request",
        description: "Easily submit your design requirements through our private design portal, ensuring a seamless process where your vision is understood, refined, and brought to life with precision and creativity.",
        icon: List,
    },
    {
        number: "3",
        title: "Project Delivered",
        description: "As a dedicated freelancer, I ensure your project is completed with precision and delivered within 2-3 days. With a keen eye for detail and a passion for quality, I bring your vision to life—on time and beyond expectations.",
        icon: Rocket,
    },
];

const Process = () => {
    return (
        <section className="py-24 px-6 max-w-7xl mx-auto overflow-x-hidden">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
                {/* Left Column: Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative hidden lg:block h-full min-h-[800px] w-full rounded-2xl overflow-hidden"
                >
                    <img
                        src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=1200"
                        alt="Design Process"
                        className="absolute inset-0 w-full h-full object-cover grayscale"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </motion.div>

                {/* Right Column: Content */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col h-full"
                >
                    {/* Header */}
                    <div className="mb-12">
                        <span className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm text-gray-300 mb-6 font-medium">
                            ● Design process
                        </span>
                        <h2 className="text-5xl md:text-7xl tracking-tighter mb-6">Process</h2>
                        <p className="text-xl text-gray-400 max-w-lg mb-8 leading-relaxed">
                            crafting bold visuals that inspire and elevate brands with thought process.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Button href="/contact" variant="secondary">
                                Book a Free Call
                            </Button>
                            <Button href="#work" variant="secondary">
                                See Projects
                            </Button>
                        </div>
                    </div>

                    {/* Steps Cards */}
                    <div className="flex flex-col gap-4 mt-auto">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={`p-8 rounded-2xl border border-white/10 transition-colors group relative overflow-hidden ${index === 0 ? 'bg-[#0A0A0A]' : 'bg-[#050505]'}`}
                            >
                                {/* Active State Logic could go here, for now static styling matching image */}
                                <div className="flex justify-between items-start mb-6">
                                    <step.icon className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
                                    <span className="text-sm font-mono text-gray-600 font-bold">{step.number}</span>
                                </div>

                                <h3 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors">{step.title}</h3>
                                <p className="text-gray-500 hover:text-gray-400 text-sm leading-relaxed transition-colors">
                                    {step.description}
                                </p>

                                {/* Blue accent border on hover/active */}
                                <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-500/50 rounded-2xl transition-all duration-500 pointer-events-none" />
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Process;
