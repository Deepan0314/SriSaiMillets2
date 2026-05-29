import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Heart, Shield, Zap } from 'lucide-react';
import { SectionEyebrow } from '../shared/SectionEyebrow';
const benefits = [
{
  icon: Zap,
  title: 'Rich in Fiber',
  description:
  'Promotes healthy digestion and keeps you feeling full longer.'
},
{
  icon: Shield,
  title: 'Gluten Free',
  description: 'Naturally free from gluten, perfect for sensitive stomachs.'
},
{
  icon: Heart,
  title: 'Low Glycemic',
  description: 'Helps manage blood sugar levels for sustained energy.'
},
{
  icon: Leaf,
  title: 'Plant Protein',
  description: 'Excellent source of natural, easily digestible protein.'
}];

export function HealthBenefits() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-lightCream rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{
              opacity: 0,
              x: -50
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true,
              margin: '-100px'
            }}
            transition={{
              duration: 0.8
            }}>
            
            <div className="flex justify-start mb-6">
              <SectionEyebrow text="Why Millets?" className="!mb-0" />
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-charcoal leading-[1.1] mb-6">
              Tiny Grains.
              <br />
              <span className="italic text-primary">Mighty Benefits.</span>
            </h2>
            <p className="text-lg text-charcoal/70 font-sans mb-8 leading-relaxed">
              Millets are ancient superfoods that have nourished generations.
              They require less water to grow, making them good for the planet,
              and are packed with essential nutrients, making them great for
              you.
            </p>
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=800"
                alt="Hands holding millets"
                className="w-full h-full object-cover" />
              
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>
          </motion.div>

          {/* Right Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial={{
                    opacity: 0,
                    y: 30
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0
                  }}
                  viewport={{
                    once: true,
                    margin: '-50px'
                  }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15
                  }}
                  className="bg-cream p-8 rounded-3xl border border-borderCream hover:border-primary/30 transition-colors group">
                  
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300 text-primary">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-charcoal mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-charcoal/70 font-sans text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </motion.div>);

            })}
          </div>
        </div>
      </div>
    </section>);

}