import React from 'react';
import { motion } from 'framer-motion';
import { Star, ShoppingBag } from 'lucide-react';
import { Product } from '../../data/products';
interface ProductCardProps {
  product: Product;
  index?: number;
}
export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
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
        once: true,
        margin: '-50px'
      }}
      transition={{
        duration: 0.5,
        delay: index * 0.1
      }}
      className="group relative bg-white rounded-2xl p-4 border border-borderCream hover:border-primary/20 transition-all duration-500 hover:-translate-y-2 hover:shadow-glow">
      
      {/* Floating particles on hover */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20">
        <div className="w-1.5 h-1.5 bg-secondary rounded-full absolute animate-[ping_2s_infinite]" />
        <div className="w-1 h-1 bg-primary rounded-full absolute top-4 right-2 animate-[ping_2.5s_infinite_0.5s]" />
      </div>

      {/* Image Container */}
      <div className="relative aspect-square rounded-xl overflow-hidden mb-4 bg-lightCream">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:rotate-1" />
        
        {product.isBestSeller &&
        <div className="absolute top-3 left-3 bg-secondary text-white text-[10px] font-accent font-bold uppercase tracking-wider px-2.5 py-1 rounded-full z-10">
            Best Seller
          </div>
        }

        {/* Hover Add to Cart Button */}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-10">
          <button className="w-full bg-primary/90 backdrop-blur-sm text-white py-3 rounded-xl font-accent font-semibold text-sm flex items-center justify-center gap-2 hover:bg-primary transition-colors shadow-lg">
            <ShoppingBag className="w-4 h-4" />
            Add to Cart
          </button>
        </div>

        {/* Subtle gradient overlay for button readability */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-accent text-accent uppercase tracking-wider">
            {product.category}
          </span>
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-secondary text-secondary" />
            <span className="text-xs font-medium text-charcoal">
              {product.rating}
            </span>
            <span className="text-xs text-charcoal/50">
              ({product.reviews})
            </span>
          </div>
        </div>

        <h3 className="font-serif font-semibold text-lg text-charcoal line-clamp-1 group-hover:text-primary transition-colors">
          {product.name}
        </h3>

        <p className="text-sm text-charcoal/70 line-clamp-1 font-sans">
          {product.description}
        </p>

        <div className="pt-2 flex items-center justify-between">
          <div className="font-accent font-semibold text-lg text-charcoal">
            <span className="text-secondary text-sm mr-0.5">₹</span>
            {product.price}
          </div>
        </div>
      </div>
    </motion.div>);

}