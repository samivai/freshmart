import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  ShoppingCart, Search, X, Trash2, Plus, Minus, 
  ChevronRight, Star, Heart, User, Home, Filter, 
  CheckCircle, ArrowRight, Info, MapPin, Menu, 
  ShieldCheck, Truck, Clock, Tag, ShoppingBag
} from 'lucide-react';

// --- Mock Data ---
const PRODUCTS = [
  { id: 1, name: 'Essential Cotton Tee', price: 24.00, oldPrice: null, category: 'Men', emoji: '👕', rating: 4.8, reviews: 342, unit: 'piece', badge: 'Best Seller', description: 'A timeless classic. Made from 100% organic cotton for breathability and comfort. Pre-shrunk fit.' },
  { id: 2, name: 'Slim-Fit Denim Jeans', price: 59.99, oldPrice: 79.99, category: 'Men', emoji: '👖', rating: 4.7, reviews: 128, unit: 'pair', badge: 'Sale', description: 'Modern slim fit with just the right amount of stretch. Dark wash finish suitable for any occasion.' },
  { id: 3, name: 'Floral Summer Dress', price: 45.00, oldPrice: null, category: 'Women', emoji: '👗', rating: 4.9, reviews: 215, unit: 'piece', badge: 'New', description: 'Lightweight and airy, perfect for summer days. Features a flattering A-line silhouette and floral print.' },
  { id: 4, name: 'Urban Street Hoodie', price: 65.00, oldPrice: null, category: 'Unisex', emoji: '🧥', rating: 4.6, reviews: 89, unit: 'piece', badge: 'Trending', description: 'Heavyweight fleece hoodie with a relaxed oversized fit. Kangaroo pocket and ribbed cuffs.' },
  { id: 5, name: 'Classic White Sneakers', price: 89.00, oldPrice: null, category: 'Footwear', emoji: '👟', rating: 4.8, reviews: 450, unit: 'pair', badge: 'Premium', description: 'Minimalist leather sneakers that go with everything. Memory foam insole for all-day comfort.' },
  { id: 6, name: 'Leather Crossbody Bag', price: 120.00, oldPrice: 150.00, category: 'Accessories', emoji: '👜', rating: 4.9, reviews: 67, unit: 'piece', badge: 'Sale', description: 'Genuine leather bag with adjustable strap. Multiple compartments to keep your essentials organized.' },
  { id: 7, name: 'Running Performance Shorts', price: 29.99, oldPrice: null, category: 'Activewear', emoji: '🩳', rating: 4.7, reviews: 156, unit: 'pair', badge: null, description: 'Moisture-wicking fabric with built-in liner. Reflective details for night runs.' },
  { id: 8, name: 'Tortoiseshell Sunglasses', price: 35.00, oldPrice: null, category: 'Accessories', emoji: '🕶️', rating: 4.5, reviews: 230, unit: 'pair', badge: 'Summer', description: 'UV400 protection with a classic frame shape. Comes with a protective hard case.' },
  { id: 9, name: 'Formal Oxford Shirt', price: 55.00, oldPrice: null, category: 'Men', emoji: '👔', rating: 4.6, reviews: 92, unit: 'piece', badge: null, description: 'Crisp, wrinkle-resistant cotton blend. Perfect for the office or formal events.' },
  { id: 10, name: 'High-Heel Pumps', price: 75.00, oldPrice: 95.00, category: 'Footwear', emoji: '👠', rating: 4.7, reviews: 112, unit: 'pair', badge: 'Sale', description: 'Elegant stiletto heels in patent leather. Padded footbed for extra comfort.' },
  { id: 11, name: 'Vintage Dad Hat', price: 22.00, oldPrice: null, category: 'Accessories', emoji: '🧢', rating: 4.8, reviews: 310, unit: 'piece', badge: 'Limited', description: 'Washed cotton twill for a vintage look. Adjustable strap fits all sizes.' },
  { id: 12, name: 'Cashmere Scarf', price: 45.00, oldPrice: null, category: 'Accessories', emoji: '🧣', rating: 4.9, reviews: 145, unit: 'piece', badge: 'Winter', description: 'Ultra-soft cashmere blend to keep you warm in style. Available in neutral tones.' },
  { id: 13, name: 'Biker Leather Jacket', price: 199.00, oldPrice: 250.00, category: 'Outerwear', emoji: '🧥', rating: 4.9, reviews: 56, unit: 'piece', badge: 'Premium', description: 'Full-grain leather with asymmetrical zip. A rebellious classic that gets better with age.' },
  { id: 14, name: 'Yoga Leggings', price: 38.00, oldPrice: null, category: 'Activewear', emoji: '🧘', rating: 4.8, reviews: 420, unit: 'pair', badge: 'Best Seller', description: 'Buttery soft fabric with high waistband. Squat-proof and moisture-wicking.' },
  { id: 15, name: 'Silk Evening Gown', price: 180.00, oldPrice: null, category: 'Women', emoji: '👘', rating: 4.9, reviews: 34, unit: 'piece', badge: 'Luxury', description: 'Floor-length silk gown with elegant draping. Perfect for black-tie events.' },
];

const CATEGORIES = ['All', 'Men', 'Women', 'Unisex', 'Footwear', 'Accessories', 'Activewear'];

// --- Utility Components ---

const Badge = ({ type }) => {
  if (!type) return null;
  const styles = {
    'Sale': 'bg-red-100 text-red-700 border-red-200',
    'New': 'bg-blue-100 text-blue-700 border-blue-200',
    'Best Seller': 'bg-amber-100 text-amber-700 border-amber-200',
    'Premium': 'bg-gray-900 text-white border-gray-900',
    'Limited': 'bg-purple-100 text-purple-700 border-purple-200',
    'Trending': 'bg-pink-100 text-pink-700 border-pink-200',
    'Luxury': 'bg-gold-100 text-yellow-800 border-yellow-200', // Custom gold-ish
  };
  return (
    <span className={`text-[10px] sm:text-xs uppercase tracking-wider font-bold px-2 py-0.5 rounded border ${styles[type] || 'bg-gray-100 text-gray-700'}`}>
      {type}
    </span>
  );
};

const Toast = ({ message, onClose }) => (
  <div className="fixed bottom-6 left-0 right-0 flex justify-center z-[60] animate-slide-up pointer-events-none px-4">
    <div className="bg-gray-900 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 pointer-events-auto max-w-sm w-full backdrop-blur-md bg-opacity-95">
      <div className="bg-indigo-500 rounded-full p-1 shrink-0">
        <CheckCircle size={16} className="text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-sm">Added to bag</h4>
        <p className="text-xs text-gray-300 truncate">{message}</p>
      </div>
      <button onClick={onClose} className="ml-4 text-gray-400 hover:text-white shrink-0">
        <X size={16} />
      </button>
    </div>
  </div>
);

const ProductModal = ({ product, isOpen, onClose, onAdd }) => {
  if (!isOpen || !product) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-scale-in flex flex-col md:flex-row">
        <button 
            onClick={onClose} 
            className="absolute top-4 right-4 z-10 bg-white/50 hover:bg-white rounded-full p-2 text-gray-500 hover:text-gray-900 transition-colors md:hidden"
        >
            <X size={24}/>
        </button>

        <div className="w-full md:w-1/2 bg-gray-50 flex items-center justify-center p-8 md:p-12 relative shrink-0">
          <div className="text-8xl md:text-9xl drop-shadow-2xl filter transform hover:scale-110 transition-transform duration-300 select-none">{product.emoji}</div>
          {product.badge && <div className="absolute top-4 left-4"><Badge type={product.badge} /></div>}
        </div>
        
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col">
          <div className="hidden md:flex justify-between items-start">
             <div>
                <p className="text-sm text-indigo-600 font-bold uppercase tracking-wide mb-1">{product.category}</p>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 leading-tight">{product.name}</h2>
             </div>
             <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1"><X size={24}/></button>
          </div>
          
          <div className="md:hidden mb-4">
            <p className="text-xs text-indigo-600 font-bold uppercase tracking-wide mb-1">{product.category}</p>
            <h2 className="text-2xl font-bold text-gray-900 leading-tight">{product.name}</h2>
          </div>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex text-yellow-400">
               {[...Array(5)].map((_, i) => (
                 <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
               ))}
            </div>
            <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
          </div>

          <p className="text-gray-600 mb-8 leading-relaxed text-sm md:text-base">{product.description}</p>
          
          <div className="mt-auto pt-6 border-t border-gray-100">
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
              {product.oldPrice && (
                <span className="text-lg text-gray-400 line-through">${product.oldPrice.toFixed(2)}</span>
              )}
            </div>
            <button 
              onClick={() => { onAdd(product); onClose(); }}
              className="w-full bg-gray-900 hover:bg-black text-white font-bold py-3.5 rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 active:scale-[0.98]"
            >
              <ShoppingBag size={20} /> Add to Bag
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main Components ---

const Navbar = ({ cartCount, onCartClick, searchQuery, onSearchChange }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-2' : 'bg-white py-3 md:py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12 md:h-14">
          
          {/* Brand */}
          <div className="flex items-center gap-2 group cursor-pointer shrink-0">
            <div className="bg-indigo-600 text-white p-2 rounded-lg group-hover:bg-indigo-700 transition-colors shadow-sm">
              <Tag size={20} className="md:w-[22px] md:h-[22px]" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg md:text-xl text-gray-900 leading-tight tracking-tight uppercase">StyleVault</span>
              <span className="text-[10px] font-medium text-indigo-600 uppercase tracking-widest hidden sm:block">Modern Apparel</span>
            </div>
          </div>

          {/* Desktop Search - Flexible Width */}
          <div className="hidden md:flex flex-1 max-w-xl xl:max-w-2xl mx-8 relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-11 pr-4 py-3 bg-gray-50 border-transparent hover:bg-gray-100 focus:bg-white border focus:border-indigo-500 rounded-lg text-sm transition-all duration-200 placeholder-gray-500 outline-none"
              placeholder="Search for jeans, hoodies, sneakers..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <button className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-full transition-colors">
              <User size={20} />
              <span className="hidden lg:inline">Sign In</span>
            </button>
            <button 
              className="relative p-2.5 sm:p-3 text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 rounded-full transition-all group"
              onClick={onCartClick}
            >
              <ShoppingCart size={24} className="w-6 h-6 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 h-5 w-5 flex items-center justify-center bg-indigo-600 text-white text-[10px] font-bold rounded-full shadow-sm ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-full">
               <Menu size={24} />
            </button>
          </div>
        </div>
        
        {/* Mobile Search */}
        <div className="md:hidden mt-3 pb-1">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={16} className="text-gray-400" />
              </div>
              <input 
                type="text" 
                placeholder="Search styles..." 
                className="w-full pl-10 py-2.5 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all placeholder-gray-500"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </div>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => (
  <div className="pt-24 md:pt-32 pb-12 lg:pb-24 bg-gradient-to-br from-indigo-50 via-white to-purple-50 overflow-hidden relative">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        <div className="space-y-6 md:space-y-8 animate-fade-in-up text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 text-indigo-800 text-xs md:text-sm font-bold tracking-wide shadow-sm border border-indigo-200">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
            New Fall Collection Live Now
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-gray-900 tracking-tight leading-[1.1]">
            Fashion <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Redefined.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-500 max-w-lg mx-auto lg:mx-0 leading-relaxed">
            Discover the latest trends in streetwear, luxury basics, and sustainable fashion. Curated for the modern individual.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="px-8 py-4 bg-gray-900 text-white rounded-full font-bold shadow-lg hover:bg-black hover:scale-105 transition-all flex items-center justify-center gap-2 text-base md:text-lg">
              Shop Now <ArrowRight size={20} />
            </button>
            <button className="px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-full font-bold hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center justify-center gap-2 text-base md:text-lg shadow-sm">
              View Lookbook
            </button>
          </div>
          <div className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-3 text-sm font-medium text-gray-500 pt-2">
             <div className="flex items-center gap-2"><ShieldCheck size={18} className="text-indigo-600"/> Authentic Quality</div>
             <div className="flex items-center gap-2"><Truck size={18} className="text-indigo-600"/> Global Shipping</div>
          </div>
        </div>
        
        {/* Abstract Shapes & Floating Cards - Responsive Visibility */}
        <div className="relative hidden md:block lg:block h-[400px] lg:h-[600px]">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[450px] lg:w-[600px] h-[300px] md:h-[450px] lg:h-[600px] bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[450px] lg:w-[600px] h-[300px] md:h-[450px] lg:h-[600px] bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
           <div className="absolute inset-0 flex items-center justify-center">
             <div className="relative w-full max-w-md lg:max-w-lg aspect-square">
                {/* Floating Card 1 */}
                <div className="absolute top-[10%] left-[10%] bg-white p-4 md:p-6 rounded-3xl shadow-xl transform animate-float-slow border border-white/50 backdrop-blur-sm z-20">
                   <div className="text-4xl md:text-6xl mb-2">👟</div>
                   <div className="font-bold text-gray-900 text-sm md:text-base">Street Style</div>
                   <div className="text-[10px] md:text-xs text-gray-500">Latest Drops</div>
                </div>
                {/* Floating Card 2 */}
                <div className="absolute bottom-[20%] right-[10%] bg-white p-4 md:p-6 rounded-3xl shadow-xl transform animate-float border border-white/50 backdrop-blur-sm z-20">
                   <div className="text-4xl md:text-6xl mb-2">👗</div>
                   <div className="font-bold text-gray-900 text-sm md:text-base">Summer '24</div>
                   <div className="text-[10px] md:text-xs text-gray-500">Floral Collection</div>
                </div>
                {/* Floating Card 3 */}
                <div className="absolute bottom-[5%] left-[15%] bg-white p-4 md:p-6 rounded-3xl shadow-xl transform animate-float-slower border border-white/50 backdrop-blur-sm z-10">
                   <div className="flex items-center justify-between gap-4">
                      <div>
                          <div className="font-bold text-gray-900 text-sm md:text-base">Premium</div>
                          <div className="text-[10px] md:text-xs text-gray-500">100% Organic Cotton</div>
                      </div>
                      <div className="text-3xl md:text-4xl">🌿</div>
                   </div>
                </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  </div>
);

const ProductCard = ({ product, onAdd, onClick }) => (
  <div 
    className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-xl hover:border-indigo-100 transition-all duration-300 flex flex-col cursor-pointer relative h-full"
    onClick={() => onClick(product)}
  >
    <div className="relative pt-[100%] bg-gray-50 overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center text-6xl sm:text-7xl lg:text-8xl transform group-hover:scale-110 transition-transform duration-500 select-none">
        {product.emoji}
      </div>
      {product.badge && (
        <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10">
          <Badge type={product.badge} />
        </div>
      )}
      <button className="absolute top-2 right-2 sm:top-3 sm:right-3 p-1.5 sm:p-2 rounded-full bg-white text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100 shadow-sm z-10">
        <Heart size={16} className="sm:w-[18px] sm:h-[18px]" />
      </button>
    </div>
    
    <div className="p-3 sm:p-5 flex flex-col flex-grow">
      <div className="mb-2">
        <div className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">{product.category}</div>
        <h3 className="text-sm sm:text-lg font-bold text-gray-900 leading-snug group-hover:text-indigo-700 transition-colors line-clamp-2 min-h-[2.5em]">{product.name}</h3>
      </div>
      
      <div className="flex items-center gap-1 mb-3 sm:mb-4">
         <Star size={12} className="text-yellow-400 fill-current sm:w-[14px] sm:h-[14px]" />
         <span className="text-xs sm:text-sm font-medium text-gray-700">{product.rating}</span>
         <span className="text-[10px] sm:text-xs text-gray-400">({product.reviews})</span>
      </div>
      
      <div className="mt-auto flex items-center justify-between pt-3 sm:pt-4 border-t border-gray-50">
        <div>
          <div className="flex items-baseline gap-1 sm:gap-2">
            <span className="text-lg sm:text-xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
            {product.oldPrice && <span className="text-xs sm:text-sm text-gray-400 line-through">${product.oldPrice}</span>}
          </div>
        </div>
        <button 
          onClick={(e) => { e.stopPropagation(); onAdd(product); }}
          className="bg-gray-900 text-white p-2 sm:p-3 rounded-lg hover:bg-indigo-600 transition-colors shadow-lg shadow-gray-200 group-hover:shadow-indigo-200 flex items-center justify-center transform active:scale-95"
        >
          <ShoppingBag size={16} className="sm:w-[20px] sm:h-[20px]" />
        </button>
      </div>
    </div>
  </div>
);

const CartDrawer = ({ isOpen, onClose, items, onUpdateQuantity, onRemove, total }) => {
  const freeShippingThreshold = 100; // Higher threshold for clothing
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - total);
  const progressPercent = Math.min(100, (total / freeShippingThreshold) * 100);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div 
        className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity duration-300" 
        onClick={onClose} 
      />
      {/* Responsive Width: Full on mobile, fixed on desktop */}
      <div className="absolute inset-y-0 right-0 w-full sm:max-w-md flex animate-slide-left">
        <div className="flex-1 flex flex-col bg-white shadow-2xl h-full">
          
          <div className="px-6 py-4 border-b border-gray-100 bg-white">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Shopping Bag</h2>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>
            {items.length > 0 && (
                <div className="bg-indigo-50 rounded-lg p-3 border border-indigo-100">
                    <div className="flex justify-between text-xs font-bold text-indigo-800 mb-1">
                        <span>{remainingForFreeShipping > 0 ? `Add $${remainingForFreeShipping.toFixed(2)} for Free Shipping` : "Free Shipping Unlocked! 🚚"}</span>
                        <span>{Math.round(progressPercent)}%</span>
                    </div>
                    <div className="h-2 w-full bg-indigo-200 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500 transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
                    </div>
                </div>
            )}
          </div>

          <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-2">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8">
                <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                    <ShoppingBag size={40} className="text-gray-300" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Your bag is empty</h3>
                <p className="text-gray-500 mb-6">Looks like you haven't found your style yet.</p>
                <button onClick={onClose} className="px-6 py-2 bg-gray-900 text-white rounded-lg font-medium hover:bg-black transition-colors">
                  Start Shopping
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-gray-50">
                {items.map((item) => (
                  <li key={item.id} className="py-5 flex gap-3 sm:gap-4">
                    <div className="h-16 w-16 sm:h-20 sm:w-20 flex-shrink-0 overflow-hidden rounded-lg border border-gray-100 bg-gray-50 flex items-center justify-center text-2xl sm:text-3xl select-none">
                      {item.emoji}
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex justify-between text-sm sm:text-base font-medium text-gray-900">
                          <h3 className="line-clamp-1 mr-2">{item.name}</h3>
                          <p className="font-bold whitespace-nowrap">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                        <p className="text-xs text-gray-500">{item.category} • {item.unit}</p>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-gray-200 rounded-lg bg-white shadow-sm h-8">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, Math.max(0, item.quantity - 1))}
                            className="px-2 h-full hover:bg-gray-50 text-gray-500 rounded-l-lg flex items-center"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-2 text-sm font-semibold text-gray-900 min-w-[1.5rem] text-center">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="px-2 h-full hover:bg-gray-50 text-gray-500 rounded-r-lg flex items-center"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          className="text-xs font-medium text-gray-400 hover:text-red-500 transition-colors p-2"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t border-gray-100 px-6 py-6 bg-gray-50 pb-safe">
              <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm text-gray-500">
                    <p>Subtotal</p>
                    <p>${total.toFixed(2)}</p>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <p>Shipping</p>
                    <p>{remainingForFreeShipping === 0 ? 'Free' : '$12.00'}</p>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-gray-900 pt-2 border-t border-gray-200">
                    <p>Total</p>
                    <p>${(total + (remainingForFreeShipping === 0 ? 0 : 12.00)).toFixed(2)}</p>
                  </div>
              </div>
              <button
                className="w-full flex justify-center items-center px-6 py-4 border border-transparent rounded-lg shadow-lg hover:shadow-xl text-base font-bold text-white bg-gray-900 hover:bg-black hover:scale-[1.02] transition-all"
                onClick={() => alert("Proceeding to secure checkout...")}
              >
                Checkout Securely <ChevronRight size={20} className="ml-2"/>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Main Application ---

export default function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fake Loading State for realism
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Toast Logic
  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  // Cart Logic
  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`${product.name} added to bag`);
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(id);
      return;
    }
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartTotal = useMemo(() => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }, [cart]);

  const cartCount = useMemo(() => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  }, [cart]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Loading Screen
  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
         <div className="flex flex-col items-center">
             <div className="text-6xl animate-bounce mb-4">👕</div>
             <h2 className="text-2xl font-bold text-gray-900">StyleVault</h2>
             <p className="text-gray-500">Curating your collection...</p>
         </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Notifications */}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      
      {/* Modals */}
      <ProductModal 
         product={selectedProduct} 
         isOpen={!!selectedProduct} 
         onClose={() => setSelectedProduct(null)} 
         onAdd={addToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        total={cartTotal}
      />

      <Navbar 
        cartCount={cartCount} 
        onCartClick={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      
      <Hero />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16" id="shop">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12 gap-6">
          <div className="text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Trending Now</h2>
              <p className="text-gray-500 text-sm md:text-base">Handpicked essentials for the season.</p>
          </div>
          
          <div className="flex overflow-x-auto pb-1 gap-2 no-scrollbar mask-gradient-r -mx-4 px-4 md:mx-0 md:px-0">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`
                  whitespace-nowrap px-4 py-2 md:px-6 md:py-2.5 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 border flex-shrink-0
                  ${selectedCategory === category
                    ? 'bg-gray-900 text-white border-gray-900 shadow-md transform scale-105' 
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50'}
                `}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-6 lg:gap-8">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={addToCart}
                onClick={setSelectedProduct}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200 mx-4 md:mx-0">
            <div className="text-6xl mb-4 opacity-50">🧥</div>
            <h3 className="text-xl font-bold text-gray-900">No styles found</h3>
            <p className="text-gray-500 mt-2 max-w-xs text-center">Try adjusting your filters to find what you're looking for.</p>
            <button 
              onClick={() => {setSearchQuery(''); setSelectedCategory('All');}}
              className="mt-6 px-6 py-2 bg-white border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Banner Section - Responsive Padding & Layout */}
        <div className="mt-16 md:mt-24 rounded-3xl bg-gray-900 overflow-hidden relative text-white mx-0 md:mx-auto">
           <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-gray-800 to-transparent"></div>
           <div className="relative z-10 px-6 py-10 md:p-16 lg:p-20 flex flex-col items-start max-w-2xl">
              <span className="text-indigo-400 font-bold tracking-wider uppercase mb-2 text-xs md:text-sm">Style Club</span>
              <h3 className="text-2xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">Join the movement.</h3>
              <p className="text-gray-300 mb-6 md:mb-8 text-sm md:text-lg lg:text-xl">Sign up for exclusive drops, early access to sales, and personalized style recommendations.</p>
              <div className="flex w-full max-w-md gap-3 flex-col sm:flex-row">
                 <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-3 md:px-6 md:py-4 rounded-xl md:rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 backdrop-blur-sm text-sm" />
                 <button className="px-6 py-3 md:px-8 md:py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl md:rounded-full transition-colors text-sm md:text-base">Subscribe</button>
              </div>
           </div>
           <div className="absolute -bottom-12 -right-12 text-[10rem] md:text-[15rem] lg:text-[20rem] opacity-10 select-none">🕶️</div>
        </div>

      </main>
      
      <footer className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto py-12 md:py-16 px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                <div className="col-span-2 md:col-span-1">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Tag size={18} className="text-indigo-600"/> StyleVault</h3>
                    <ul className="space-y-3 text-sm text-gray-500">
                        <li className="hover:text-indigo-600 cursor-pointer">Our Story</li>
                        <li className="hover:text-indigo-600 cursor-pointer">Careers</li>
                        <li className="hover:text-indigo-600 cursor-pointer">Sustainability</li>
                        <li className="hover:text-indigo-600 cursor-pointer">Press</li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-bold text-gray-900 mb-4">Shop</h3>
                    <ul className="space-y-3 text-sm text-gray-500">
                        <li className="hover:text-indigo-600 cursor-pointer">New Arrivals</li>
                        <li className="hover:text-indigo-600 cursor-pointer">Best Sellers</li>
                        <li className="hover:text-indigo-600 cursor-pointer">Accessories</li>
                        <li className="hover:text-indigo-600 cursor-pointer">Sale</li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-bold text-gray-900 mb-4">Support</h3>
                    <ul className="space-y-3 text-sm text-gray-500">
                        <li className="hover:text-indigo-600 cursor-pointer">Size Guide</li>
                        <li className="hover:text-indigo-600 cursor-pointer">Returns & Exchanges</li>
                        <li className="hover:text-indigo-600 cursor-pointer">Shipping Info</li>
                        <li className="hover:text-indigo-600 cursor-pointer">Contact Us</li>
                    </ul>
                </div>
                 <div className="col-span-2 md:col-span-1">
                    <h3 className="font-bold text-gray-900 mb-4">Visit Us</h3>
                    <ul className="space-y-3 text-sm text-gray-500">
                        <li className="flex items-center gap-2"><MapPin size={16}/> 890 Fashion Ave, NY</li>
                        <li className="flex items-center gap-2">📞 (212) 555-0199</li>
                        <li className="flex items-center gap-2 break-all">✉️ concierge@stylevault.com</li>
                    </ul>
                </div>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-200 text-sm text-gray-400">
                <p className="text-center md:text-left mb-4 md:mb-0">&copy; 2025 StyleVault Inc. All rights reserved.</p>
                <div className="flex gap-6">
                    <span className="cursor-pointer hover:text-gray-600">Privacy</span>
                    <span className="cursor-pointer hover:text-gray-600">Terms</span>
                    <span className="cursor-pointer hover:text-gray-600">Accessibility</span>
                </div>
            </div>
        </div>
      </footer>
      
      {/* Global Styles for Animations */}
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(100%); }
          to { opacity: 1; transform: translateY(0); }
        }
         @keyframes slide-left {
          from { opacity: 0; transform: translateX(100%); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes blob {
          0% { transform: translate(-50%, -50%) scale(1); }
          33% { transform: translate(-50%, -50%) scale(1.1); }
          66% { transform: translate(-50%, -50%) scale(0.9); }
          100% { transform: translate(-50%, -50%) scale(1); }
        }
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
         @keyframes float-slow {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }
        @keyframes float-slower {
          0% { transform: translateX(0px); }
          50% { transform: translateX(10px); }
          100% { transform: translateX(0px); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
        .animate-slide-up { animation: slide-up 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-slide-left { animation: slide-left 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-scale-in { animation: scale-in 0.2s ease-out forwards; }
        .animate-blob { animation: blob 7s infinite; }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 4s ease-in-out infinite; }
        .animate-float-slower { animation: float-slower 5s ease-in-out infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        .mask-gradient-r {
           mask-image: linear-gradient(to right, black 90%, transparent 100%);
        }
        
        /* Safe area padding for iPhones with notches */
        .pb-safe {
            padding-bottom: env(safe-area-inset-bottom);
        }
      `}</style>
    </div>
  );
}
