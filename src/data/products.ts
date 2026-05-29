export type Category =
'Millet Noodles' |
'Millet Papad' |
'Pickles' |
'Traditional Snacks' |
'Millet Flour' |
'Whole Millets';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  reviews: number;
  category: Category;
  image: string;
  isBestSeller?: boolean;
}

export const categories: {name: Category;image: string;}[] = [
{
  name: 'Millet Noodles',
  image:
  'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&q=80&w=600'
},
{
  name: 'Millet Papad',
  image:
  'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=600'
},
{
  name: 'Pickles',
  image:
  'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&q=80&w=600'
},
{
  name: 'Traditional Snacks',
  image:
  'https://images.unsplash.com/photo-1604058220021-995f3a093259?auto=format&fit=crop&q=80&w=600'
},
{
  name: 'Millet Flour',
  image:
  'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600'
},
{
  name: 'Whole Millets',
  image:
  'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=600'
}];


export const products: Product[] = [
{
  id: '1',
  name: 'Foxtail Millet Noodles',
  description: 'Sun-dried, non-sticky noodles rich in protein.',
  price: 120,
  rating: 4.8,
  reviews: 124,
  category: 'Millet Noodles',
  image:
  'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&q=80&w=800',
  isBestSeller: true
},
{
  id: '2',
  name: 'Ragi Urad Papad',
  description: 'Handmade crispy papads with traditional spices.',
  price: 85,
  rating: 4.9,
  reviews: 89,
  category: 'Millet Papad',
  image:
  'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=800',
  isBestSeller: true
},
{
  id: '3',
  name: 'Andhra Avakaya Pickle',
  description: 'Spicy mango pickle made with cold-pressed oil.',
  price: 250,
  rating: 4.7,
  reviews: 210,
  category: 'Pickles',
  image:
  'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&q=80&w=800',
  isBestSeller: true
},
{
  id: '4',
  name: 'Jowar Murukku',
  description: 'Crunchy, gluten-free evening snack.',
  price: 110,
  rating: 4.6,
  reviews: 65,
  category: 'Traditional Snacks',
  image:
  'https://images.unsplash.com/photo-1604058220021-995f3a093259?auto=format&fit=crop&q=80&w=800'
},
{
  id: '5',
  name: 'Sprouted Bajra Atta',
  description: 'Stone-ground pearl millet flour for soft rotis.',
  price: 140,
  rating: 4.9,
  reviews: 156,
  category: 'Millet Flour',
  image:
  'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800',
  isBestSeller: true
},
{
  id: '6',
  name: 'Unpolished Little Millet',
  description: 'Direct from farm, rich in dietary fiber.',
  price: 160,
  rating: 4.8,
  reviews: 92,
  category: 'Whole Millets',
  image:
  'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800'
},
{
  id: '7',
  name: 'Pearl Millet Noodles',
  description: 'Healthy alternative to refined flour noodles.',
  price: 120,
  rating: 4.5,
  reviews: 45,
  category: 'Millet Noodles',
  image:
  'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&q=80&w=800'
},
{
  id: '8',
  name: 'Garlic Tomato Pickle',
  description: 'Tangy and spicy traditional recipe.',
  price: 180,
  rating: 4.7,
  reviews: 112,
  category: 'Pickles',
  image:
  'https://images.unsplash.com/photo-1528750717929-32abb73d3bd9?auto=format&fit=crop&q=80&w=800'
},
{
  id: '9',
  name: 'Barnyard Millet',
  description: 'Low GI grain, perfect for fasting days.',
  price: 175,
  rating: 4.8,
  reviews: 78,
  category: 'Whole Millets',
  image:
  'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=800'
},
{
  id: '10',
  name: 'Ragi Ladoo',
  description: 'Sweetened with organic jaggery and ghee.',
  price: 220,
  rating: 4.9,
  reviews: 340,
  category: 'Traditional Snacks',
  image:
  'https://images.unsplash.com/photo-1605697863148-f86a24177286?auto=format&fit=crop&q=80&w=800',
  isBestSeller: true
},
{
  id: '11',
  name: 'Sorghum (Jowar) Flour',
  description: 'Freshly milled gluten-free flour.',
  price: 130,
  rating: 4.6,
  reviews: 54,
  category: 'Millet Flour',
  image:
  'https://images.unsplash.com/photo-1627485937980-221c88ac04f9?auto=format&fit=crop&q=80&w=800'
},
{
  id: '12',
  name: 'Mixed Millet Papad',
  description: 'A blend of 5 millets for extra crunch.',
  price: 95,
  rating: 4.7,
  reviews: 67,
  category: 'Millet Papad',
  image:
  'https://images.unsplash.com/photo-1589647363585-f4a7d38bfc58?auto=format&fit=crop&q=80&w=800'
}];


export const testimonials = [
{
  id: 1,
  name: 'Priya Sharma',
  location: 'Mumbai',
  rating: 5,
  text: "The foxtail millet noodles are a game changer for my kids. They love the taste, and I love that it's healthy and maida-free!"
},
{
  id: 2,
  name: 'Rahul Verma',
  location: 'Bangalore',
  rating: 5,
  text: "Authentic taste! The Andhra Avakaya pickle reminds me of my grandmother's recipe. The quality of cold-pressed oil is evident."
},
{
  id: 3,
  name: 'Anita Desai',
  location: 'Delhi',
  rating: 5,
  text: "Switched to Srisai's sprouted bajra atta a month ago. The rotis are incredibly soft and my digestion has improved significantly."
}];