"use client";
import { cn } from "@/lib/utils";
import React, { useEffect, useRef } from "react";
import { createNoise3D } from "simplex-noise";

export const SmokeBackground = ({
    children,
    className,
    containerClassName,
    ...props
}) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        const noise3D = createNoise3D();
        let animationId;

        let w, h;
        let particles = [];

        // Configuration for "Calm but Chaotic Smoke"
        const config = {
            particleCount: 150,        // Number of lines
            baseSpeed: 0.0005,         // Slow evolution of noise field
            flowScale: 0.001,          // Scale of noise (controls curve size)
            windSpeed: 0.1,             // Horizontal drift
            blurAmount: 24,            // Heavy blur for smoke density
            lineAlpha: 0.08,           // Very low opacity for accumulation
            fadeSpeed: 0.02,           // How fast old trails fade (lower = longer trails)
            color: "255, 255, 255"     // Smoke color
        };

        const init = () => {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;

            // Critical: Heavy blur to merge lines into "smoke"
            ctx.filter = `blur(${config.blurAmount}px)`;

            // Initialize particles randomly
            particles = [];
            for (let i = 0; i < config.particleCount; i++) {
                particles.push({
                    x: Math.random() * w,
                    y: Math.random() * h,
                    vx: 0,
                    vy: 0
                });
            }

            // Initial clear
            ctx.fillStyle = "black";
            ctx.fillRect(0, 0, w, h);
        };

        const draw = (time) => {
            // Screen fill for trail fading
            // 'source-over' with low opacity black creates the fading trail effect
            ctx.globalCompositeOperation = "source-over";
            ctx.fillStyle = `rgba(0, 0, 0, ${config.fadeSpeed})`;
            ctx.fillRect(0, 0, w, h);

            // Set style for drawing smooth lines
            // 'lighter' composition can help build up brightness in overlapping areas
            ctx.globalCompositeOperation = "lighter";
            ctx.strokeStyle = `rgba(${config.color}, ${config.lineAlpha})`;
            ctx.lineWidth = 20; // Thick lines for diffusion
            ctx.lineCap = "round";
            ctx.lineJoin = "round";

            ctx.beginPath();
            particles.forEach(p => {
                const lastX = p.x;
                const lastY = p.y;

                // Flow Field Calculation
                // 3D Noise: x, y, and time
                const noiseVal = noise3D(p.x * config.flowScale, p.y * config.flowScale, time * config.baseSpeed);
                const angle = noiseVal * Math.PI * 3; // Map to rotation

                // Velocity Update
                const force = 0.2;
                p.vx += Math.cos(angle) * force;
                p.vy += Math.sin(angle) * force;

                // Wind/Drift
                p.vx += config.windSpeed * 0.1;

                // Friction for control
                const friction = 0.94;
                p.vx *= friction;
                p.vy *= friction;

                // Position Update
                p.x += p.vx;
                p.y += p.vy;

                // Draw Segment
                ctx.moveTo(lastX, lastY);
                ctx.lineTo(p.x, p.y);

                // Screen Wrapping (Seamless)
                if (p.x > w + 50) { p.x = -50; ctx.moveTo(p.x, p.y); }
                if (p.x < -50) { p.x = w + 50; ctx.moveTo(p.x, p.y); }
                if (p.y > h + 50) { p.y = -50; ctx.moveTo(p.x, p.y); }
                if (p.y < -50) { p.y = h + 50; ctx.moveTo(p.x, p.y); }
            });
            ctx.stroke();

            animationId = requestAnimationFrame(() => draw(time + 1));
        };

        init();
        draw(0);

        const handleResize = () => init();
        window.addEventListener("resize", handleResize);

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return (
        <div className={cn("h-screen w-full relative overflow-hidden bg-black", containerClassName)}>
            <canvas
                ref={canvasRef}
                className="absolute inset-0 z-0"
            />
            <div className={cn("relative z-10", className)} {...props}>
                {children}
            </div>
        </div>
    );
};
