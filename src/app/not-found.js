"use client";

import Link from "next/link";
import { WavyBackground } from "@/components/ui/wavy-background";
import Button from "@/components/Button";

export default function NotFound() {
    return (
        <div className="relative min-h-screen w-full bg-black overflow-hidden font-sans">
            <WavyBackground
                className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center px-4 h-full"
                containerClassName="h-screen"
                colors={["#ffffff", "#f0f0f0", "#e0e0e0"]}
                waveWidth={50}
                backgroundFill="black"
                blur={10}
                speed="fast"
                waveOpacity={0.5}
            >
                {/* Large 404 Watermark */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
                    <h1 className="text-[20vh] md:text-[40vh] font-bold text-white/[0.03] tracking-tighter">
                        404
                    </h1>
                </div>

                {/* Content */}
                <div className="relative z-10 space-y-8">
                    <div className="space-y-4">
                        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tighter">
                            Whoa!
                        </h2>
                        <h3 className="text-2xl md:text-4xl text-white/90 font-medium tracking-tight">
                            That didn't work out.
                        </h3>
                        <p className="text-gray-400 max-w-md mx-auto text-base md:text-lg text-white/80">
                            The page you are looking for either doesn't exist or currently not available
                        </p>
                    </div>

                    <div>
                        <Button href="/" variant="secondary" className="!px-8 !py-3">
                            Go Back Home
                        </Button>
                    </div>
                </div>

                {/* Bottom Footer - Absolute */}
                <div className="absolute bottom-10 left-0 w-full px-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4 max-w-7xl mx-auto right-0">
                    <a href="mailto:kingdavidoluwagbemiga@gmail.com" className="hover:text-white transition-colors">
                        kingdavidoluwagbemiga@gmail.com
                    </a>

                    <span className="flex items-center gap-1"></span>

                    <span>
                        All rights reserved, ©{new Date().getFullYear()}
                    </span>
                </div>
            </WavyBackground>
        </div>
    );
}
