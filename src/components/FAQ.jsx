"use client";

import { motion } from "framer-motion";
import Button from "./Button";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
    {
        question: "What services do you provide?",
        answer: "I specialize in brand identity and package design, with experience in web design, UI/UX, and to create brand experiences.",
    },
    {
        question: "How do I start working with you?",
        answer: "Simply book a free call using the button below or start a project through our contact form. We'll discuss your needs and outline a roadmap.",
    },
    {
        question: "What design tools do you use?",
        answer: "I primarily use Figma for interface design, Adobe Illustrator for vector work/branding, and Photoshop for image manipulation.",
    },
    {
        question: "How long does a project take?",
        answer: "Timeline depends on scope. A typical brand identity takes 3-5 weeks, while a full website design can take 6-10 weeks.",
    },
    {
        question: "Do you provide revisions?",
        answer: "Yes, our standard packages include 2-3 rounds of revisions to ensure the final design perfectly aligns with your vision.",
    },
    {
        question: "What industries do you work with?",
        answer: "We work with clients across various sectors including diverse tech startups, lifestyle brands, e-commerce, and creative agencies.",
    },
    {
        question: "Do you offer development services?",
        answer: "Yes, we offer Webflow and Next.js development services to bring your designs to life with pixel-perfect precision.",
    },
    {
        question: "What is your pricing structure?",
        answer: "We offer both project-based fixed pricing and a monthly retainer model for ongoing design support.",
    },
    {
        question: "Can you redesign my existing website?",
        answer: "Absolutely. We can audit your current site and rebuild it with improved UX/UI and modern design principles.",
    },
];

const FAQ = () => {
    return (
        <section className="py-24 px-6 max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-start">

                {/* Left Column: Heading & Image */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="sticky top-24"
                >
                    <span className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm text-gray-300 mb-6 font-medium">
                        ● FAQ's
                    </span>
                    <h2 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8">Answers</h2>
                    <p className="text-xl text-gray-400 max-w-sm mb-12 leading-relaxed">
                        Find answers to common questions about my design process, services etc...
                    </p>

                    {/* Image Card */}
                    <div className="relative aspect-square w-full max-w-md rounded-2xl overflow-hidden bg-gray-900 mb-10">
                        <img
                            src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1200"
                            alt="Minimalist Design"
                            className="w-full h-full object-cover grayscale"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-10">
                        {["Product Design", "Brand Identity Design", "Branding"].map((tag, i) => (
                            <span key={i} className="px-4 py-2 rounded-lg bg-[#111] border border-white/5 text-sm text-gray-400 font-medium">
                                {tag}
                            </span>
                        ))}
                    </div>

                    <Button href="/contact" variant="secondary">
                        Book a Free Call
                    </Button>
                </motion.div>

                {/* Right Column: Accordion (Shadcn Style) */}
                <div className="w-full">
                    <Accordion type="single" collapsible className="w-full">
                        {faqs.map((faq, index) => (
                            <AccordionItem key={index} value={`item-${index}`}>
                                <AccordionTrigger className="text-lg text-gray-300 hover:text-white transition-colors text-left">
                                    {faq.question}
                                </AccordionTrigger>
                                <AccordionContent className="text-base text-gray-400 leading-relaxed">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
