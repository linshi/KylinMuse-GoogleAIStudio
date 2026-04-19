/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  MapPin, 
  Sparkles, 
  ChevronRight, 
  Menu, 
  X,
  Instagram,
  Facebook,
  Twitter,
  Heart,
  Search,
  BookOpen,
  ArrowRight,
  Play,
  Pause,
  Star,
  Quote
} from 'lucide-react';
import { PRODUCTS, SERVICES, BLOG_POSTS, VIDEOS } from './constants';
import { Product, Service, BlogPost, VideoFeature, Review, CartItem, SelectedPersonalization } from './types';
import { SchumannVisualizer } from './components/SchumannVisualizer';
const AdminPortal = lazy(() => import('./components/AdminPortal').then(module => ({ default: module.AdminPortal })));

// Image Optimization Helper
const getOptimizedUrl = (url: string, width: number = 800) => {
  if (url.includes('unsplash.com')) {
    // Replace width parameter or add it
    const baseUrl = url.split('?')[0];
    return `${baseUrl}?auto=format&fit=crop&q=80&w=${width}`;
  }
  return url;
};

export default function App() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'all' | 'crystal' | 'bowl' | 'frequency'>('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'success'>('idle');
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [videoProgress, setVideoProgress] = useState(0);
  const [shareStatus, setShareStatus] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('kylin_products');
    return saved ? JSON.parse(saved) : PRODUCTS;
  });
  const [services, setServices] = useState<Service[]>(() => {
    const saved = localStorage.getItem('kylin_services');
    return saved ? JSON.parse(saved) : SERVICES;
  });
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem('kylin_blog_posts');
    return saved ? JSON.parse(saved) : BLOG_POSTS;
  });
  const [videos, setVideos] = useState<VideoFeature[]>(() => {
    const saved = localStorage.getItem('kylin_videos');
    return saved ? JSON.parse(saved) : VIDEOS;
  });
  
  const [personalization, setPersonalization] = useState<SelectedPersonalization>({
    engravingText: '',
    selectedInclusion: ''
  });

  const [reviews, setReviews] = useState<Review[]>([
    {
      id: 'r1',
      productId: 'p1',
      author: 'Marcus J.',
      rating: 5,
      comment: 'The grounding effect of the Schumann resonance is palpable. I feel more centered during my morning meditations.',
      date: '2026-03-15'
    },
    {
      id: 'r2',
      productId: 'p3',
      author: 'Sarah L.',
      rating: 4,
      comment: 'Beautiful resonance. The craftsmanship is exceptional. A bit heavy to move around, but worth it for the sound quality.',
      date: '2026-04-02'
    }
  ]);

  const [newReview, setNewReview] = useState({
    author: '',
    rating: 5,
    comment: ''
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    const handleKeyDown = (e: KeyboardEvent) => {
      // Shortcut: Alt + A to open Admin Portal
      if (e.altKey && e.key.toLowerCase() === 'a') {
        setIsAdminOpen(true);
      }
    };
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleBook = () => {
    setBookingStatus('success');
    setTimeout(() => setBookingStatus('idle'), 5000);
  };

  const addToCart = (product: Product, personalization?: SelectedPersonalization) => {
    const cartItem: CartItem = {
      id: `${product.id}-${Date.now()}`,
      product,
      personalization: personalization ? { ...personalization } : undefined
    };
    setCart([...cart, cartItem]);
    setIsCartOpen(true);
    setPersonalization({ engravingText: '', selectedInclusion: '' });
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const toggleWishlist = (product: Product) => {
    setWishlist(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) {
        return prev.filter(p => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const addReview = (productId: string) => {
    if (!newReview.author || !newReview.comment) return;
    
    const review: Review = {
      id: `r${Date.now()}`,
      productId,
      author: newReview.author,
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString().split('T')[0]
    };

    setReviews([...reviews, review]);
    setNewReview({ author: '', rating: 5, comment: '' });
  };

  const getProductReviews = (productId: string) => reviews.filter(r => r.productId === productId);
  const getAverageRating = (productId: string) => {
    const productReviews = getProductReviews(productId);
    if (productReviews.length === 0) return 0;
    return productReviews.reduce((acc, curr) => acc + curr.rating, 0) / productReviews.length;
  };

  const handleShare = (title: string, platform: string) => {
    const url = window.location.href;
    const shareText = `Discovering the resonance of ${title} @ KylinMuse.`;
    
    let shareUrl = '';
    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`;
        break;
      case 'tiktok':
      case 'instagram':
        navigator.clipboard.writeText(url);
        setShareStatus('Link Copied');
        setTimeout(() => setShareStatus(null), 2000);
        return;
    }
    
    if (shareUrl) window.open(shareUrl, '_blank');
  };

  const isInWishlist = (productId: string) => wishlist.some(p => p.id === productId);

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price, 0);

  const updateProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('kylin_products', JSON.stringify(newProducts));
  };

  const updateServices = (newServices: Service[]) => {
    setServices(newServices);
    localStorage.setItem('kylin_services', JSON.stringify(newServices));
  };

  const updateBlogPosts = (newPosts: BlogPost[]) => {
    setBlogPosts(newPosts);
    localStorage.setItem('kylin_blog_posts', JSON.stringify(newPosts));
  };

  const updateVideos = (newVideos: VideoFeature[]) => {
    setVideos(newVideos);
    localStorage.setItem('kylin_videos', JSON.stringify(newVideos));
  };

  const resetAll = () => {
    if (window.confirm('This will restore the entire sanctuary registry to its original alignment. Proceed?')) {
      setProducts(PRODUCTS);
      setServices(SERVICES);
      setBlogPosts(BLOG_POSTS);
      setVideos(VIDEOS);
      localStorage.removeItem('kylin_products');
      localStorage.removeItem('kylin_services');
      localStorage.removeItem('kylin_blog_posts');
      localStorage.removeItem('kylin_videos');
    }
  };

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const searchResults = searchQuery.trim() === '' ? { products: [], posts: [] } : {
    products: products.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
    ),
    posts: blogPosts.filter(p => 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    )
  };

  return (
    <div className="min-h-screen font-sans">
      {/* Editorial Navigation */}
      <nav aria-label="Main Navigation" className={`fixed top-0 w-full z-50 transition-all duration-700 ${
        scrolled ? 'kylin-glass py-4 shadow-sm' : 'bg-transparent py-8'
      }`}>
        <div className="kylin-container flex justify-between items-center md:items-end">
          <div className="flex-1 hidden md:flex space-x-8 text-[11px] uppercase tracking-[0.4em] font-bold text-kylin-ink/60">
            <a href="#shop" className="hover:text-kylin-gold transition-colors">Crystals</a>
            <a href="#frequency" className="hover:text-kylin-gold transition-colors">The Science</a>
            <a href="#journal" className="hover:text-kylin-gold transition-colors">Journal</a>
            <a href="#spa" className="hover:text-kylin-gold transition-colors">SPA Williamsburg</a>
          </div>

          <button 
            className="text-center group cursor-pointer focus-visible:ring-offset-8" 
            onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
            aria-label="Back to top"
          >
            <span className={`block text-3xl md:text-5xl font-serif tracking-tighter transition-all duration-500 ${
              scrolled ? 'scale-75 translate-y-2' : ''
            }`}>KylinMuse</span>
            <span className={`block text-[8px] uppercase tracking-[0.6em] font-bold text-kylin-gold transition-opacity duration-500 ${
              scrolled ? 'opacity-0' : 'opacity-100'
            }`} aria-hidden="true">Healing Arts • USA</span>
          </button>
          
          <div className="flex-1 flex justify-end items-center space-x-8">
            <button 
              className="hover:text-kylin-gold transition-colors"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open Search"
            >
              <Search className="h-5 w-5 stroke-1" aria-hidden="true" />
            </button>
            <button 
              className="relative hover:text-kylin-clay transition-colors"
              onClick={() => setIsWishlistOpen(true)}
              aria-label={`View Wishlist, ${wishlist.length} items`}
            >
              <Heart className={`h-5 w-5 stroke-1 ${wishlist.length > 0 ? 'fill-kylin-clay text-kylin-clay' : ''}`} aria-hidden="true" />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 text-[8px] font-bold bg-kylin-clay text-white w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button 
              className="relative hover:text-kylin-gold transition-colors"
              onClick={() => setIsCartOpen(true)}
              aria-label={`View Shopping Bag, ${cart.length} items`}
            >
              <ShoppingBag className="h-5 w-5 stroke-1" aria-hidden="true" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 text-[8px] font-bold bg-kylin-gold text-white w-4 h-4 rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open Navigation Menu"
            >
              <Menu className="h-6 w-6 stroke-1" aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>

      {/* Wishlist Sidebar */}
      <AnimatePresence>
        {isWishlistOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsWishlistOpen(false)}
              className="fixed inset-0 bg-kylin-ink/20 z-[110] backdrop-blur-md"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 35, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-full max-w-lg bg-kylin-cream z-[120] shadow-2xl flex flex-col border-l border-kylin-stone/50"
              role="dialog"
              aria-modal="true"
              aria-label="Wishlist Sidebar"
            >
              <div className="p-12 border-b border-kylin-stone/30 flex justify-between items-center bg-white/50">
                <h3 className="text-3xl font-serif text-kylin-gold">Saved Collection</h3>
                <button onClick={() => setIsWishlistOpen(false)} aria-label="Close Wishlist" className="hover:rotate-90 transition-transform duration-500">
                  <X className="h-6 w-6 stroke-1" aria-hidden="true" />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-12 space-y-10">
                {wishlist.length === 0 ? (
                  <div className="text-center py-32 space-y-6">
                    <Heart className="h-10 w-10 mx-auto text-kylin-clay/20" />
                    <p className="font-serif italic text-xl text-kylin-ink/40">Your collection is waiting for its muse. Save pieces that resonate.</p>
                  </div>
                ) : (
                  wishlist.map((item) => (
                    <div key={item.id} className="flex space-x-8 group items-center">
                      <div className="h-32 w-24 bg-kylin-stone/20 overflow-hidden shrink-0 rounded-xl shadow-sm border border-black/5">
                        <img 
                          src={getOptimizedUrl(item.image, 400)} 
                          alt={item.name} 
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                        />
                      </div>
                      <div className="flex-1 space-y-4">
                        <div className="flex justify-between items-start">
                          <h4 className="font-serif text-2xl text-kylin-gold leading-tight">{item.name}</h4>
                          <button 
                            onClick={() => toggleWishlist(item)}
                            className="text-kylin-clay hover:text-kylin-ink transition-colors"
                            aria-label={`Remove ${item.name} from wishlist`}
                          >
                            <X className="h-4 w-4 stroke-1" aria-hidden="true" />
                          </button>
                        </div>
                        <div className="flex justify-between items-center">
                          <p className="text-kylin-clay font-bold font-serif text-lg">${item.price}</p>
                          <button 
                            onClick={() => {
                              addToCart(item);
                              toggleWishlist(item);
                            }}
                            className="text-[10px] uppercase font-bold tracking-widest text-kylin-gold hover:text-kylin-clay transition-all border-b border-kylin-gold/20 hover:border-kylin-clay"
                          >
                            Move to Space
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="p-12 border-t border-kylin-stone/30 bg-white/50">
                <p className="text-[10px] text-center text-kylin-ink/40 uppercase tracking-[0.4em]">Personal Sanctuary Blueprint • USA</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-kylin-ink/20 z-[110] backdrop-blur-md"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 35, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-full max-w-lg bg-kylin-cream z-[120] shadow-2xl flex flex-col border-l border-kylin-stone/50"
              role="dialog"
              aria-modal="true"
              aria-label="Shopping Cart Selection"
            >
              <div className="p-12 border-b border-kylin-stone/30 flex justify-between items-center">
                <h3 className="text-3xl font-serif">Curated Selection</h3>
                <button 
                  onClick={() => setIsCartOpen(false)} 
                  className="hover:rotate-90 transition-transform duration-500"
                  aria-label="Close Shopping Cart"
                >
                  <X className="h-6 w-6 stroke-1" aria-hidden="true" />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-12 space-y-10">
                {cart.length === 0 ? (
                  <div className="text-center py-32 space-y-6">
                    <Sparkles className="h-10 w-10 mx-auto text-kylin-gold/40" />
                    <p className="font-serif italic text-xl text-kylin-ink/40">Your collection is currently untethered. Settle your space.</p>
                  </div>
                ) : (
                  cart.map((cartItem) => (
                    <div key={cartItem.id} className="flex space-x-8 group">
                      <div className="h-32 w-24 bg-kylin-stone/20 overflow-hidden shrink-0">
                        <img 
                          src={getOptimizedUrl(cartItem.product.image, 400)} 
                          alt={cartItem.product.name} 
                          loading="lazy"
                          className="w-full h-full object-cover grayscale-[0.2] transition-transform duration-700 group-hover:scale-105" 
                        />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex justify-between items-start">
                          <h4 className="font-serif text-xl leading-tight">{cartItem.product.name}</h4>
                          <button 
                            onClick={() => removeFromCart(cartItem.id)}
                            className="text-kylin-gold hover:text-kylin-ink transition-colors"
                            aria-label={`Remove ${cartItem.product.name} from cart`}
                          >
                            <X className="h-4 w-4 stroke-1" aria-hidden="true" />
                          </button>
                        </div>
                        <p className="text-kylin-gold font-serif text-lg">${cartItem.product.price}</p>
                        
                        {(cartItem.personalization?.engravingText || cartItem.personalization?.selectedInclusion) && (
                          <div className="pt-2 space-y-1">
                            {cartItem.personalization.engravingText && (
                              <p className="text-[9px] text-kylin-clay uppercase italic leading-none">Engraving: "{cartItem.personalization.engravingText}"</p>
                            )}
                            {cartItem.personalization.selectedInclusion && (
                              <p className="text-[9px] text-kylin-gold uppercase italic leading-none">Inclusion: {cartItem.personalization.selectedInclusion}</p>
                            )}
                          </div>
                        )}

                        <div className="pt-2">
                          <span className="text-[10px] text-kylin-ink/40 uppercase tracking-widest border border-kylin-ink/10 px-2 py-1">Vibration Confirmed</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="p-12 border-t border-kylin-stone/30 space-y-8 bg-white/50">
                <div className="flex justify-between items-center">
                  <span className="text-xs uppercase tracking-[0.3em] font-bold">Subtotal</span>
                  <span className="text-3xl font-serif text-kylin-gold">${cartTotal}</span>
                </div>
                <button className="w-full bg-kylin-ink text-white py-6 rounded-full font-bold uppercase tracking-[0.4em] text-[10px] hover:bg-kylin-gold transition-all duration-700 shadow-xl shadow-kylin-ink/10">
                  Continue to Alignment
                </button>
                <p className="text-[9px] text-center text-kylin-ink/40 uppercase tracking-[0.2em]">Exclusively Crafted in USA • Global Express Shipping</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-kylin-cream z-[200] overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Universal Search"
          >
            <div className="kylin-container py-20 min-h-screen flex flex-col">
              <div className="flex justify-between items-center mb-12">
                <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-kylin-gold">Universal Discovery</span>
                <button 
                  onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }}
                  className="bg-kylin-stone/20 p-4 rounded-full hover:bg-kylin-gold hover:text-white transition-all hover:rotate-90 duration-500"
                  aria-label="Close Search"
                >
                  <X className="h-6 w-6 stroke-1" />
                </button>
              </div>

              <div className="relative mb-20">
                <Search className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-8 text-kylin-gold/40 stroke-1" />
                <input 
                  autoFocus
                  type="text"
                  placeholder="SEARCH THE SANCTUARY..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-b-2 border-kylin-stone/30 py-8 pl-16 text-4xl md:text-6xl font-serif focus:outline-none focus:border-kylin-gold transition-colors placeholder:text-kylin-ink/5"
                />
              </div>

              <div className="flex-1 space-y-24 pb-20">
                {searchQuery.trim() === '' ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="space-y-6">
                      <p className="text-[10px] uppercase tracking-widest font-bold text-kylin-ink/20">Trending Rituals</p>
                      <ul className="space-y-4">
                        {['Pyramids', 'Crystal Bowls', 'Aether Sound', 'Schumann Resonance'].map(term => (
                          <li key={term}>
                            <button 
                              onClick={() => setSearchQuery(term)}
                              className="text-2xl font-serif italic text-kylin-gold hover:text-kylin-clay transition-colors"
                            >
                              {term}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
                    {/* Product Results */}
                    <div className="space-y-12">
                      <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-kylin-clay flex items-center">
                        <ShoppingBag className="h-3 w-3 mr-4" />
                        Artifacts ({searchResults.products.length})
                      </h4>
                      {searchResults.products.length === 0 ? (
                        <p className="text-serif italic text-kylin-ink/30">No artifacts matched your frequency.</p>
                      ) : (
                        <div className="space-y-6">
                          {searchResults.products.map(product => (
                            <button 
                              key={product.id}
                              onClick={() => { setSelectedProduct(product); setIsSearchOpen(false); setSearchQuery(''); }}
                              className="w-full flex items-center space-x-8 group text-left"
                            >
                              <div className="h-24 w-20 bg-kylin-stone/20 overflow-hidden shrink-0">
                                <img 
                                  src={getOptimizedUrl(product.image, 300)} 
                                  alt={product.name} 
                                  loading="lazy"
                                  className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700" 
                                />
                              </div>
                              <div className="space-y-1">
                                <h5 className="text-2xl font-serif text-kylin-ink group-hover:text-kylin-gold transition-colors">{product.name}</h5>
                                <p className="text-[10px] uppercase tracking-widest text-kylin-ink/40">{product.category} • ${product.price}</p>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Blog Results */}
                    <div className="space-y-12">
                      <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-kylin-clay flex items-center">
                        <BookOpen className="h-3 w-3 mr-4" />
                        Journal Stories ({searchResults.posts.length})
                      </h4>
                      {searchResults.posts.length === 0 ? (
                        <p className="text-serif italic text-kylin-ink/30">No narratives matched your frequency.</p>
                      ) : (
                        <div className="space-y-8">
                          {searchResults.posts.map(post => (
                            <button 
                              key={post.id}
                              onClick={() => { setSelectedPost(post); setIsSearchOpen(false); setSearchQuery(''); }}
                              className="w-full space-y-2 group text-left"
                            >
                              <p className="text-[9px] uppercase tracking-widest text-kylin-gold font-bold">{post.date}</p>
                              <h5 className="text-2xl font-serif italic text-kylin-ink group-hover:text-kylin-gold transition-colors">{post.title}</h5>
                              <p className="text-[11px] text-kylin-ink/40 line-clamp-1 italic">{post.excerpt}</p>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-kylin-ink/90 z-[150] backdrop-blur-md"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-sm bg-kylin-dusk z-[160] flex flex-col p-12 text-white"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Menu"
            >
              <div className="flex justify-end mb-20">
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Close Mobile Menu"
                >
                  <X className="h-8 w-8 stroke-1" aria-hidden="true" />
                </button>
              </div>
              
              <div className="space-y-12">
                {['Catalog', 'Aether', 'Journal', 'Sanctuary', 'Williamsburg', 'Contact'].map((item, idx) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase() === 'sanctuary' ? 'gallery' : item.toLowerCase()}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-4xl font-serif italic hover:text-kylin-gold transition-colors"
                  >
                    {item}
                  </motion.a>
                ))}
              </div>

              <div className="mt-auto space-y-8">
                <div className="h-px w-full bg-white/10" />
                <p className="text-[10px] uppercase tracking-[0.4em] text-white/40">KylinMuse Sanctuary • USA</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Hero: Immersive Video Narrative */}
      <section className="h-screen w-full relative overflow-hidden flex items-center justify-center bg-kylin-ink">
        <div className="absolute inset-0 z-0">
          <video 
            ref={videoRef}
            autoPlay 
            loop 
            muted 
            playsInline
            onTimeUpdate={(e) => {
              const video = e.currentTarget;
              setVideoProgress((video.currentTime / video.duration) * 100);
            }}
            className="w-full h-full object-cover opacity-80"
          >
            <source src={videos[0]?.url || ''} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-kylin-ink/60 via-kylin-cream/10 to-kylin-cream/5" />
        </div>

        {/* Video Controls Overlay */}
        <div className="absolute bottom-12 right-12 z-20 flex items-center space-x-6" aria-label="Background video controls">
          <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden relative" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(videoProgress)}>
            <motion.div 
              className="absolute left-0 top-0 h-full bg-kylin-gold"
              style={{ width: `${videoProgress}%` }}
            />
          </div>
          <button 
            onClick={() => {
              if (videoRef.current) {
                if (isVideoPlaying) {
                  videoRef.current.pause();
                } else {
                  videoRef.current.play();
                }
                setIsVideoPlaying(!isVideoPlaying);
              }
            }}
            aria-label={isVideoPlaying ? "Pause background video" : "Play background video"}
            className="p-4 bg-white/5 backdrop-blur-md rounded-full border border-white/10 text-white hover:bg-white/20 transition-all group"
          >
            {isVideoPlaying ? <Pause className="h-4 w-4 stroke-1" aria-hidden="true" /> : <Play className="h-4 w-4 stroke-1 fill-white" aria-hidden="true" />}
          </button>
        </div>

        <div className="relative z-10 text-center space-y-12 px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="space-y-8"
          >
            <motion.div 
              animate={{ opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="frequency-badge mb-8 mx-auto"
            >
              <span className="pulse-dot"></span>
              7.83HZ EARTH RESONANCE ENABLED
            </motion.div>
            <h1 className="text-7xl md:text-9xl font-serif text-white tracking-tighter leading-tight drop-shadow-2xl">
              Align with <br />
              <span className="italic font-normal">Virginia's Muse.</span>
            </h1>
            <p className="text-white/80 font-serif text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed italic">
              "Premium crystals and sound bowl healing integrated with Schumann resonance technology for Williamsburg's sanctuaries."
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex flex-col md:flex-row items-center justify-center gap-8"
          >
            <a href="#shop" className="kylin-button bg-kylin-gold text-white hover:bg-kylin-clay">
              Explore Collection
            </a>
            <a href="#story" className="text-white hover:text-kylin-gold transition-colors font-bold uppercase tracking-widest text-xs flex items-center space-x-2 group">
              <span>The Journey</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-2 transition-transform" />
            </a>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/30"
        >
          <ChevronRight className="h-8 w-8 rotate-90 stroke-1" />
        </motion.div>
      </section>

      {/* The Story: Narrative Section */}
      <section id="story" className="py-40 bg-white relative">
        <div className="absolute top-40 left-10 hidden xl:flex flex-col items-center space-y-12">
          <span className="kylin-vertical-text text-kylin-gold/40">The Awakening</span>
          <div className="h-40 w-px bg-kylin-gold/20" />
        </div>
        <div className="kylin-container">
          <div className="max-w-4xl mx-auto space-y-32 text-center">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="space-y-12"
            >
              <Quote className="h-12 w-12 mx-auto text-kylin-stone/50" />
              <h2 className="text-5xl md:text-7xl leading-tight">We were designed for <br /> harmonized living.</h2>
              <p className="text-editorial text-2xl md:text-3xl">
                But modern lives hum with invisible chaos. Electrosmog, digital noise, and the constant thrum of global connectivity have drifted us away from the Mother Frequency.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="grid md:grid-cols-2 gap-20 items-center text-left"
            >
              <div className="aspect-[3/4] bg-kylin-stone/10 rounded-full overflow-hidden">
                <img 
                  src={getOptimizedUrl("https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=1000", 1200)} 
                  alt="Story Visual" 
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-8">
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-kylin-gold">The Realignment</span>
                <h3 className="text-4xl md:text-5xl leading-snug">Every Cell is <br /> a Muse.</h3>
                <p className="text-kylin-ink/60 leading-relaxed text-lg">
                  At KylinMuse, we don't just create products; we engineer anchors. Our 7.83Hz Schumann generators and hand-hammered crystalline rituals are designed to re-anchor your biology into the Earth's natural rest state.
                </p>
                <div className="pt-6">
                  <a href="#frequency" className="inline-flex items-center space-x-4 group text-kylin-gold decoration-kylin-gold/20 underline underline-offset-8 decoration-2 hover:decoration-kylin-gold transition-all">
                    <span className="font-bold uppercase tracking-widest text-xs">Discover the Science</span>
                    <ChevronRight className="h-5 w-5 group-hover:translate-x-2 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Aether: Schumann Resonance Feature */}
      <section id="frequency" className="py-32 hero-pattern relative overflow-hidden border-y border-black/5">
        <div className="kylin-container grid md:grid-cols-2 gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="relative"
          >
            <SchumannVisualizer />
          </motion.div>

          <div className="space-y-12">
            <div className="space-y-6">
              <div className="frequency-badge">
                <span className="pulse-dot"></span>
                Biological Synchronization
              </div>
              <h2 className="text-5xl md:text-7xl leading-tight text-kylin-gold">The Rhythm <br /> of Nature.</h2>
              <p className="text-xl leading-relaxed text-kylin-ink/70">
                The Earth's heartbeat is a terrestrial fact. Our technology architecturalizes an electromagnetic environment designed for cellular tranquility and organic realignment.
              </p>
            </div>
            
            <div className="grid grid-cols-1 gap-10">
              <div className="flex space-x-6 items-start p-8 bg-white/40 rounded-3xl border border-black/5">
                <div className="w-10 h-px bg-kylin-clay mt-3 shrink-0" />
                <div className="space-y-2">
                  <h4 className="text-2xl italic text-kylin-gold">Deep Cellular Rest</h4>
                  <p className="text-sm text-kylin-ink/60 leading-relaxed">Syncing your rhythms to the terrestrial core facilitates a return to primal sleep cycles and rest states.</p>
                </div>
              </div>
            </div>

            <button className="kylin-button bg-kylin-clay text-white shadow-lg shadow-kylin-clay/20 flex items-center space-x-4">
              <span>Explore Frequencies</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Catalog: Visible Grid */}
      <section id="shop" className="bg-white border-y border-kylin-stone/30">
        <div className="grid md:grid-cols-4 border-l border-kylin-stone/30">
          <div className="p-16 border-r border-kylin-stone/30 flex flex-col justify-between space-y-12">
            <div className="space-y-6">
              <h2 className="text-5xl font-serif text-kylin-gold">The <br />Earth <br />Collection</h2>
              <p className="text-[10px] uppercase tracking-[0.5em] font-bold text-kylin-clay">Resonant Objects</p>
            </div>
          <div className="flex flex-col items-start space-y-6 text-[10px] uppercase tracking-[0.4em] font-bold" role="tablist" aria-label="Product Categories">
            {['all', 'frequency', 'crystal', 'bowl'].map(cat => (
              <button 
                key={cat} 
                onClick={() => setActiveCategory(cat as any)}
                role="tab"
                aria-selected={activeCategory === cat}
                className={`border-b-2 transition-all duration-300 pb-1 ${activeCategory === cat ? 'border-kylin-clay text-kylin-ink' : 'border-transparent text-kylin-ink/40 hover:text-kylin-ink hover:border-kylin-clay/20'}`}
              >
                {cat}
              </button>
            ))}
          </div>
          </div>

          <div className="col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  whileHover={{ scale: 1.01 }}
                  onClick={() => setSelectedProduct(product)}
                  className="p-16 border-r border-b border-kylin-stone/30 group cursor-pointer relative overflow-hidden bg-white hover:bg-white hover:shadow-[0_20px_100px_-20px_rgba(212,175,55,0.15)] hover:z-10 transition-all duration-700"
                  role="button"
                  aria-label={`View details for ${product.name}`}
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedProduct(product); } }}
                >
                  <div className="aspect-[3/4] mb-10 overflow-hidden relative rounded-2xl bg-kylin-stone/20">
                    <motion.img 
                      src={getOptimizedUrl(product.image, 800)} 
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0"
                      initial={{ scale: 1 }}
                      whileHover={{ scale: 1.15 }}
                      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <div className="absolute top-4 left-4 flex justify-between w-full pr-8">
                      <span className="bg-kylin-cream/90 text-kylin-clay text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Natural Origin</span>
                      <button 
                        onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }}
                        className={`bg-white/90 p-2 rounded-full shadow-sm hover:scale-110 transition-transform ${isInWishlist(product.id) ? 'text-kylin-clay' : 'text-kylin-ink/40'}`}
                        aria-label={isInWishlist(product.id) ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
                      >
                        <Heart className={`h-4 w-4 ${isInWishlist(product.id) ? 'fill-kylin-clay' : ''}`} aria-hidden="true" />
                      </button>
                    </div>
                    <div className="absolute inset-0 bg-kylin-gold/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                      <button 
                        onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                        className="w-full bg-kylin-gold text-white py-4 rounded font-bold text-[10px] uppercase tracking-widest hover:bg-kylin-clay"
                        aria-label={`Add ${product.name} to cart`}
                      >
                        Add to Selection
                      </button>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl font-serif text-kylin-gold">{product.name}</h3>
                    <div className="flex justify-between items-center border-t border-black/5 pt-4">
                      <div className="flex flex-col">
                        <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-kylin-ink/40">{product.category}</span>
                        {getAverageRating(product.id) > 0 && (
                          <div className="flex items-center space-x-1 mt-1">
                            <Star className="h-2 w-2 fill-kylin-gold text-kylin-gold" />
                            <span className="text-[8px] font-bold text-kylin-gold">{getAverageRating(product.id).toFixed(1)}</span>
                          </div>
                        )}
                      </div>
                      <span className="font-bold text-kylin-gold">${product.price}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* The Journal: Editorial Stories */}
      <section id="journal" className="py-40 bg-kylin-cream/50">
        <div className="kylin-container space-y-24">
          <div className="flex flex-col md:flex-row justify-between items-end gap-10">
            <div className="space-y-6 max-w-xl">
              <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-kylin-gold">The Journal</span>
              <h2 className="text-6xl md:text-8xl leading-tight">Muse <br /> Moments.</h2>
            </div>
            <p className="text-editorial max-w-sm">Deep dives into the frequency of living. Sourcing stories from our global artisans.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            {blogPosts.map((post, idx) => (
              <motion.div 
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer space-y-8"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-[80px] relative">
                  <img 
                    src={getOptimizedUrl(post.coverImage, 800)} 
                    alt={post.title} 
                    loading="lazy"
                    className="w-full h-full object-cover grayscale-[0.1] group-hover:scale-105 transition-transform duration-1000" 
                  />
                  <div className="absolute inset-0 bg-kylin-dusk/20 group-hover:bg-kylin-dusk/0 transition-colors" />
                </div>
                <div className="space-y-4 px-6 md:px-12">
                   <div className="flex items-center space-x-4 text-[10px] uppercase tracking-widest text-kylin-ink/40 font-bold">
                    <span>{post.date}</span>
                    <span className="h-px w-6 bg-kylin-gold/30" />
                    <span>{post.author}</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl group-hover:text-kylin-gold transition-colors">{post.title}</h3>
                  <p className="text-kylin-ink/60 leading-relaxed text-lg line-clamp-2 italic font-serif">{post.excerpt}</p>
                  <div className="pt-4">
                    <button 
                      onClick={() => setSelectedPost(post)}
                      className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest group border-b border-transparent hover:border-kylin-gold transition-all pb-1"
                    >
                      <span>Begin Reading</span>
                      <ChevronRight className="h-4 w-4 group-hover:translate-x-2 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Immersive Gallery: The Video Sanctuary */}
      <section id="gallery" className="py-40 bg-white">
        <div className="kylin-container space-y-24">
          <div className="text-center space-y-6 max-w-2xl mx-auto">
            <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-kylin-gold">Visual Sanctuary</span>
            <h2 className="text-5xl md:text-7xl">Observe the <br /> Harmonic.</h2>
            <p className="text-editorial">A collection of captured energy. Watch as frequency takes physical form through water, sand, and stone.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {videos.map((video, idx) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="group relative aspect-[9/16] md:aspect-[3/4] rounded-[60px] overflow-hidden bg-kylin-ink cursor-pointer"
              >
                <img 
                  src={getOptimizedUrl(video.thumbnail, 400)} 
                  alt={video.title} 
                  loading="lazy"
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    className="h-16 w-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 group-hover:bg-kylin-gold group-hover:border-kylin-gold transition-all duration-300"
                  >
                    <Play className="h-6 w-6 text-white fill-white" />
                  </motion.div>
                </div>
                <div className="absolute bottom-10 left-10 text-white translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-white/60 mb-2 block">Feature {idx + 1}</span>
                  <h4 className="text-2xl font-serif italic">{video.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials: Voices of the Muse */}
      <section className="py-40 bg-kylin-stone/5 border-y border-kylin-stone/20">
        <div className="kylin-container">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-20">
              <div className="flex justify-center text-kylin-gold">
                {[1, 2, 3, 4, 5].map(i => <Sparkles key={i} className="h-4 w-4 mx-1" />)}
              </div>
              
              <div className="text-center space-y-12">
                <Quote className="h-16 w-16 mx-auto text-kylin-gold/20" />
                <motion.p 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="text-4xl md:text-5xl font-serif leading-tight italic"
                >
                  "KylinMuse changed how I experience my home office. The 7.83Hz generator isn't just a device; it's a silent guardian that brings me back to center every single morning."
                </motion.p>
                <div className="space-y-2">
                  <p className="font-bold uppercase tracking-[0.4em] text-xs">Elena vandenberg</p>
                  <p className="text-[10px] text-kylin-ink/40 uppercase tracking-widest">Architect • Williamsburg, VA</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journal Post Detail Modal */}
      <AnimatePresence>
        {selectedPost && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
              className="fixed inset-0 bg-kylin-ink/80 z-[180] backdrop-blur-3xl"
            />
            <motion.div 
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="fixed bottom-0 left-0 right-0 top-12 bg-white z-[190] overflow-y-auto rounded-t-[80px]"
              role="dialog"
              aria-modal="true"
              aria-label={selectedPost.title}
            >
              <div className="sticky top-0 right-0 p-8 flex justify-end z-20">
                <button 
                  onClick={() => setSelectedPost(null)}
                  className="bg-kylin-cream p-4 rounded-full text-kylin-ink hover:bg-kylin-gold hover:text-white transition-all shadow-lg"
                  aria-label="Close Journal Post"
                >
                  <X className="h-8 w-8 stroke-1" aria-hidden="true" />
                </button>
              </div>

              <div className="max-w-4xl mx-auto px-6 pb-40 -mt-20">
                <div className="space-y-20">
                  <div className="space-y-12 text-center">
                    <div className="flex items-center justify-center space-x-4 text-[10px] uppercase tracking-[0.4em] font-bold text-kylin-gold">
                      <span>{selectedPost.date}</span>
                      <span className="h-px w-10 bg-kylin-gold/20" />
                      <span>{selectedPost.author}</span>
                    </div>
                    <h2 className="text-5xl md:text-8xl leading-tight italic">{selectedPost.title}</h2>
                    <p className="text-2xl md:text-3xl italic font-serif text-kylin-ink/50 leading-relaxed">
                      {selectedPost.excerpt}
                    </p>
                  </div>

                  <div className="aspect-[16/9] rounded-[80px] overflow-hidden">
                    <img 
                      src={getOptimizedUrl(selectedPost.coverImage, 1600)} 
                      loading="lazy"
                      className="w-full h-full object-cover" 
                    />
                  </div>

                  <div className="space-y-12 text-editorial text-xl md:text-2xl leading-relaxed prose prose-kylin mx-auto">
                    <p>
                      In the quiet hours of the dawn, when the modern world is yet to ignite its digital furnace, there is a pulse—a heartbeat that has remained unchanged for millions of years. This is the Schumann Resonance, the terrestrial heartbeat of 7.83Hz.
                    </p>
                    <p>
                      Our biological systems are not merely inhabitants of this planet; they are extensions of it. Every neuron, every cell has evolved in the presence of this frequency. Yet, today, we are draped in a heavy cloak of digital dissonance. Wi-fi, cellular signals, and the artificial hum of connectivity have muted our internal dialogue with the Earth.
                    </p>
                    <Quote className="h-12 w-12 text-kylin-gold/40 mx-auto" />
                    <p className="text-4xl italic text-center text-kylin-ink">"Silence is not the absence of sound, but the presence of vibration."</p>
                    <p>
                      To return to the muse is to reclaim this dialogue. Through the use of intentional anchoring artifacts—be they hand-hammered sound bowls tuned to the molecular stability of 432Hz or crystalline pyramids that refract the chaos—we create a sanctuary of neurological rest. This is the architecture of peace.
                    </p>
                  </div>

                  <div className="pt-20 border-t border-kylin-stone/30 flex flex-col md:flex-row justify-between items-center gap-12">
                    <div className="space-y-4">
                      <p className="text-[10px] uppercase tracking-widest font-bold text-kylin-ink/40">Share the Frequency</p>
                      <div className="flex items-center space-x-6">
                        <button onClick={() => handleShare(selectedPost.title, 'facebook')} aria-label="Share on Facebook">
                          <Facebook className="h-5 w-5 cursor-pointer hover:text-kylin-gold transition-colors" aria-hidden="true" />
                        </button>
                        <button onClick={() => handleShare(selectedPost.title, 'instagram')} aria-label="Copy Instagram Share Link">
                          <Instagram className="h-5 w-5 cursor-pointer hover:text-kylin-gold transition-colors" aria-hidden="true" />
                        </button>
                        <button onClick={() => handleShare(selectedPost.title, 'twitter')} aria-label="Share on Twitter">
                          <Twitter className="h-5 w-5 cursor-pointer hover:text-kylin-gold transition-colors" aria-hidden="true" />
                        </button>
                        <button 
                          onClick={() => handleShare(selectedPost.title, 'tiktok')}
                          className="hover:text-kylin-gold transition-colors flex items-center"
                          aria-label="Copy TikTok Share Link"
                        >
                          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.13-1.47V15.5c0 1.53-.45 3.06-1.35 4.27-.9 1.25-2.28 2.1-3.79 2.37-1.51.27-3.12.06-4.48-.68-1.36-.75-2.45-2-2.97-3.48-.52-1.48-.48-3.18.1-4.63.58-1.45 1.7-2.65 3.1-3.32 1.4-.67 3.04-.79 4.5-.34v4.13c-.88-.42-1.95-.36-2.77.17-.82.53-1.35 1.45-1.43 2.42-.08.97.43 1.95 1.25 2.47.82.52 1.9.52 2.72.03.82-.49 1.35-1.41 1.45-2.37.11-1.07.03-12.08.03-12.08z"/>
                          </svg>
                        </button>
                        {shareStatus && <span className="text-[10px] font-bold text-kylin-gold animate-pulse" role="status">{shareStatus}</span>}
                      </div>
                    </div>
                    <button 
                      onClick={() => setSelectedPost(null)}
                      className="kylin-button bg-kylin-ink text-white"
                    >
                      Return to Journal
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {selectedProduct && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-kylin-ink/60 z-[130] backdrop-blur-2xl"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:max-w-6xl md:w-full bg-kylin-cream z-[140] rounded-[60px] overflow-hidden shadow-2xl flex flex-col md:flex-row border border-kylin-stone/50"
              role="dialog"
              aria-modal="true"
              aria-label={`Product Details for ${selectedProduct.name}`}
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-8 right-8 z-10 bg-white/60 p-3 rounded-full hover:bg-white hover:rotate-90 transition-all duration-500"
                aria-label="Close Product Details"
              >
                <X className="h-6 w-6 stroke-1" aria-hidden="true" />
              </button>
              
              <div className="md:w-[55%] h-[40vh] md:h-auto overflow-hidden">
                <img 
                  src={getOptimizedUrl(selectedProduct.image, 1600)} 
                  alt={selectedProduct.name} 
                  loading="lazy"
                  className="w-full h-full object-cover scale-105" 
                />
              </div>
              
              <div className="md:w-[45%] p-12 md:p-20 space-y-10 overflow-y-auto bg-white/50">
                <div className="space-y-6">
                  <div className="flex justify-between items-start">
                    <span className="text-kylin-gold font-bold uppercase tracking-[0.4em] text-[10px] py-1 border-y border-kylin-gold/20 inline-block">{selectedProduct.category}</span>
                    <button 
                      onClick={() => toggleWishlist(selectedProduct)}
                      className={`p-3 rounded-full hover:bg-kylin-stone/20 transition-all ${isInWishlist(selectedProduct.id) ? 'text-kylin-clay' : 'text-kylin-ink/40'}`}
                    >
                      <Heart className={`h-6 w-6 ${isInWishlist(selectedProduct.id) ? 'fill-kylin-clay stroke-1' : 'stroke-1'}`} />
                    </button>
                  </div>
                  <h2 className="text-5xl md:text-6xl">{selectedProduct.name}</h2>
                  <div className="flex items-center space-x-6">
                    <p className="text-3xl text-kylin-ink/80 font-serif font-light">${selectedProduct.price} USD</p>
                    <span className="text-[10px] uppercase tracking-widest font-semibold bg-kylin-stone/30 px-3 py-1 rounded">Sourced Global • Refined USA</span>
                  </div>
                </div>
                
                <p className="text-editorial leading-relaxed text-xl">
                  {selectedProduct.description}
                </p>

                {selectedProduct.features && (
                  <div className="space-y-6 pt-6">
                    <h5 className="uppercase tracking-[0.3em] text-[10px] font-bold text-kylin-ink/60">Molecular Alignment</h5>
                    <ul className="grid grid-cols-1 gap-5">
                      {selectedProduct.features.map(f => (
                        <li key={f} className="flex items-center text-sm text-kylin-ink/70 group">
                          <span className="h-px w-6 bg-kylin-gold mr-4 transition-all duration-300 group-hover:w-12" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedProduct.personalizationOptions && (
                  <div className="pt-10 space-y-10 border-t border-kylin-stone/20">
                    <div className="flex items-center space-x-4">
                      <Sparkles className="h-4 w-4 text-kylin-gold animate-pulse" />
                      <h5 className="uppercase tracking-[0.4em] text-[10px] font-bold text-kylin-ink/60">Personalization Ritual</h5>
                    </div>
                    
                    {selectedProduct.personalizationOptions.inclusionOptions && (
                      <div className="space-y-6">
                        <div className="flex justify-between items-end">
                          <p className="text-[10px] uppercase tracking-widest font-bold text-kylin-ink/40">Crystal Inclusions</p>
                          {personalization.selectedInclusion && (
                            <motion.span 
                              initial={{ opacity: 0, x: 10 }}
                              animate={{ opacity: 1, x: 0 }}
                              className="text-[9px] text-kylin-gold font-bold uppercase tracking-widest"
                            >
                              Selected: {personalization.selectedInclusion}
                            </motion.span>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-4">
                          {selectedProduct.personalizationOptions.inclusionOptions.map(option => {
                            const getColor = (name: string) => {
                              if (name.includes('Rose')) return 'bg-pink-100/50';
                              if (name.includes('Amethyst')) return 'bg-purple-100/50';
                              return 'bg-slate-50/50';
                            };
                            const getBorder = (name: string) => {
                              if (name.includes('Rose')) return 'border-pink-200';
                              if (name.includes('Amethyst')) return 'border-purple-200';
                              return 'border-slate-200';
                            };
                            
                            return (
                              <button
                                key={option}
                                onClick={() => setPersonalization({ ...personalization, selectedInclusion: option })}
                                className={`group relative flex items-center space-x-3 px-6 py-4 rounded-3xl transition-all duration-500 border ${
                                  personalization.selectedInclusion === option 
                                  ? 'bg-white border-kylin-gold shadow-lg -translate-y-1' 
                                  : 'bg-transparent border-kylin-stone/30 hover:border-kylin-gold/50'
                                }`}
                                aria-label={`Select ${option} Inclusion`}
                                aria-pressed={personalization.selectedInclusion === option}
                              >
                                <div className={`w-3 h-3 rounded-full border ${getBorder(option)} ${getColor(option)} transition-transform group-hover:scale-125`} />
                                <span className="text-[10px] uppercase tracking-[0.2em] font-medium">{option}</span>
                                {personalization.selectedInclusion === option && (
                                  <motion.div 
                                    layoutId="ritual-glow"
                                    className="absolute inset-0 rounded-3xl ring-2 ring-kylin-gold/10 ring-offset-4 ring-offset-transparent pointer-events-none"
                                  />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {selectedProduct.personalizationOptions.allowEngraving && (
                      <div className="space-y-6">
                        <div className="flex justify-between items-end">
                          <p className="text-[10px] uppercase tracking-widest font-bold text-kylin-ink/40">Sacred Engraving</p>
                          <span className={`text-[9px] font-bold tracking-widest ${personalization.engravingText?.length === 20 ? 'text-kylin-clay' : 'text-kylin-ink/20'}`}>
                            {personalization.engravingText?.length || 0} / 20
                          </span>
                        </div>
                        <div className="relative group">
                          <input 
                            type="text"
                            maxLength={20}
                            placeholder="EX: HARMONY"
                            value={personalization.engravingText}
                            onChange={(e) => setPersonalization({ ...personalization, engravingText: e.target.value.toUpperCase() })}
                            className="w-full bg-white border border-kylin-stone/30 rounded-2xl px-6 py-5 text-[11px] uppercase tracking-[0.3em] font-medium focus:outline-none focus:border-kylin-gold focus:ring-4 focus:ring-kylin-gold/5 transition-all placeholder:text-kylin-ink/10"
                            aria-label="Enter custom engraving text"
                          />
                          <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-focus-within:opacity-40 transition-opacity">
                            <Quote className="h-4 w-4 text-kylin-gold" />
                          </div>
                        </div>
                        <p className="text-[8px] text-kylin-ink/30 uppercase tracking-widest leading-relaxed">
                          Your intention will be etched into the crystalline matrix using high-precision resonance tools.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                <div className="pt-10 space-y-6">
                  <button 
                    onClick={() => {
                      addToCart(selectedProduct, personalization);
                      setSelectedProduct(null);
                    }}
                    className="w-full kylin-button bg-kylin-ink text-white hover:bg-kylin-gold shadow-2xl shadow-kylin-ink/20 flex items-center justify-center space-x-4 h-20"
                  >
                    <span>Anchor into Space</span>
                    <ShoppingBag className="h-5 w-5 stroke-1" />
                  </button>
                  <p className="text-[9px] text-kylin-ink/30 italic text-center text-balance flex items-center justify-center space-x-2">
                    <Sparkles className="h-3 w-3" />
                    <span>7.83Hz Frequency Infusion Protocol Active</span>
                  </p>

                  <div className="pt-6 border-t border-kylin-stone/20">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-6">
                        <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-kylin-ink/40">Share</span>
                        <div className="flex space-x-5">
                          <button onClick={() => handleShare(selectedProduct.name, 'facebook')} aria-label="Share product on Facebook">
                            <Facebook className="h-4 w-4 cursor-pointer hover:text-kylin-gold transition-colors" aria-hidden="true" />
                          </button>
                          <button onClick={() => handleShare(selectedProduct.name, 'twitter')} aria-label="Share product on Twitter">
                            <Twitter className="h-4 w-4 cursor-pointer hover:text-kylin-gold transition-colors" aria-hidden="true" />
                          </button>
                          <button onClick={() => handleShare(selectedProduct.name, 'tiktok')} aria-label="Copy product share link for TikTok" className="hover:text-kylin-gold transition-colors">
                            <svg viewBox="0 0 24 24" className="h-3 w-3 fill-current" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                              <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.13-1.47V15.5c0 1.53-.45 3.06-1.35 4.27-.9 1.25-2.28 2.1-3.79 2.37-1.51.27-3.12.06-4.48-.68-1.36-.75-2.45-2-2.97-3.48-.52-1.48-.48-3.18.1-4.63.58-1.45 1.7-2.65 3.1-3.32 1.4-.67 3.04-.79 4.5-.34v4.13c-.88-.42-1.95-.36-2.77.17-.82.53-1.35 1.45-1.43 2.42-.08.97.43 1.95 1.25 2.47.82.52 1.9.52 2.72.03.82-.49 1.35-1.41 1.45-2.37.11-1.07.03-12.08.03-12.08z"/>
                            </svg>
                          </button>
                          <button onClick={() => handleShare(selectedProduct.name, 'instagram')} aria-label="Copy product share link for Instagram">
                            <Instagram className="h-4 w-4 cursor-pointer hover:text-kylin-gold transition-colors" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                      {shareStatus && <span className="text-[9px] font-bold text-kylin-gold animate-pulse" role="status">{shareStatus}</span>}
                    </div>
                  </div>

                  <div className="pt-10 space-y-12 border-t border-kylin-stone/20">
                    <div className="space-y-6">
                      <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-kylin-gold">Citizen Voices</h4>
                      <div className="space-y-8">
                        {getProductReviews(selectedProduct.id).length === 0 ? (
                          <p className="text-[11px] italic text-kylin-ink/40">No resonance shared yet. Be the first to anchor this piece.</p>
                        ) : (
                          getProductReviews(selectedProduct.id).map(review => (
                            <div key={review.id} className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-[10px] font-bold uppercase tracking-widest">{review.author}</span>
                                <div className="flex">
                                  {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`h-2.5 w-2.5 ${i < review.rating ? 'fill-kylin-gold text-kylin-gold' : 'text-kylin-ink/10'}`} />
                                  ))}
                                </div>
                              </div>
                              <p className="text-[13px] text-kylin-ink/60 leading-relaxed italic">"{review.comment}"</p>
                              <p className="text-[8px] uppercase tracking-widest text-kylin-ink/20">{review.date}</p>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    <div className="space-y-6 bg-kylin-stone/5 p-8 rounded-3xl">
                      <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-kylin-ink">Share Your resonance</h4>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <input 
                            type="text" 
                            placeholder="Your Name"
                            value={newReview.author}
                            onChange={(e) => setNewReview({...newReview, author: e.target.value})}
                            className="bg-white border border-kylin-stone/30 rounded-full px-5 py-3 text-[10px] uppercase tracking-widest focus:outline-none focus:border-kylin-gold transition-colors"
                          />
                          <div className="flex items-center space-x-2 bg-white border border-kylin-stone/30 rounded-full px-5 py-3" role="group" aria-label="Select Rating">
                            <span className="text-[9px] text-kylin-ink/40 uppercase tracking-widest mr-2">Rating</span>
                            <div className="flex">
                              {[1, 2, 3, 4, 5].map(star => (
                                <button key={star} onClick={() => setNewReview({...newReview, rating: star})} aria-label={`${star} out of 5 stars`}>
                                  <Star className={`h-3 w-3 ${star <= newReview.rating ? 'fill-kylin-gold text-kylin-gold' : 'text-kylin-ink/10'}`} aria-hidden="true" />
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                        <textarea 
                          placeholder="Your Feedback"
                          value={newReview.comment}
                          onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                          className="w-full bg-white border border-kylin-stone/30 rounded-3xl px-5 py-4 text-[10px] uppercase tracking-widest focus:outline-none focus:border-kylin-gold transition-colors min-h-[100px] resize-none"
                        />
                        <button 
                          onClick={() => addReview(selectedProduct.id)}
                          className="w-full bg-kylin-ink text-white py-4 rounded-full font-bold text-[10px] uppercase tracking-[0.4em] hover:bg-kylin-gold transition-all"
                        >
                          Anchor Review
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spa: Minimal Sanctuary Section */}
      <section id="spa" className="py-40 bg-white">
        <div className="kylin-container">
          <div className="flex flex-col md:flex-row gap-20 items-center">
            <div className="md:w-1/2 space-y-12">
              <div className="space-y-6">
                <span className="uppercase tracking-[0.5em] text-[10px] font-bold text-kylin-clay">Exclusive Service</span>
                <h2 className="text-6xl md:text-8xl text-kylin-gold">The Ritual <br />Room.</h2>
                <p className="text-xl leading-relaxed text-kylin-ink/70 italic">
                  Experience crystal sound therapy and biological realignment at our flagship sanctuary in Williamsburg, Virginia.
                </p>
              </div>

              <div className="space-y-8 bg-kylin-gold p-12 rounded-[40px] text-white">
                <span className="text-[10px] uppercase tracking-[0.5em] opacity-70">Sanctuary Offerings</span>
                {services.map((service) => (
                  <div key={service.id} className="group border-b border-white/20 pb-8 last:border-0 lowercase first-letter:uppercase">
                    <div className="flex justify-between items-end mb-4">
                      <h4 className="text-2xl font-serif lowercase first-letter:uppercase">{service.name}</h4>
                      <span className="font-bold text-xl">${service.price}</span>
                    </div>
                    <div className="flex items-center text-[10px] uppercase tracking-widest opacity-60 font-bold">
                      <span className="mr-6">{service.duration} Minutes</span>
                      <span className="flex items-center"><MapPin className="h-3 w-3 mr-1" /> Williamsburg Sanctuary</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-8">
                {bookingStatus === 'success' ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-8 border border-kylin-stone bg-kylin-cream flex items-center space-x-6 rounded-3xl"
                  >
                    <div className="h-12 w-12 rounded-full border border-kylin-clay flex items-center justify-center">
                      <Sparkles className="text-kylin-clay" />
                    </div>
                    <div className="space-y-1">
                      <h5 className="font-bold uppercase tracking-widest text-xs text-kylin-clay">Alignment Scheduled</h5>
                      <p className="text-xs text-kylin-ink/50 leading-relaxed italic">Your resonant ritual is being architecturalized.</p>
                    </div>
                  </motion.div>
                ) : (
                  <button 
                    onClick={handleBook}
                    className="kylin-button bg-kylin-clay text-white shadow-xl shadow-kylin-clay/30"
                  >
                    Book an Appointment
                  </button>
                )}
              </div>
            </div>

            <div className="md:w-1/2 relative">
               <div className="aspect-[4/5] rounded-[100px] md:rounded-[200px] overflow-hidden">
                <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1200" alt="Spa Ritual" className="w-full h-full object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-1000" />
               </div>
               <div className="absolute -bottom-10 -right-10 bg-white p-12 rounded-[50px] shadow-2xl max-w-sm border border-black/5">
                  <p className="font-serif italic text-xl leading-relaxed text-kylin-gold mb-6">
                    "A restoration so profound, it feels as if the Earth itself is breathing under my skin."
                  </p>
                  <p className="text-[10px] uppercase font-bold tracking-[0.4em] text-kylin-clay">Ethereal Living Magazine</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer: Systematic Refinement */}
      <footer id="about" role="contentinfo" className="bg-kylin-ink text-white pt-40 pb-20 relative overflow-hidden">
        {/* Newsletter Section */}
        <div className="kylin-container mb-40 relative z-10">
          <div className="max-w-4xl mx-auto border border-white/10 rounded-[60px] p-16 md:p-24 space-y-12 bg-white/5 backdrop-blur-sm shadow-2xl">
            <div className="text-center space-y-4">
              <span className="text-[10px] uppercase tracking-[0.5em] text-kylin-clay font-bold">The Muse Dispatch</span>
              <h2 className="text-5xl md:text-6xl text-white">Deepen the Connection.</h2>
              <p className="text-white/40 max-w-md mx-auto italic font-serif text-lg leading-relaxed">Monthly rituals, frequency science blueprints, and exclusive sanctuary collections.</p>
            </div>
            <form className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()} aria-label="Newsletter Signup">
              <input 
                type="email" 
                placeholder="Enter your email sanctuary" 
                aria-label="Email address for newsletter"
                className="flex-1 bg-transparent border-b border-white/20 py-4 px-2 focus:outline-none focus:border-kylin-gold transition-colors text-lg italic font-serif text-white placeholder:text-white/20"
              />
              <button className="kylin-button bg-kylin-clay text-white hover:opacity-90 mt-4 md:mt-0 px-12 rounded">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none overflow-hidden">
          <span className="text-[30vw] font-serif absolute -bottom-1/4 -right-1/4 whitespace-nowrap">KYLINMUSE</span>
        </div>

        <div className="kylin-container relative z-10 grid md:grid-cols-4 gap-20">
          <div className="col-span-2 space-y-12">
            <h5 className="text-4xl font-serif italic max-w-sm leading-tight text-white/90">
              Sourcing the rare. <br /> Balancing the modern. <br /> Anchoring the spirit.
            </h5>
            <div className="space-y-8 max-w-md">
              <p className="text-white/40 leading-relaxed text-sm">
                KylinMuse is USA's premier sanctuary for energy healing, master sound bowls, and hand-curated crystals. Designed for modern muses, spas, and massage practices seeking 7.83Hz biological synchronization. Visit our physical space in Williamsburg, Virginia.
              </p>
              <div className="flex space-x-10 text-white/30">
                <button aria-label="Visit our Instagram" className="hover:text-kylin-gold transition-colors">
                  <Instagram className="h-5 w-5" aria-hidden="true" />
                </button>
                <button aria-label="Visit our Facebook" className="hover:text-kylin-gold transition-colors">
                  <Facebook className="h-5 w-5" aria-hidden="true" />
                </button>
                <button aria-label="Visit our Twitter" className="hover:text-kylin-gold transition-colors">
                  <Twitter className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-10">
            <h6 className="text-[10px] font-bold uppercase tracking-[0.5em] text-kylin-gold">The Order</h6>
            <ul className="space-y-5 text-[10px] uppercase tracking-[0.3em] font-medium text-white/50">
              <li className="hover:text-white transition-colors cursor-pointer">Crystalline Pyramids</li>
              <li className="hover:text-white transition-colors cursor-pointer">7.83Hz Generative Tech</li>
              <li className="hover:text-white transition-colors cursor-pointer">Master Hammered Bowls</li>
              <li className="hover:text-white transition-colors cursor-pointer">Geometric Aura Clusters</li>
            </ul>
          </div>

          <div className="space-y-10">
            <h6 className="text-[10px] font-bold uppercase tracking-[0.5em] text-kylin-gold">Protocol</h6>
            <ul className="space-y-5 text-[10px] uppercase tracking-[0.3em] font-medium text-white/50">
              <li className="hover:text-white transition-colors cursor-pointer">Sourcing Ethics</li>
              <li className="hover:text-white transition-colors cursor-pointer">Shipping Alignment</li>
              <li className="hover:text-white transition-colors cursor-pointer">Frequency Warranty</li>
              <li className="hover:text-white transition-colors cursor-pointer">Contact High Arts</li>
            </ul>
          </div>
        </div>

        <div className="kylin-container mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[8px] uppercase tracking-[0.4em] text-white/20">
          <p>© 2026 KylinMuse Inc. • USA Crafted • Global Treasures</p>
          <div className="flex space-x-10 mt-6 md:mt-0">
             <span className="hover:text-white transition-colors cursor-pointer">Sustainability</span>
             <span className="hover:text-white transition-colors cursor-pointer">Geometric Privacy</span>
             <span className="hover:text-white transition-colors cursor-pointer">Ritual Terms</span>
             <button 
              onClick={() => setIsAdminOpen(true)}
              className="hover:text-kylin-gold transition-colors cursor-pointer"
             >
              Registry Admin
             </button>
          </div>
        </div>
        
        <AdminPortal 
          isOpen={isAdminOpen}
          onClose={() => setIsAdminOpen(false)}
          products={products}
          onUpdateProducts={updateProducts}
          services={services}
          onUpdateServices={updateServices}
          blogPosts={blogPosts}
          onUpdateBlogPosts={updateBlogPosts}
          videos={videos}
          onUpdateVideos={updateVideos}
          onResetToDefaults={resetAll}
        />
      </footer>
    </div>
  );
}
