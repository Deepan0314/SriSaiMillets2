import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ChevronDown, Check } from 'lucide-react';
import { SectionEyebrow } from '../components/shared/SectionEyebrow';
import { MagneticButton } from '../components/shared/MagneticButton';
const faqs = [
{
  q: 'Do you ship internationally?',
  a: 'Currently, we only ship within India. We are working on expanding our delivery network soon.'
},
{
  q: 'Are your products 100% organic?',
  a: 'Yes, all our millets are sourced from certified organic farms and processed without any chemicals.'
},
{
  q: 'What is the shelf life of the products?',
  a: 'Most of our products have a shelf life of 6-9 months when stored in a cool, dry place.'
},
{
  q: 'Do you accept bulk orders?',
  a: 'Yes, we do! Please reach out to us via the contact form for wholesale pricing.'
}];

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };
  return (
    <div className="min-h-screen bg-cream pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SectionEyebrow text="Get in Touch" />
          <h1 className="text-4xl md:text-6xl font-serif text-charcoal mb-6">
            We'd Love to Hear From You
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-24">
          {/* Form */}
          <motion.div
            initial={{
              opacity: 0,
              x: -30
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            className="bg-white p-8 md:p-10 rounded-3xl border border-borderCream shadow-soft">
            
            <h3 className="text-2xl font-serif text-charcoal mb-8">
              Send us a message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-accent font-medium text-charcoal/70">
                    First Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-lightCream border border-borderCream focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" />
                  
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-accent font-medium text-charcoal/70">
                    Last Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-lightCream border border-borderCream focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" />
                  
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-accent font-medium text-charcoal/70">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-lightCream border border-borderCream focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" />
                
              </div>
              <div className="space-y-2">
                <label className="text-sm font-accent font-medium text-charcoal/70">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-lightCream border border-borderCream focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none" />
                
              </div>

              <MagneticButton type="submit" className="w-full">
                {isSubmitted ?
                <span className="flex items-center gap-2">
                    <Check className="w-5 h-5" /> Sent Successfully!
                  </span> :

                'Send Message'
                }
              </MagneticButton>
            </form>
          </motion.div>

          {/* Info & Map */}
          <motion.div
            initial={{
              opacity: 0,
              x: 30
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            className="space-y-10">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-accent font-semibold text-charcoal mb-1">
                    Visit Us
                  </h4>
                  <p className="text-charcoal/70 font-sans text-sm">
                    123 Organic Farm Road,
                    <br />
                    Hyderabad, Telangana 500033
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-accent font-semibold text-charcoal mb-1">
                    Call Us
                  </h4>
                  <p className="text-charcoal/70 font-sans text-sm">
                    +91 98765 43210
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-accent font-semibold text-charcoal mb-1">
                    Email Us
                  </h4>
                  <p className="text-charcoal/70 font-sans text-sm">
                    hello@srisaimillets.com
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-accent font-semibold text-charcoal mb-1">
                    Working Hours
                  </h4>
                  <p className="text-charcoal/70 font-sans text-sm">
                    Mon - Sat: 9AM - 6PM
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-64 bg-lightCream rounded-3xl border border-borderCream overflow-hidden relative">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center opacity-40 grayscale" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white px-6 py-3 rounded-full shadow-lg font-accent text-sm font-semibold text-primary flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> Srisai Millets HQ
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-serif text-center text-charcoal mb-10">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) =>
            <div
              key={i}
              className="bg-white border border-borderCream rounded-2xl overflow-hidden">
              
                <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none">
                
                  <span className="font-serif font-semibold text-lg text-charcoal">
                    {faq.q}
                  </span>
                  <motion.div
                  animate={{
                    rotate: openFaq === i ? 180 : 0
                  }}>
                  
                    <ChevronDown className="w-5 h-5 text-primary" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === i &&
                <motion.div
                  initial={{
                    height: 0,
                    opacity: 0
                  }}
                  animate={{
                    height: 'auto',
                    opacity: 1
                  }}
                  exit={{
                    height: 0,
                    opacity: 0
                  }}
                  className="overflow-hidden">
                  
                      <div className="px-6 pb-5 text-charcoal/70 font-sans">
                        {faq.a}
                      </div>
                    </motion.div>
                }
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>);

}