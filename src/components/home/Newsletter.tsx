import React from 'react';
import { motion } from 'framer-motion';
import { MagneticButton } from '../shared/MagneticButton';
export function Newsletter() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{
            opacity: 0,
            y: 30
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.8
          }}>
          
          <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">
            Join the Srisai Family
          </h2>
          <p className="text-lg text-charcoal/70 font-sans mb-10 max-w-2xl mx-auto">
            Subscribe to our newsletter for traditional recipes, health tips,
            and exclusive offers on our organic millet range.
          </p>

          <form
            className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto"
            onSubmit={(e) => e.preventDefault()}>
            
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full sm:w-auto flex-1 px-6 py-4 rounded-full bg-white border border-borderCream focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-sans text-charcoal placeholder:text-charcoal/40"
              required />
            
            <MagneticButton
              type="submit"
              className="w-full sm:w-auto whitespace-nowrap">
              
              Subscribe Now
            </MagneticButton>
          </form>

          <p className="mt-6 text-sm text-charcoal/50 font-sans">
            We respect your privacy. No spam, just wholesome goodness.
          </p>
        </motion.div>
      </div>
    </section>);

}