import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Users, Globe, Award } from 'lucide-react';
import { SectionEyebrow } from '../components/shared/SectionEyebrow';
export function About() {
  return (
    <div className="min-h-screen bg-cream pt-32 pb-24">
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-24">
        <SectionEyebrow text="Our Story" />
        <motion.h1
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="text-5xl md:text-7xl font-serif text-charcoal mb-8 leading-tight">
          
          Rooted in Tradition.
          <br />
          <span className="italic text-primary">Growing for Tomorrow.</span>
        </motion.h1>
        <motion.p
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.2
          }}
          className="text-lg md:text-xl text-charcoal/70 font-sans leading-relaxed">
          
          Srisai Millets began with a simple mission: to bring back the
          forgotten superfoods of India to modern dining tables. We work
          directly with farmers to cultivate organic millets, ensuring fair
          trade and sustainable practices.
        </motion.p>
      </section>

      {/* Vision & Mission */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{
              opacity: 0,
              x: -30
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            className="bg-white p-10 rounded-3xl border border-borderCream shadow-soft">
            
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
              <Globe className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-serif text-charcoal mb-4">
              Our Vision
            </h3>
            <p className="text-charcoal/70 font-sans leading-relaxed">
              To create a healthier world where traditional, nutritious food is
              accessible to everyone, while preserving the earth's natural
              resources through sustainable farming.
            </p>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              x: 30
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            className="bg-white p-10 rounded-3xl border border-borderCream shadow-soft">
            
            <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary mb-6">
              <Award className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-serif text-charcoal mb-4">
              Our Mission
            </h3>
            <p className="text-charcoal/70 font-sans leading-relaxed">
              To empower local farmers, promote organic cultivation of millets,
              and deliver pure, unadulterated products that nourish the body and
              soul.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary text-white py-20 mb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
            {
              label: 'Partner Farmers',
              value: '200+'
            },
            {
              label: 'Kg Harvested',
              value: '50k+'
            },
            {
              label: 'Happy Families',
              value: '10k+'
            },
            {
              label: 'Organic Certified',
              value: '100%'
            }].
            map((stat, i) =>
            <motion.div
              key={stat.label}
              initial={{
                opacity: 0,
                y: 20
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: i * 0.1
              }}>
              
                <div className="text-4xl md:text-5xl font-serif font-semibold text-secondary mb-2">
                  {stat.value}
                </div>
                <div className="font-accent text-sm tracking-wider uppercase opacity-80">
                  {stat.label}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Farmer Collab Image */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="relative rounded-[2.5rem] overflow-hidden aspect-[21/9] min-h-[400px]">
          <img
            src="https://images.unsplash.com/photo-1595856724083-d532462e2124?auto=format&fit=crop&q=80&w=1600"
            alt="Farmers in field"
            className="w-full h-full object-cover" />
          
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-8 text-center">
            <h2 className="text-3xl md:text-5xl font-serif text-white max-w-3xl leading-tight">
              "We don't just grow food. We nurture the soil that feeds
              generations."
            </h2>
          </div>
        </div>
      </section>
    </div>);

}