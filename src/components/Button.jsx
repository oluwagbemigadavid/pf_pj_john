"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const Button = ({
    children,
    href,
    variant = "primary",
    className = "",
    ...props
}) => {
    // Secondary Variant (Simple, Transparent)
    if (variant === "secondary") {
        const baseStyles = "inline-flex items-center justify-center px-7 py-2.5 rounded-full font-normal transition-all duration-300 text-sm bg-transparent text-white border border-white/40 hover:border-white/60 hover:bg-white/5";

        if (href) {
            return (
                <Link href={href} className={`${baseStyles} ${className}`} {...props}>
                    {children}
                </Link>
            );
        }

        return (
            <motion.button
                whileTap={{ scale: 0.98 }}
                className={`${baseStyles} ${className}`}
                {...props}
            >
                {children}
            </motion.button>
        );
    }

    // Primary Variant (Animated Border - User Snippet)
    // Adapted to work as both button and Link, and adapted colors to theme
    const content = (
        <span className="relative inline-flex h-12 overflow-hidden rounded-full p-[1px]">
            <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
            <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-black px-6 py-1 text-sm font-medium text-white backdrop-blur-3xl hover:bg-black/90 transition-colors">
                {children}
            </span>
        </span>
    );

    if (href) {
        return (
            <Link href={href} className={`inline-block ${className}`} {...props}>
                {content}
            </Link>
        );
    }

    return (
        <motion.button
            whileTap={{ scale: 0.98 }}
            className={`inline-block p-0 bg-transparent border-0 ${className}`}
            {...props}
        >
            {content}
        </motion.button>
    );
};

export default Button;