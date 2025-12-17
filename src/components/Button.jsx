"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const Button = ({
    children,
    href,
    className = "",
    ...props
}) => {
    // Primary Variant (Animated Border - User Snippet)
    // Adapted to work as both button and Link, and adapted colors to theme
    const content = (
        <span className="relative inline-flex h-12 overflow-hidden group rounded-lg p-[1px]">
            <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] [animation-play-state:paused] group-hover:[animation-play-state:running] bg-[conic-gradient(from_90deg_at_50%_50%,#ffffff_0%,#fff_10%,#000000_100%)]" />
            <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-lg bg-black px-6 py-1 text-sm font-medium text-white backdrop-blur-3xl hover:bg-black/90 transition-colors">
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