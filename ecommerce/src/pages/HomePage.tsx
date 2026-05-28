import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';

const HomePage: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const featuredProducts = products.slice(0, 8);
  const newArrivals = products.filter(p => p.badge === 'New');

  const heroSlides = [
    {
      title: 'Discover Premium',
      subtitle: 'Electronics',
      description: 'Cutting-edge technology meets elegant design. Shop our curated collection.',
      cta: 'Shop Electronics',
      link: '/shop?category=Electronics',
      bg: 'from-slate-900 to-slate-700',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    },
    {
      title: 'Style That',
      subtitle: 'Speaks Volumes',
      description: 'Elevate your wardrobe with our handpicked fashion collection.',
      cta: 'Shop Fashion',
      link: '/shop?category=Clothing',
      bg: 'from-rose-900 to-rose-700',
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80',
    },
    {
      title: 'Accessories',
      subtitle: 'For Every Occasion',
      description: 'Complete your look with our premium accessories collection.',
      cta: 'Shop Accessories',
      link: '/shop?category=Accessories',
      bg: 'from-amber-900 to-amber-700',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    },
  ];

  const slideCount = heroSlides.length;
  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide(s => (s + 1) % slideCount), 5000);
    return () => clearInterval(timer);
  }, [slideCount]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Slider */}
      <section className="relative h-[85vh] min-h-[500px] overflow-hidden">
        {heroSlides.map((slide, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === currentSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.bg}`} />
            <img
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-40"
            />
            <div className="relative h-full flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-xl">
                  <p className="text-primary-300 font-medium text-sm uppercase tracking-widest mb-3 animate-pulse">New Collection 2026</p>
                  <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-2">
                    {slide.title}
                  </h1>
                  <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-primary-300 leading-tight mb-6">
                    {slide.subtitle}
                  </h1>
                  <p className="text-gray-200 text-lg mb-8 leading-relaxed">{slide.description}</p>
                  <div className="flex flex-wrap gap-4">
                    <Link
                      to={slide.link}
                      className="bg-primary-500 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-primary-600 transition-all transform hover:scale-105 shadow-lg"
                    >
                      {slide.cta}
                    </Link>
                    <Link
                      to="/shop"
                      className="bg-white/10 backdrop-blur-sm text-white border border-white/30 px-8 py-3.5 rounded-full font-semibold hover:bg-white/20 transition-all"
                    >
                      View All
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slide indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`transition-all duration-300 rounded-full ${i === currentSlide ? 'w-8 h-2 bg-primary-400' : 'w-2 h-2 bg-white/50'}`}
            />
          ))}
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '50K+', label: 'Happy Customers' },
              { value: '1200+', label: 'Products' },
              { value: '4.9★', label: 'Average Rating' },
              { value: 'Free', label: 'Shipping Over $50' },
            ].map(stat => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-500 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-display text-3xl font-bold text-gray-900">Shop by Category</h2>
            <p className="text-gray-500 mt-1">Find exactly what you're looking for</p>
          </div>
          <Link to="/shop" className="text-primary-500 font-medium hover:text-primary-600 text-sm">View All →</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map(cat => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.name}`}
              className="group relative overflow-hidden rounded-2xl aspect-square shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="text-white font-semibold text-sm">{cat.name}</p>
                <p className="text-gray-300 text-xs">{cat.count} items</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-8 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-display text-3xl font-bold text-gray-900">Featured Products</h2>
            <p className="text-gray-500 mt-1">Handpicked just for you</p>
          </div>
          <Link to="/shop" className="text-primary-500 font-medium hover:text-primary-600 text-sm">View All →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-500 to-primary-700 p-10 md:p-16">
          <div className="relative z-10 max-w-lg">
            <p className="text-primary-200 font-medium text-sm uppercase tracking-widest mb-2">Limited Time Offer</p>
            <h2 className="font-display text-4xl font-bold text-white mb-4">Up to 40% Off<br />Sale Items</h2>
            <p className="text-primary-100 mb-8">Don't miss out on our biggest sale of the season. Shop now before it's gone.</p>
            <Link
              to="/shop?badge=Sale"
              className="inline-block bg-white text-primary-600 px-8 py-3.5 rounded-full font-semibold hover:bg-primary-50 transition-colors shadow-lg"
            >
              Shop the Sale
            </Link>
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-10">
            <div className="absolute top-8 right-8 w-64 h-64 bg-white rounded-full" />
            <div className="absolute bottom-8 right-32 w-40 h-40 bg-white rounded-full" />
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-display text-3xl font-bold text-gray-900">New Arrivals</h2>
              <p className="text-gray-500 mt-1">Fresh styles just landed</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {newArrivals.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '🚚', title: 'Free Shipping', desc: 'On all orders over $50' },
              { icon: '↩️', title: 'Easy Returns', desc: '30-day return policy' },
              { icon: '🔒', title: 'Secure Payment', desc: '100% secure transactions' },
              { icon: '💬', title: '24/7 Support', desc: 'Always here to help' },
            ].map(f => (
              <div key={f.title} className="text-center p-6">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-1">{f.title}</h3>
                <p className="text-sm text-gray-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
