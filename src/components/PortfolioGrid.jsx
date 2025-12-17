"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Button from "./Button";

// Layout configuration for perfect 3-column alignment
const itemsCol1 = [
    { src: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=1200", height: "h-[300px]" },
    { src: "https://images.unsplash.com/photo-1562931715-536816af4a8a?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", height: "h-[300px]" },
    { src: "https://images.unsplash.com/photo-1485637701894-09ad422f6de6?q=80&w=1200", height: "h-[300px]" },
];

const itemsCol2 = [
    { src: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200", height: "h-[360px]" },
    { src: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=1200", height: "h-[360px]" }, // shorter middle to balance
    { src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200", height: "h-[360px]" },
];

const itemsCol3 = [
    { src: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1200", height: "h-[300px]" },
    { src: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=1200", height: "h-[300px]" },
    { src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200", height: "h-[300px]" },
];

export default function PortfolioGrid() {
    return (
        <section id="work" className="py-24 px-6 max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-12">
                <h2 className="text-4xl md:text-6xl  tracking-tighter">Selected Work</h2>
                <span className="text-gray-400 font-mono hidden md:block">2023 – 2025</span>
            </div>

            {/* Grid - 3 Columns with explicit balanced heights */}
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr_1fr] items-center gap-4">
                {/* Column 1 */}
                <div className="flex flex-col gap-4">
                    {itemsCol1.map((item, i) => (
                        <Card key={i} src={item.src} height={item.height} delay={i * 0.1} />
                    ))}
                </div>

                {/* Column 2 */}
                <div className="flex flex-col gap-4">
                    {itemsCol2.map((item, i) => (
                        <Card key={i} src={item.src} height={item.height} delay={0.1 + i * 0.1} />
                    ))}
                </div>

                {/* Column 3 */}
                <div className="flex flex-col gap-4">
                    {itemsCol3.map((item, i) => (
                        <Card key={i} src={item.src} height={item.height} delay={0.2 + i * 0.1} />
                    ))}
                </div>
            </div>

            <div className="flex justify-center mt-16">
                <Button href="/work" variant="secondary">
                    View All Projects
                </Button>
            </div>
        </section>
    );
}

function Card({ src, height, delay = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className={`group relative overflow-hidden rounded-xl w-full ${height}`}
        >
            <img
                src={src}
                alt="Portfolio item"
                className="object-cover w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-in-out"
            />

            {/* Glass button (Restored User's Style) */}
            <div className="absolute bottom-4 left-4 right-4">
                <Link
                    href="/work/casestudy"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md
                     bg-white/10 backdrop-blur-sm border border-white/20
                     text-white text-sm font-medium
                     hover:bg-white/20 hover:-translate-y-px transition-all"
                >
                    View Casestudy
                    <ArrowUpRight size={16} />
                </Link>
            </div>
        </motion.div>
    );
}