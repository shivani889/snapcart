"use client";
import React from 'react';
import { useState, useEffect } from 'react';
import { Leaf, Truck, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
function HeroSection() {
    const slides = [
        {
            id: 1,
            icon:<Leaf className="w-20 h-20 sm:w-28 sm:h-28 text-green-400 drop-shadow-lg" />,
            title: 'Fresh Organic Groceries',
            subtitle: 'Farm-fresh produce delivered to your doorstep, ensuring quality and taste in every bite.',
            btnText: 'Shop Now',
            bg:"https://images.unsplash.com/photo-1600891964599-f61ba0e24092?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
        },
        {
            id: 2,
            icon:<Truck className="w-20 h-20 sm:w-28 sm:h-28 text-yellow-400 drop-shadow-lg" />,
            title: 'Fast & Reliable Delivery',
            subtitle: 'Get your groceries delivered quickly and safely, right to your doorstep.',
            btnText: 'Track Order',
            bg:"https://images.unsplash.com/photo-1556911259-41b65c2f3dca?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"    
        },
        {
            id: 3,
            icon:<Smartphone className="w-20 h-20 sm:w-28 sm:h-28 text-blue-400 drop-shadow-lg" />,
            title: 'Convenient Shopping',
            subtitle: 'Shop from the comfort of your home with our easy-to-use app.',
            btnText: 'Download App',
            bg:"https://images.unsplash.com/photo-1556911259-41b65c2f3dca?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
        },
    ]
const [currentSlide, setCurrentSlide] = useState(0);
    useEffect(() => {
      const timer=  setInterval(() => {
            setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
        }, 4000); // Change slide every 5 seconds
        return () => clearInterval(timer); // Cleanup interval on component unmount
    }, []);
    return (
        <div className='relative w-[98%] mx-auto mt-32 h-[80vh] rounded-3xl overflow-hidden shadow-2xl'>
            <AnimatePresence mode="wait">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8}}
                     className="absolute inset-0"
                     >
                        <Image
                            src={slides[currentSlide].bg}
                            alt="Slide"
                           fill
                            priority
                        />
                </motion.div>
               
            </AnimatePresence>
        </div>
    );
}

export default HeroSection;