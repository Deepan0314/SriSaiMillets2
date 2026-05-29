import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { categories } from '../../data/products';
import { SectionEyebrow } from '../shared/SectionEyebrow';
export function CategoriesCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  return (
    <section className="py-24 bg-lightCream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <SectionEyebrow text="Shop by Category" />
        <h2 className="text-4xl md:text-5xl font-serif text-center text-charcoal mb-4">
          Wholesome Goodness
        </h2>
      </div>

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-8 pt-4">
          
          {categories.map((category, index) =>
          <motion.div
            key={category.name}
            initial={{
              opacity: 0,
              x: 50
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true,
              margin: '-50px'
            }}
            transition={{
              duration: 0.6,
              delay: index * 0.1
            }}
            className="relative min-w-[280px] sm:min-w-[320px] aspect-[3/4] rounded-2xl overflow-hidden group snap-center cursor-pointer flex-shrink-0">
            
              <img
              src={category.image}
              alt={category.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl font-serif text-white mb-2">
                  {category.name}
                </h3>
                <div className="flex items-center gap-2 text-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  <span className="font-accent text-sm font-semibold uppercase tracking-wider">
                    Explore
                  </span>
                  <motion.span
                  animate={{
                    x: [0, 5, 0]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity
                  }}>
                  
                    →
                  </motion.span>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Fade edges for desktop */}
        <div className="hidden md:block absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-lightCream to-transparent pointer-events-none" />
        <div className="hidden md:block absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-lightCream to-transparent pointer-events-none" />
      </div>
    </section>);

}