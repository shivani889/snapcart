
"use client";

import React, { useState, useEffect } from "react";
import { Leaf, Truck, Smartphone, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

function HeroSection() {
    const slides = [
        {
            id: 1,
            icon: Leaf,
            tag: "100% FRESH & ORGANIC",
            title: "Freshness You Can",
            highlight: "Taste Every Day.",
            subtitle: "Discover farm-fresh fruits, vegetables and organic groceries delivered straight to your doorstep.",
            btnText: "Shop Fresh Products",
            bg: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600&q=85",
            color: "text-green-400",
        },
        {
            id: 2,
            icon: Truck,
            tag: "QUICK & SAFE DELIVERY",
            title: "Your Groceries,",
            highlight: "At Your Doorstep.",
            subtitle: "No more waiting in queues. Get your daily essentials delivered quickly and safely.",
            btnText: "Explore Products",
            bg: "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1600&q=85",
            color: "text-yellow-400",
        },
        {
            id: 3,
            icon: Smartphone,
            tag: "SMART & EASY SHOPPING",
            title: "Shopping Made",
            highlight: "Simple & Easy.",
            subtitle: "Experience a smarter way to shop for everyday essentials from the comfort of your home.",
            btnText: "Start Shopping",
            bg: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600&q=85&sat=-50",
            color: "text-blue-400",
        },
    ];

    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);

        return () => clearInterval(timer);
    }, [slides.length]);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    const slide = slides[currentSlide];
    const Icon = slide.icon;

    return (
        <section className="relative w-[96%] mx-auto mt-28 h-[580px] sm:h-[620px] rounded-[30px] overflow-hidden shadow-2xl group">

            {/* Background Image */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={slide.id}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0"
                >
                    <Image
                        src={slide.bg}
                        alt={slide.title}
                        fill
                        priority={currentSlide === 0}
                        sizes="96vw"
                        className="object-cover"
                    />
                </motion.div>
            </AnimatePresence>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/10" />

            <div className="relative z-10 flex items-center h-full px-6 sm:px-12 lg:px-20">

                <AnimatePresence mode="wait">
                    <motion.div
                        key={slide.id}
                        initial={{ opacity: 0, x: -35 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -25 }}
                        transition={{ duration: 0.6 }}
                        className="max-w-2xl text-white"
                    >

                        {/* Tag */}
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 border border-white/25 backdrop-blur-md mb-4">
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                            <span className="text-xs tracking-wider font-semibold">
                                {slide.tag}
                            </span>
                        </div>

                        {/* Icon */}
                        <div className="mb-2">
                            <Icon className={`w-10 h-10 sm:w-12 sm:h-12 ${slide.color}`} />
                        </div>

                        {/* Heading */}
                        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight">
                            {slide.title}
                            <span className="block text-green-400 mt-1">
                                {slide.highlight}
                            </span>
                        </h1>

                        {/* Subtitle */}
                        <p className="text-sm sm:text-base lg:text-lg text-gray-200 mt-4 mb-5 max-w-lg leading-relaxed">
                            {slide.subtitle}
                        </p>

                        {/* Buttons */}
                        <div className="flex flex-wrap items-center gap-3">
                            <button className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm sm:text-base font-bold px-6 py-3 rounded-full transition-all duration-300 hover:scale-105 shadow-lg shadow-green-500/30">
                                {slide.btnText}
                                <ArrowRight size={18} />
                            </button>

                            
                        </div>

                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Bottom Slider Indicators */}
            <div className="absolute bottom-7 left-0 right-0 z-20 flex justify-center items-center gap-3">
                {slides.map((item, index) => (
                    <button
                        key={item.id}
                        onClick={() => setCurrentSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                        className={`h-2 rounded-full transition-all duration-500 ${currentSlide === index
                                ? "w-12 bg-green-400"
                                : "w-3 bg-white/60 hover:bg-white"
                            }`}
                    />
                ))}
            </div>

            {/* Slide Counter */}
            <div className="absolute bottom-6 right-7 z-20 text-white/90 text-sm font-semibold">
                0{currentSlide + 1} / 0{slides.length}
            </div>

        </section>
    );
}

export default HeroSection;
