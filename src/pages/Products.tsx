import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products, Category } from '../data/products';
import { ProductCard } from '../components/products/ProductCard';
import { CategoryTabs } from '../components/products/CategoryTabs';
import { SectionEyebrow } from '../components/shared/SectionEyebrow';
export function Products() {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const filteredProducts =
  activeCategory === 'All' ?
  products :
  products.filter((p) => p.category === activeCategory);
  return (
    <div className="min-h-screen bg-cream pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <SectionEyebrow text="Our Harvest" />
          <h1 className="text-4xl md:text-6xl font-serif text-charcoal mb-6">
            Pure & Natural
          </h1>
          <p className="text-lg text-charcoal/70 font-sans max-w-2xl mx-auto">
            Browse our complete collection of organic millet products. Every
            item is carefully processed to retain its natural goodness.
          </p>
        </div>

        {/* Tabs */}
        <CategoryTabs
          activeCategory={activeCategory}
          onSelect={setActiveCategory} />
        

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) =>
            <motion.div
              key={product.id}
              layout
              initial={{
                opacity: 0,
                scale: 0.9
              }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              exit={{
                opacity: 0,
                scale: 0.9
              }}
              transition={{
                duration: 0.3
              }}>
              
                <ProductCard product={product} index={index} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 &&
        <div className="text-center py-20 text-charcoal/50 font-sans">
            No products found in this category.
          </div>
        }
      </div>
    </div>);

}