import React, { useState, useMemo, useEffect } from 'react';
import { 
  Coffee as CoffeeIcon, 
  Search, 
  ShoppingCart, 
  Menu as MenuIcon, 
  X, 
  ChevronRight, 
  Star, 
  MapPin, 
  Phone, 
  Clock, 
  Instagram, 
  Zap, 
  Plus, 
  Minus, 
  Trash2, 
  QrCode, 
  CheckCircle2, 
  Timer, 
  CreditCard, 
  Volume2, 
  VolumeX, 
  MessageCircle,
  Settings,
  ClipboardList,
  User,
  Gift,
  Hash,
  TrendingUp,
  Users,
  DollarSign,
  LayoutDashboard,
  History,
  Settings as SettingsIcon,
  Bell,
  Power,
  ChefHat,
  Smartphone,
  CreditCard as PaytmIcon,
  Wallet,
  Zap as PostpaidIcon,
  Clock3,
  Package,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'motion/react';
import { QRCodeSVG } from 'qrcode.react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import confetti from 'canvas-confetti';
import { MENU_DATA, GALLERY_IMAGES, REVIEWS, CAFE_INFO, MenuItem } from './constants';

// --- Components ---

const ScratchCard = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [isScratched, setIsScratched] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);

  if (!isOpen) return null;

  const handleScratch = () => {
    if (!isScratched) {
      setIsScratched(true);
      setTimeout(() => {
        setIsRevealed(true);
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#C5A059', '#FFFFFF', '#000000']
        });
      }, 1000);
    }
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative w-full max-w-sm aspect-square bg-zinc-900 rounded-[40px] border border-white/10 shadow-2xl overflow-hidden p-8 flex flex-col items-center justify-center text-center"
      >
        <button onClick={onClose} className="absolute top-6 right-6 text-white/20 hover:text-white transition-colors z-20">
          <X size={24} />
        </button>
        <div className="absolute inset-0 bg-gradient-to-br from-coffee-gold/20 to-transparent z-0" />
        
        {!isRevealed ? (
          <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
            <div className="w-24 h-24 bg-coffee-gold/10 rounded-full flex items-center justify-center text-coffee-gold mb-6">
              <Gift size={48} />
            </div>
            <h3 className="text-2xl font-serif text-white mb-2">You've Unlocked a Surprise!</h3>
            <p className="text-white/40 text-sm mb-8 italic">Scratch to reveal your exclusive reward.</p>
            
            <motion.div 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleScratch}
              className="relative w-full aspect-video bg-zinc-800 rounded-3xl border-2 border-dashed border-coffee-gold/30 cursor-pointer overflow-hidden group"
            >
              <div className="absolute inset-0 bg-zinc-800 flex items-center justify-center">
                <span className="text-coffee-gold font-black text-xs uppercase tracking-[0.3em] group-hover:scale-110 transition-transform">Scratch Here</span>
              </div>
              {isScratched && (
                <motion.div 
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ duration: 1 }}
                  className="absolute inset-0 bg-coffee-gold z-20"
                />
              )}
            </motion.div>
          </div>
        ) : (
          <div className="relative z-10">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="space-y-6"
            >
              <h3 className="text-3xl font-serif text-white">Congratulations!</h3>
              <div className="bg-coffee-gold/10 border border-coffee-gold/20 p-6 rounded-3xl">
                <span className="text-coffee-gold uppercase tracking-[0.5em] text-[10px] font-black block mb-2">Your Coupon Code</span>
                <span className="text-4xl font-black text-white tracking-tighter">COFFEE10</span>
              </div>
              <p className="text-white/60 text-sm italic">Get 10% OFF on your next visit!</p>
              <button 
                onClick={onClose}
                className="w-full bg-coffee-gold text-coffee-espresso py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white transition-all shadow-xl"
              >
                Claim Reward
              </button>
            </motion.div>
          </div>
        )}
      </motion.div>
    </div>
  );
};

const QuickPay = ({ cart, tableNumber, openPayment }: { cart: any[], tableNumber: string | null, openPayment: () => void }) => {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  if (cart.length === 0) return null;

  return (
    <motion.div 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-6 left-6 right-6 md:left-auto md:right-12 md:w-96 z-50 md:bottom-12"
    >
      <div className="bg-zinc-900/90 backdrop-blur-2xl border border-white/10 rounded-[32px] p-6 shadow-2xl flex items-center justify-between gap-6">
        <div className="flex flex-col">
          <span className="text-[8px] uppercase tracking-[0.3em] text-white/40 font-black mb-1">Quick Pay</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-white">₹{total}</span>
            {tableNumber && <span className="text-[10px] text-coffee-gold font-bold italic">Table {tableNumber}</span>}
          </div>
        </div>
        <button 
          onClick={openPayment}
          className="bg-coffee-gold text-coffee-espresso px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-white transition-all flex items-center gap-2 shadow-lg"
        >
          Pay Now <ArrowRight size={14} />
        </button>
      </div>
    </motion.div>
  );
};

const LoyaltyProgressBar = ({ cart }: { cart: any[] }) => {
  const totalSpent = useMemo(() => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0), [cart]);
  const points = Math.floor(totalSpent / 100);
  const progress = (points % 10) * 10;

  if (totalSpent === 0) return null;

  return (
    <div className="fixed top-24 right-6 z-50 hidden md:block">
      <div className="bg-zinc-900/80 backdrop-blur-xl border border-white/5 rounded-3xl p-4 w-64 shadow-2xl">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Star size={14} className="text-coffee-gold" fill="currentColor" />
            <span className="text-[10px] uppercase tracking-widest font-black text-white">Loyalty Points</span>
          </div>
          <span className="text-coffee-gold font-black text-sm">{points}</span>
        </div>
        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mb-2">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-coffee-gold shadow-[0_0_10px_rgba(197,160,89,0.5)]"
          />
        </div>
        <p className="text-[8px] text-white/30 italic">Earn {10 - (points % 10)} more points for a free coffee!</p>
      </div>
    </div>
  );
};

const Navbar = ({ cartCount, onOpenCart, onOpenAdmin, setIsLoyaltyOpen, setIsSubscriptionOpen }: { cartCount: number, onOpenCart: () => void, onOpenAdmin: () => void, setIsLoyaltyOpen: (open: boolean) => void, setIsSubscriptionOpen: (open: boolean) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'Passes', onClick: () => setIsSubscriptionOpen(true) },
    { name: 'Experience', href: '#experience' },
    { name: 'Gallery', href: '#gallery' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-black/80 backdrop-blur-2xl py-4 border-b border-white/5' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <div className="w-12 h-12 bg-coffee-gold rounded-2xl flex items-center justify-center text-coffee-espresso group-hover:rotate-12 transition-transform duration-500 shadow-[0_0_30px_rgba(197,160,89,0.3)]">
            <CoffeeIcon size={24} />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-serif font-black tracking-tighter text-white leading-none">AROMA</span>
            <span className="text-[8px] uppercase tracking-[0.4em] text-coffee-gold font-bold">Espresso Bar</span>
          </div>
        </motion.div>

        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={link.onClick}
              className="text-[10px] uppercase tracking-[0.3em] font-black text-white/60 hover:text-coffee-gold transition-colors relative group cursor-pointer"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-coffee-gold transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <button 
            onClick={() => setIsLoyaltyOpen(true)}
            className="text-white/40 hover:text-coffee-gold transition-colors flex items-center gap-2 group"
          >
            <Gift size={20} />
            <span className="hidden lg:block text-[8px] uppercase tracking-widest font-black">Rewards</span>
          </button>
          <button onClick={onOpenAdmin} className="text-white/40 hover:text-coffee-gold transition-colors">
            <Settings size={20} />
          </button>
          <button 
            onClick={onOpenCart}
            className="relative p-3 bg-white/5 border border-white/10 rounded-2xl text-white hover:bg-coffee-gold hover:text-coffee-espresso transition-all group"
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-6 h-6 bg-coffee-gold text-coffee-espresso text-[10px] font-black rounded-full flex items-center justify-center border-2 border-black group-hover:bg-white">
                {cartCount}
              </span>
            )}
          </button>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-3 text-white"
          >
            {isMobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-3xl border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 py-12 flex flex-col gap-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => {
                    if (link.onClick) link.onClick();
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-2xl font-serif text-white hover:text-coffee-gold transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
        <img 
          src="https://images.unsplash.com/photo-1497933321188-941f9ad36b12?q=80&w=2069&auto=format&fit=crop" 
          alt="High-end Cafe" 
          className="w-full h-full object-cover opacity-60" 
          referrerPolicy="no-referrer" 
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-20 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="flex items-center gap-4 text-coffee-gold mb-8">
            <div className="h-[1px] w-16 bg-coffee-gold" />
            <span className="uppercase tracking-[0.5em] text-[10px] font-black">Rajpura's Finest Coffee</span>
          </div>
          <h1 className="text-5xl md:text-[120px] font-serif leading-[0.85] md:leading-[0.75] mb-10 text-white tracking-tighter">
            The <br />
            <span className="italic text-coffee-gold">Aroma</span> <br />
            Experience
          </h1>
          <p className="text-xl text-white/50 max-w-md mb-12 leading-relaxed font-light italic">
            "Where every bean tells a story of luxury and handcrafted perfection."
          </p>
          <div className="flex flex-wrap gap-6">
            <a href="#menu" className="bg-coffee-gold text-coffee-espresso px-14 py-6 rounded-full font-black text-[10px] uppercase tracking-[0.2em] hover:bg-white transition-all flex items-center gap-3 shadow-[0_20px_50px_rgba(197,160,89,0.3)]">
              Explore Menu <ChevronRight size={16} />
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative hidden md:block"
        >
          <div className="relative z-10">
            <img 
              src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1974&auto=format&fit=crop" 
              alt="Floating Coffee Cup" 
              className="w-full h-auto rounded-[100px] shadow-[0_50px_100px_rgba(0,0,0,0.5)] border border-white/10"
              referrerPolicy="no-referrer"
            />
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 bg-coffee-gold text-coffee-espresso p-8 rounded-full shadow-2xl border-8 border-black"
            >
              <Star size={40} fill="currentColor" />
            </motion.div>
          </div>
          <div className="absolute -inset-20 bg-coffee-gold/10 blur-[120px] rounded-full z-0" />
        </motion.div>
      </div>
    </section>
  );
};

const Menu = ({ items, categories, activeCategory, setActiveCategory, searchQuery, setSearchQuery, onAdd, onCustomize }: any) => {
  return (
    <section id="menu" className="py-32 bg-white dark:bg-black transition-colors duration-700">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20">
          <div>
            <span className="text-coffee-gold uppercase tracking-[0.4em] text-[10px] font-black mb-6 block text-center md:text-left">Our Collection</span>
            <h2 className="text-5xl md:text-8xl font-serif text-coffee-espresso dark:text-white leading-none text-center md:text-left">The Menu</h2>
          </div>
          
          <div className="flex flex-col gap-6 w-full md:w-auto">
            <div className="relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-coffee-espresso/30 dark:text-white/30 group-focus-within:text-coffee-gold transition-colors" size={20} />
              <input 
                type="text" 
                placeholder="Search your craving..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-coffee-espresso/5 dark:bg-white/5 border border-coffee-espresso/10 dark:border-white/10 rounded-full py-5 pl-16 pr-8 w-full md:w-96 text-coffee-espresso dark:text-white focus:outline-none focus:border-coffee-gold transition-all font-light italic"
              />
            </div>
            
            <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
              {categories.map((cat: string) => (
                <button 
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-8 py-3 rounded-full text-[10px] uppercase tracking-widest font-black transition-all whitespace-nowrap ${activeCategory === cat ? 'bg-coffee-gold text-coffee-espresso shadow-lg' : 'bg-coffee-espresso/5 dark:bg-white/5 text-coffee-espresso/60 dark:text-white/60 hover:bg-coffee-espresso/10 dark:hover:bg-white/10'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {items.map((item: MenuItem) => (
              <motion.div 
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative bg-white dark:bg-zinc-900/50 rounded-[40px] p-6 border border-coffee-espresso/5 dark:border-white/5 hover:border-coffee-gold/30 transition-all duration-500 hover:shadow-2xl overflow-hidden"
              >
                <div className="relative aspect-square rounded-[30px] overflow-hidden mb-8">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    {item.isOutOfStock && (
                      <span className="bg-red-500 text-white text-[8px] px-3 py-1 rounded-full uppercase tracking-widest font-black shadow-lg">
                        Out of Stock
                      </span>
                    )}
                    {item.isVeg !== undefined && (
                      <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center ${item.isVeg ? 'border-green-500' : 'border-red-500'}`}>
                        <div className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
                      </div>
                    )}
                    {item.calories && (
                      <span className="bg-black/50 backdrop-blur-md text-white text-[8px] px-2 py-1 rounded-full uppercase tracking-widest font-bold">
                        {item.calories}
                      </span>
                    )}
                  </div>

                  <button 
                    disabled={item.isOutOfStock}
                    onClick={() => {
                      if (item.category === 'Hot Coffee' || item.category === 'Cold Coffee') {
                        onCustomize(item);
                      } else {
                        onAdd(item);
                      }
                    }}
                    className={`absolute bottom-6 right-6 w-14 h-14 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 shadow-2xl ${item.isOutOfStock ? 'bg-zinc-800 text-white/20 cursor-not-allowed' : 'bg-coffee-gold text-coffee-espresso hover:bg-white'}`}
                  >
                    <Zap size={24} />
                  </button>
                </div>

                <div className="px-2">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-serif text-coffee-espresso dark:text-white group-hover:text-coffee-gold transition-colors">{item.name}</h3>
                    <span className="text-xl font-black text-coffee-gold">₹{item.price}</span>
                  </div>
                  <p className="text-coffee-espresso/40 dark:text-white/40 text-sm font-light leading-relaxed mb-8 line-clamp-2 italic">
                    {item.description || "A masterfully crafted blend of premium ingredients, designed to elevate your senses."}
                  </p>
                  
                  <button 
                    disabled={item.isOutOfStock}
                    onClick={() => {
                      if (item.category === 'Hot Coffee' || item.category === 'Cold Coffee') {
                        onCustomize(item);
                      } else {
                        onAdd(item);
                      }
                    }}
                    className={`w-full py-4 rounded-2xl border text-[10px] uppercase tracking-[0.2em] font-black transition-all ${item.isOutOfStock ? 'border-white/5 text-white/10 cursor-not-allowed' : 'border-coffee-espresso/10 dark:border-white/10 text-coffee-espresso dark:text-white hover:bg-coffee-gold hover:text-coffee-espresso hover:border-coffee-gold'}`}
                  >
                    {item.isOutOfStock ? 'Unavailable' : (item.category === 'Hot Coffee' || item.category === 'Cold Coffee' ? 'Customize & Add' : 'Add to Cart')}
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

// --- Main App Logic ---

export default function App() {
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<any[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [isSoundPlaying, setIsSoundPlaying] = useState(false);
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [isLoyaltyOpen, setIsLoyaltyOpen] = useState(false);
  const [isSubscriptionOpen, setIsSubscriptionOpen] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);
  const [isStoreOpen, setIsStoreOpen] = useState(true);
  const [tableNumber, setTableNumber] = useState<string | null>(null);
  const [showScratchCard, setShowScratchCard] = useState(false);
  const [lastOrder, setLastOrder] = useState<any>(null);

  useEffect(() => {
    // Detect table number from URL (e.g., ?table=5)
    const params = new URLSearchParams(window.location.search);
    const table = params.get('table');
    if (table) setTableNumber(table);
    
    setTimeout(() => setLoading(false), 2000);
  }, []);

  const playNotificationSound = () => {
    const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
    audio.play().catch(e => console.log("Audio play failed:", e));
  };

  const handleOrderComplete = (order: any) => {
    setOrders(prev => [order, ...prev]);
    setLastOrder(order);
    setCart([]);
    setIsPaymentModalOpen(false);
    setActiveOrderId(order.id);
    setIsTrackingOpen(true);
    setShowScratchCard(true);
    playNotificationSound();
  };

  const categories = useMemo(() => ['All', ...Array.from(new Set(MENU_DATA.map(item => item.category)))], []);

  const filteredItems = useMemo(() => {
    return MENU_DATA.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const addToCart = (item: any) => {
    setCart(prev => {
      const customizationKey = item.customizations ? JSON.stringify(item.customizations) : '';
      const existing = prev.find(i => i.id === item.id && (JSON.stringify(i.customizations || {}) === customizationKey));
      
      if (existing) {
        return prev.map(i => (i.id === item.id && JSON.stringify(i.customizations || {}) === customizationKey) 
          ? { ...i, quantity: i.quantity + 1 } 
          : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string, customizations?: any) => {
    setCart(prev => prev.filter(i => !(i.id === id && JSON.stringify(i.customizations || {}) === JSON.stringify(customizations || {}))));
  };

  const updateQuantity = (id: string, delta: number, customizations?: any) => {
    setCart(prev => prev.map(i => {
      if (i.id === id && JSON.stringify(i.customizations || {}) === JSON.stringify(customizations || {})) {
        const newQty = Math.max(1, i.quantity + delta);
        return { ...i, quantity: newQty };
      }
      return i;
    }));
  };

  const updateOrderStatus = (orderId: string, status: string) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-[100]">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-24 h-24 border-t-4 border-coffee-gold rounded-full mb-8 shadow-[0_0_50px_rgba(197,160,89,0.5)]"
        />
        <span className="text-coffee-gold font-serif text-2xl animate-pulse tracking-widest uppercase">Brewing Perfection...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black selection:bg-coffee-gold selection:text-coffee-espresso">
      <Navbar 
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        setIsLoyaltyOpen={setIsLoyaltyOpen}
        setIsSubscriptionOpen={setIsSubscriptionOpen}
      />

      <Hero />

      <Menu 
        items={filteredItems}
        categories={categories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onAdd={addToCart}
        onCustomize={setCustomizingItem}
      />

      {/* Experience Section */}
      <section id="experience" className="py-32 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-coffee-gold uppercase tracking-[0.4em] text-[10px] font-black mb-6 block">Smart Ordering</span>
            <h2 className="text-4xl md:text-7xl font-serif text-white mb-8">Experience Coffee Without the Queue</h2>
            <p className="text-white/40 text-lg md:text-xl font-light italic">Smart, Swift, and Seamless Ordering in 3 Simple Steps.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { title: "Browse & Pick", desc: "Scan the digital menu or browse our premium collection online. Customize your brew—from extra foam to sugar-free syrups.", icon: <Search size={32} /> },
              { title: "Scan & Pay via Paytm", desc: "Tap the 'Pay Now' button to reveal our Secure QR. Simply scan using your Paytm app and complete the transaction.", icon: <QrCode size={32} /> },
              { title: "Your Order is Brewing!", desc: "Once paid, show your digital receipt at the counter. Our baristas will notify you as soon as your handcrafted cup is ready.", icon: <CoffeeIcon size={32} /> }
            ].map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                className="relative group bg-white/5 p-12 rounded-[60px] border border-white/5 hover:border-coffee-gold/30 transition-all duration-500"
              >
                <div className="mb-8 w-20 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-coffee-gold group-hover:bg-coffee-gold group-hover:text-coffee-espresso transition-all duration-500">
                  {step.icon}
                </div>
                <span className="text-coffee-gold font-mono text-sm font-bold mb-4 block">Step 0{idx + 1}</span>
                <h4 className="text-3xl font-serif text-white mb-6">{step.title}</h4>
                <p className="text-white/40 leading-relaxed italic">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-32 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-20 gap-8">
            <div className="text-center md:text-left">
              <span className="text-coffee-gold uppercase tracking-[0.4em] text-[10px] font-black mb-6 block">Visual Journey</span>
              <h2 className="text-5xl md:text-8xl font-serif text-coffee-espresso dark:text-white leading-none">The Gallery</h2>
            </div>
            <a 
              href={CAFE_INFO.instagram} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-coffee-gold font-black text-[10px] uppercase tracking-widest hover:text-white transition-colors"
            >
              Follow @aroma <Instagram size={16} />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {GALLERY_IMAGES.map((img, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 0.98 }}
                className={`relative overflow-hidden rounded-[40px] ${idx % 3 === 0 ? 'aspect-[3/4] md:row-span-2' : 'aspect-square'}`}
              >
                <img src={img} alt="Gallery" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <a 
                  href={CAFE_INFO.instagram} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="absolute inset-0 bg-coffee-gold/20 opacity-0 hover:opacity-100 transition-opacity duration-500 flex items-center justify-center"
                >
                  <Instagram size={32} className="text-white" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-32 bg-zinc-900 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <span className="text-coffee-gold uppercase tracking-[0.4em] text-[10px] font-black mb-6 block">Testimonials</span>
            <h2 className="text-4xl md:text-7xl font-serif text-white mb-8">What Our Guests Say</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.map((review, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="bg-black/40 backdrop-blur-xl p-12 rounded-[60px] border border-white/5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 text-coffee-gold mb-8">
                    {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-xl text-white/60 font-light italic leading-relaxed mb-12">"{review.text}"</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-coffee-gold rounded-full flex items-center justify-center text-coffee-espresso font-black">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-white font-bold">{review.name}</h4>
                    <span className="text-white/20 text-[10px] uppercase tracking-widest">{review.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="py-32 bg-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <span className="text-coffee-gold uppercase tracking-[0.4em] text-[10px] font-black mb-6 block">Find Us</span>
            <h2 className="text-4xl md:text-7xl font-serif text-white mb-8">Visit The Aroma</h2>
            <p className="text-white/40 text-lg md:text-xl font-light italic">Located in the heart of Rajpura, waiting to serve you the perfect cup.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 items-center">
            <div className="md:col-span-1 space-y-12">
              <div className="bg-white/5 p-10 rounded-[40px] border border-white/5 hover:border-coffee-gold/30 transition-all group">
                <div className="w-16 h-16 rounded-2xl bg-coffee-gold/10 flex items-center justify-center text-coffee-gold mb-6 group-hover:bg-coffee-gold group-hover:text-coffee-espresso transition-all">
                  <MapPin size={32} />
                </div>
                <h4 className="text-2xl font-serif text-white mb-4">Our Address</h4>
                <p className="text-white/40 leading-relaxed italic">{CAFE_INFO.address}</p>
                <a 
                  href={CAFE_INFO.googleMapsUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-6 text-coffee-gold font-black text-[10px] uppercase tracking-widest hover:text-white transition-colors"
                >
                  Get Directions <ChevronRight size={14} />
                </a>
              </div>

              <div className="bg-white/5 p-10 rounded-[40px] border border-white/5 hover:border-coffee-gold/30 transition-all group">
                <div className="w-16 h-16 rounded-2xl bg-coffee-gold/10 flex items-center justify-center text-coffee-gold mb-6 group-hover:bg-coffee-gold group-hover:text-coffee-espresso transition-all">
                  <Phone size={32} />
                </div>
                <h4 className="text-2xl font-serif text-white mb-4">Call Us</h4>
                <p className="text-white/40 leading-relaxed italic">{CAFE_INFO.phone}</p>
                <p className="text-white/20 text-xs mt-2 uppercase tracking-widest font-black">{CAFE_INFO.hours}</p>
              </div>
            </div>

            <div className="md:col-span-2 h-[600px] rounded-[60px] overflow-hidden border border-white/10 shadow-2xl relative group">
              <iframe 
                src={(CAFE_INFO as any).googleMapsEmbedUrl}
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 pointer-events-none border-[20px] border-black/20 rounded-[60px]" />
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-coffee-gold/5 blur-[120px] rounded-full -z-10" />
      </section>

      {/* Footer */}
      <footer className="py-32 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-16 mb-20">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-coffee-gold rounded-2xl flex items-center justify-center text-coffee-espresso">
                  <CoffeeIcon size={24} />
                </div>
                <span className="text-2xl font-serif font-black tracking-tighter text-white">AROMA</span>
              </div>
              <p className="text-white/40 text-lg font-light italic max-w-sm mb-12">
                "Crafting moments of pure indulgence, one cup at a time. Experience the true essence of premium coffee culture in Rajpura."
              </p>
              <div className="flex gap-6">
                {[
                  { Icon: Instagram, href: CAFE_INFO.instagram },
                  { Icon: Search, href: (CAFE_INFO as any).justdial }
                ].map((social, i) => (
                  <a 
                    key={i} 
                    href={social.href} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-coffee-gold hover:text-coffee-espresso transition-all"
                  >
                    <social.Icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-white font-serif text-xl mb-8">Visit Us</h4>
              <div className="flex flex-col gap-6">
                <a 
                  href={CAFE_INFO.googleMapsUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex gap-4 text-white/40 hover:text-coffee-gold transition-colors group"
                >
                  <MapPin className="text-coffee-gold shrink-0 group-hover:scale-110 transition-transform" size={20} />
                  <span className="text-sm leading-relaxed">{CAFE_INFO.address}</span>
                </a>
                <div className="flex gap-4 text-white/40">
                  <Phone className="text-coffee-gold shrink-0" size={20} />
                  <span className="text-sm">{CAFE_INFO.phone}</span>
                </div>
                <div className="flex gap-4 text-white/40">
                  <Clock className="text-coffee-gold shrink-0" size={20} />
                  <span className="text-sm">{CAFE_INFO.hours}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-white font-serif text-xl mb-8">Quick Links</h4>
              <div className="flex flex-col gap-4">
                {['Home', 'Menu', 'Experience', 'Gallery', 'Contact'].map(link => (
                  <a key={link} href={`#${link.toLowerCase()}`} className="text-white/40 text-sm hover:text-coffee-gold transition-colors">{link}</a>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-white/20 text-[10px] uppercase tracking-widest font-bold">© 2026 The Aroma Espresso Bar. All Rights Reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="text-white/20 text-[10px] uppercase tracking-widest font-bold hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/20 text-[10px] uppercase tracking-widest font-bold hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      <LoyaltyProgressBar cart={cart} />

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart} 
        updateQuantity={updateQuantity} 
        removeFromCart={removeFromCart} 
        openPayment={() => setIsPaymentModalOpen(true)}
      />

      <AdminDashboard 
        isOpen={isAdminOpen} 
        onClose={() => setIsAdminOpen(false)} 
        orders={orders}
        updateOrderStatus={updateOrderStatus}
        isStoreOpen={isStoreOpen}
        setIsStoreOpen={setIsStoreOpen}
      />

      <PaymentModal 
        isOpen={isPaymentModalOpen} 
        onClose={() => setIsPaymentModalOpen(false)} 
        total={cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)}
        cart={cart}
        onOrderComplete={handleOrderComplete}
        initialTableNumber={tableNumber}
      />

      <QuickPay 
        cart={cart} 
        tableNumber={tableNumber} 
        openPayment={() => setIsPaymentModalOpen(true)} 
      />

      <ScratchCard 
        isOpen={showScratchCard} 
        onClose={() => setShowScratchCard(false)} 
      />

      <OrderTracking 
        isOpen={isTrackingOpen} 
        onClose={() => setIsTrackingOpen(false)} 
        orderId={activeOrderId || ''} 
      />

      <SubscriptionModal 
        isOpen={isSubscriptionOpen} 
        onClose={() => setIsSubscriptionOpen(false)} 
      />

      <LoyaltyCard 
        isOpen={isLoyaltyOpen} 
        onClose={() => setIsLoyaltyOpen(false)} 
      />

      {customizingItem && (
        <BrewCustomizer 
          isOpen={!!customizingItem} 
          onClose={() => setCustomizingItem(null)} 
          item={customizingItem} 
          onAdd={addToCart} 
        />
      )}

      <WhatsAppButton />
      <AmbientSound isPlaying={isSoundPlaying} toggle={() => setIsSoundPlaying(!isSoundPlaying)} />

      <motion.button
        onClick={() => {
          if (cart.length === 0) {
            alert("Please add items to your cart first.");
          } else {
            setIsPaymentModalOpen(true);
          }
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 left-6 z-40 bg-coffee-gold text-coffee-espresso px-5 py-3 md:px-6 md:py-4 rounded-full shadow-2xl flex items-center gap-3 font-black text-[10px] uppercase tracking-widest group"
      >
        <QrCode size={18} className="md:w-5 md:h-5" />
        <span className="hidden sm:block">Quick Pay</span>
      </motion.button>
    </div>
  );
}

// --- Sub-components (Simplified for now) ---

const CartDrawer = ({ isOpen, onClose, cart, updateQuantity, removeFromCart, openPayment }: any) => {
  const total = cart.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-zinc-900 z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-8 border-b border-white/5 flex items-center justify-between">
              <h2 className="text-3xl font-serif text-white">Your Cart</h2>
              <button onClick={onClose} className="text-white/40 hover:text-white"><X size={24} /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-6">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingCart size={64} className="text-white/10 mb-6" />
                  <p className="text-white/40 italic">Your cart is empty. Time to brew something!</p>
                </div>
              ) : (
                cart.map((item: any, idx: number) => (
                  <div key={idx} className="flex gap-4 bg-white/5 p-4 rounded-3xl border border-white/5">
                    <img src={item.image} alt={item.name} className="w-20 h-20 rounded-2xl object-cover" />
                    <div className="flex-1">
                      <h4 className="text-white font-bold">{item.name}</h4>
                      <p className="text-coffee-gold text-sm mb-2">₹{item.price}</p>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-3 bg-black/40 rounded-full px-3 py-1">
                          <button onClick={() => updateQuantity(item.id, -1, item.customizations)} className="text-white/40 hover:text-white"><Minus size={14} /></button>
                          <span className="text-white text-xs font-bold">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1, item.customizations)} className="text-white/40 hover:text-white"><Plus size={14} /></button>
                        </div>
                        <button onClick={() => removeFromCart(item.id, item.customizations)} className="text-red-500/40 hover:text-red-500"><Trash2 size={16} /></button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-8 bg-black/40 border-t border-white/5">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-white/40 uppercase tracking-widest text-xs">Subtotal</span>
                  <span className="text-2xl font-black text-coffee-gold">₹{total}</span>
                </div>
                <button 
                  onClick={openPayment}
                  className="w-full bg-coffee-gold text-coffee-espresso py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white transition-all shadow-xl"
                >
                  Proceed to Payment
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const PaymentModal = ({ isOpen, onClose, total, cart, onOrderComplete, initialTableNumber }: any) => {
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('Paytm'); // 'Paytm', 'QR', 'Counter'
  const [paytmSubMethod, setPaytmSubMethod] = useState('Wallet'); // 'Wallet', 'UPI', 'Postpaid'
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerBirthday, setCustomerBirthday] = useState('');
  const [tableNumber, setTableNumber] = useState(initialTableNumber || '');
  const orderId = useMemo(() => `AROMA-${Math.floor(1000 + Math.random() * 9000)}`, []);

  useEffect(() => {
    if (initialTableNumber) setTableNumber(initialTableNumber);
  }, [initialTableNumber]);

  const handlePaid = () => {
    if (!customerName || !customerPhone) {
      alert("Please enter your name and phone number.");
      return;
    }
    setStep(2);
    
    // Professional WhatsApp Invoice Template for Owner
    const itemsList = cart.map((i:any) => {
      const customizations = i.customizations 
        ? `\n   - _${i.customizations.milk}, ${i.customizations.sweetness}% Sugar, ${i.customizations.syrup} Syrup, ${i.customizations.toppings.join(', ')}_`
        : '';
      return `• *${i.name}* x${i.quantity} (₹${i.price * i.quantity})${customizations}`;
    }).join('\n');

    const ownerMessage = `*NEW ORDER: ${orderId}*
--------------------------
*Customer:* ${customerName}
*Phone:* ${customerPhone}
*Table:* ${tableNumber || 'Takeaway'}
*Payment:* ${paymentMethod === 'Paytm' ? `Paytm ${paytmSubMethod}` : paymentMethod === 'QR' ? 'UPI QR' : 'Pay at Counter'}
--------------------------
*Order Details:*
${itemsList}
--------------------------
*Total Amount:* ₹${total}
--------------------------
*Status:* ✅ PAID VIA PAYTM
--------------------------
_Please prepare the order immediately._`;

    // Simulate Paytm API Call
    setTimeout(() => {
      // Open WhatsApp to notify owner
      window.open(`https://wa.me/9798399440?text=${encodeURIComponent(ownerMessage)}`, '_blank');
      
      setStep(3);
      onOrderComplete({
        id: orderId,
        customerName,
        customerPhone,
        customerBirthday,
        items: cart,
        total,
        paymentMethod: paymentMethod === 'Paytm' ? `Paytm ${paytmSubMethod}` : paymentMethod,
        tableNumber,
        status: 'Received',
        timestamp: new Date().toISOString()
      });
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/80 backdrop-blur-xl" />
          <motion.div 
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            className="relative w-full max-w-lg bg-zinc-900 rounded-t-[60px] md:rounded-[60px] overflow-hidden border border-white/10 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="p-8 md:p-12">
              {step === 1 && (
                <div className="text-center">
                  <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">Checkout</h2>
                  
                  <div className="flex flex-col gap-3 mb-8">
                    <div className="flex gap-2 bg-white/5 p-1 rounded-2xl">
                      <button 
                        onClick={() => setPaymentMethod('Paytm')}
                        className={`flex-1 py-3 rounded-xl text-[10px] uppercase tracking-widest font-black transition-all flex items-center justify-center gap-2 ${paymentMethod === 'Paytm' ? 'bg-coffee-gold text-coffee-espresso' : 'text-white/40 hover:text-white'}`}
                      >
                        <PaytmIcon size={14} /> Paytm
                      </button>
                      <button 
                        onClick={() => setPaymentMethod('QR')}
                        className={`flex-1 py-3 rounded-xl text-[10px] uppercase tracking-widest font-black transition-all flex items-center justify-center gap-2 ${paymentMethod === 'QR' ? 'bg-coffee-gold text-coffee-espresso' : 'text-white/40 hover:text-white'}`}
                      >
                        <QrCode size={14} /> UPI QR
                      </button>
                      <button 
                        onClick={() => setPaymentMethod('Counter')}
                        className={`flex-1 py-3 rounded-xl text-[10px] uppercase tracking-widest font-black transition-all flex items-center justify-center gap-2 ${paymentMethod === 'Counter' ? 'bg-coffee-gold text-coffee-espresso' : 'text-white/40 hover:text-white'}`}
                      >
                        <CreditCard size={14} /> Counter
                      </button>
                    </div>

                    {paymentMethod === 'Paytm' && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="grid grid-cols-3 gap-2"
                      >
                        {[
                          { id: 'Wallet', icon: Wallet, label: 'Wallet' },
                          { id: 'UPI', icon: Zap, label: 'UPI' },
                          { id: 'Postpaid', icon: PostpaidIcon, label: 'Postpaid' }
                        ].map(m => (
                          <button 
                            key={m.id}
                            onClick={() => setPaytmSubMethod(m.id)}
                            className={`py-3 rounded-xl border transition-all flex flex-col items-center gap-1 ${paytmSubMethod === m.id ? 'border-coffee-gold bg-coffee-gold/10 text-coffee-gold' : 'border-white/5 text-white/20 hover:text-white'}`}
                          >
                            <m.icon size={12} />
                            <span className="text-[8px] uppercase font-black tracking-widest">{m.label}</span>
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </div>

                  {paymentMethod === 'QR' && (
                    <div className="bg-white p-4 md:p-6 rounded-[40px] inline-block mb-8 shadow-2xl">
                      <QRCodeSVG value={`upi://pay?pa=9798399440@ptyes&pn=The Aroma Espresso Bar&am=${total}&tn=Order_${orderId}&cu=INR`} size={160} />
                    </div>
                  )}

                  <div className="space-y-4 mb-8">
                    <div className="relative">
                      <User className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                      <input 
                        type="text" 
                        placeholder="Your Name"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-8 text-white focus:outline-none focus:border-coffee-gold transition-all font-light italic text-sm"
                      />
                    </div>
                    <div className="relative">
                      <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                      <input 
                        type="tel" 
                        placeholder="Phone Number"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-8 text-white focus:outline-none focus:border-coffee-gold transition-all font-light italic text-sm"
                      />
                    </div>
                    <div className="relative">
                      <Hash className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                      <input 
                        type="text" 
                        placeholder="Table Number (Optional)"
                        value={tableNumber}
                        onChange={(e) => setTableNumber(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-8 text-white focus:outline-none focus:border-coffee-gold transition-all font-light italic text-sm"
                      />
                    </div>
                    <div className="relative">
                      <Gift className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                      <input 
                        type="date" 
                        placeholder="Birthday (Optional)"
                        value={customerBirthday}
                        onChange={(e) => setCustomerBirthday(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-8 text-white focus:outline-none focus:border-coffee-gold transition-all font-light italic text-sm"
                      />
                    </div>
                  </div>

                  <button 
                    disabled={!customerName || !customerPhone}
                    onClick={handlePaid}
                    className="w-full bg-coffee-gold text-coffee-espresso py-6 rounded-2xl font-black text-xs uppercase tracking-[0.3em] hover:bg-white transition-all shadow-xl flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {paymentMethod === 'Paytm' ? `Pay ₹${total} via Paytm` : `Confirm Order ₹${total}`}
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="text-center py-12">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-20 h-20 border-t-4 border-coffee-gold rounded-full mx-auto mb-8 shadow-[0_0_50px_rgba(197,160,89,0.3)]"
                  />
                  <h3 className="text-2xl md:text-3xl font-serif text-white mb-4">
                    {paymentMethod === 'QR' ? 'Verifying Transaction...' : 'Processing Order...'}
                  </h3>
                  <p className="text-white/40 italic text-sm">
                    {paymentMethod === 'QR' ? 'Please wait while we confirm your payment.' : 'Sending your order to the kitchen.'}
                  </p>
                </div>
              )}

              {step === 3 && (
                <div className="text-center">
                  <motion.div 
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(34,197,94,0.3)]"
                  >
                    <CheckCircle2 size={40} className="text-white" />
                  </motion.div>
                  <h3 className="text-3xl md:text-4xl font-serif text-white mb-4">Order Confirmed!</h3>
                  <p className="text-white/60 italic mb-8 leading-relaxed text-sm">
                    {paymentMethod === 'Counter' ? 'Please visit the counter to pay. ' : ''}
                    Your order is being handcrafted by our baristas.<br />
                    <span className="text-coffee-gold font-bold">Average wait time: 10 mins.</span>
                  </p>
                  
                  <div className="bg-white/5 p-6 md:p-8 rounded-[40px] border border-white/5 mb-8">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] uppercase tracking-widest text-white/40 font-black">Order ID</span>
                      <span className="text-coffee-gold font-mono font-bold text-sm">{orderId}</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mb-4">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '33%' }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-coffee-gold"
                      />
                    </div>
                    <div className="flex justify-between text-[8px] uppercase tracking-widest font-black text-white/20">
                      <span className="text-coffee-gold">Received</span>
                      <span>Preparing</span>
                      <span>Ready</span>
                    </div>
                  </div>

                  <div className="bg-coffee-gold/10 p-6 rounded-3xl border border-coffee-gold/20 mb-8">
                    <p className="text-coffee-gold text-xs font-bold mb-4">Love our coffee? Rate us on Google!</p>
                    <a 
                      href={CAFE_INFO.googleMapsUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-white font-black text-[10px] uppercase tracking-widest hover:text-coffee-gold transition-colors"
                    >
                      Rate on Google <Star size={14} fill="currentColor" />
                    </a>
                    <p className="text-white/20 text-[8px] mt-2 italic">Show your review at the counter for a free cookie!</p>
                  </div>

                  <button 
                    onClick={onClose}
                    className="w-full bg-white/5 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all active:scale-95"
                  >
                    Close & Track Live
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const AdminDashboard = ({ isOpen, onClose, orders, updateOrderStatus, isStoreOpen, setIsStoreOpen }: any) => {
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'menu', 'transactions', 'customers', 'settings'
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleMarkAsReady = (order: any) => {
    updateOrderStatus(order.id, 'Ready');
    const message = `Your Aroma Experience is ready! Please collect it from the counter. Enjoy your meal! (Order: ${order.id})`;
    window.open(`https://wa.me/${order.customerPhone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const analytics = useMemo(() => {
    const totalSales = orders.reduce((sum: number, o: any) => sum + o.total, 0);
    const itemCounts: any = {};
    orders.forEach((o: any) => {
      o.items.forEach((i: any) => {
        itemCounts[i.name] = (itemCounts[i.name] || 0) + i.quantity;
      });
    });
    const popularItem = Object.entries(itemCounts).sort((a: any, b: any) => b[1] - a[1])[0]?.[0] || 'N/A';
    const activeOrders = orders.filter((o: any) => o.status !== 'Ready').length;
    const avgBill = orders.length > 0 ? Math.round(totalSales / orders.length) : 0;
    
    // Mock data for line chart
    const hourlySales = [
      { time: '9 AM', revenue: 1200 },
      { time: '11 AM', revenue: 2400 },
      { time: '1 PM', revenue: 3800 },
      { time: '3 PM', revenue: 2100 },
      { time: '5 PM', revenue: 4500 },
      { time: '7 PM', revenue: 6200 },
      { time: '9 PM', revenue: 3100 },
      { time: '11 PM', revenue: 800 },
    ];

    return { totalSales, popularItem, orderCount: orders.length, activeOrders, avgBill, hourlySales };
  }, [orders]);

  const sidebarLinks = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'menu', label: 'Menu Manager', icon: ChefHat },
    { id: 'transactions', label: 'Transactions', icon: History },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-6">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/95 backdrop-blur-2xl" />
          
          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="relative w-full h-full bg-zinc-950 flex overflow-hidden shadow-[0_0_100px_rgba(0,0,0,1)]"
          >
            {/* Sidebar */}
            <aside className={`hidden md:flex flex-col w-72 bg-black border-r border-white/5 transition-all duration-500 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full w-0'}`}>
              <div className="p-12 flex items-center gap-4">
                <div className="w-10 h-10 bg-coffee-gold rounded-xl flex items-center justify-center text-coffee-espresso">
                  <CoffeeIcon size={24} />
                </div>
                <span className="text-xl font-serif text-white tracking-tighter">Aroma <span className="text-coffee-gold italic">Admin</span></span>
              </div>

              <nav className="flex-1 px-6 py-8 space-y-2">
                {sidebarLinks.map(link => (
                  <button 
                    key={link.id}
                    onClick={() => setActiveTab(link.id)}
                    className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all group ${activeTab === link.id ? 'bg-coffee-gold text-coffee-espresso' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
                  >
                    <link.icon size={20} className={activeTab === link.id ? '' : 'group-hover:scale-110 transition-transform'} />
                    <span className="text-[10px] uppercase tracking-[0.2em] font-black">{link.label}</span>
                  </button>
                ))}
              </nav>

              <div className="p-8 mt-auto border-t border-white/5">
                <button 
                  onClick={() => setIsStoreOpen(!isStoreOpen)}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${isStoreOpen ? 'border-green-500/20 bg-green-500/5 text-green-500' : 'border-red-500/20 bg-red-500/5 text-red-500'}`}
                >
                  <div className="flex items-center gap-3">
                    <Power size={16} />
                    <span className="text-[8px] uppercase tracking-widest font-black">{isStoreOpen ? 'Store Open' : 'Store Closed'}</span>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${isStoreOpen ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                </button>
              </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden">
              {/* Top Bar */}
              <header className="h-24 bg-black/40 border-b border-white/5 px-8 md:px-12 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-3 bg-white/5 rounded-xl text-white/40 hover:text-white transition-colors hidden md:block">
                    <MenuIcon size={20} />
                  </button>
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${isStoreOpen ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                    <span className="text-[10px] uppercase tracking-widest font-black text-white/40">
                      {isStoreOpen ? 'Receiving Orders' : 'Offline'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="relative">
                    <button className="p-3 bg-white/5 rounded-xl text-white/40 hover:text-white transition-colors">
                      <Bell size={20} />
                    </button>
                    {orders.length > 0 && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-coffee-gold text-coffee-espresso rounded-full flex items-center justify-center text-[10px] font-black border-2 border-black">
                        {orders.length}
                      </span>
                    )}
                  </div>
                  <button onClick={onClose} className="p-3 bg-white/5 rounded-xl text-white/40 hover:text-white transition-colors">
                    <X size={20} />
                  </button>
                </div>
              </header>

              {/* Content Area */}
              <div className="flex-1 overflow-y-auto p-8 md:p-12 custom-scrollbar">
                {activeTab === 'dashboard' && (
                  <div className="space-y-12">
                    {/* KPI Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {[
                        { label: "Today's Revenue", value: `₹${analytics.totalSales}`, icon: DollarSign, color: 'text-green-500' },
                        { label: "Active Orders", value: analytics.activeOrders, icon: ChefHat, color: 'text-coffee-gold' },
                        { label: "Average Bill", value: `₹${analytics.avgBill}`, icon: TrendingUp, color: 'text-blue-500' },
                        { label: "Top Item", value: analytics.popularItem, icon: Star, color: 'text-purple-500' },
                      ].map((kpi, i) => (
                        <motion.div 
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: i * 0.1 }}
                          key={i} 
                          className="bg-white/5 p-8 rounded-[40px] border border-white/5 hover:border-white/10 transition-all group"
                        >
                          <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 ${kpi.color}`}>
                            <kpi.icon size={24} />
                          </div>
                          <span className="text-white/20 text-[10px] uppercase tracking-widest font-black block mb-2">{kpi.label}</span>
                          <h3 className="text-3xl font-black text-white group-hover:text-coffee-gold transition-colors">{kpi.value}</h3>
                        </motion.div>
                      ))}
                    </div>

                    {/* Main Windows */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                      {/* KDS - Kitchen Display System */}
                      <div className="lg:col-span-2 space-y-8">
                        <div className="flex items-center justify-between">
                          <h3 className="text-2xl font-serif text-white">Kitchen Display System</h3>
                          <span className="text-[10px] uppercase tracking-widest text-white/20 font-black">{analytics.activeOrders} Active</span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {orders.filter((o:any) => o.status !== 'Ready').map((order: any) => (
                            <motion.div 
                              layout
                              key={order.id}
                              className="bg-white/5 rounded-[40px] border border-white/5 p-8 flex flex-col justify-between hover:border-coffee-gold/30 transition-all group relative overflow-hidden"
                            >
                              <div className="absolute top-0 left-0 w-1 h-full bg-coffee-gold opacity-20" />
                              <div>
                                <div className="flex justify-between items-start mb-6">
                                  <div>
                                    <span className="text-coffee-gold font-mono font-bold block mb-1">{order.id}</span>
                                    <h4 className="text-xl font-serif text-white">{order.customerName}</h4>
                                    <span className="text-[8px] text-white/20 uppercase tracking-widest">Table {order.tableNumber || 'Takeaway'}</span>
                                  </div>
                                  <span className={`px-4 py-2 rounded-full text-[8px] uppercase tracking-widest font-black ${
                                    order.status === 'Preparing' ? 'bg-blue-500/20 text-blue-500' : 'bg-coffee-gold/20 text-coffee-gold'
                                  }`}>
                                    {order.status}
                                  </span>
                                </div>

                                <div className="space-y-3 mb-8">
                                  {order.items.map((item: any, idx: number) => (
                                    <div key={idx} className="flex justify-between text-sm">
                                      <span className="text-white/60">{item.name} x{item.quantity}</span>
                                      <span className="text-white/20">₹{item.price * item.quantity}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="pt-6 border-t border-white/5 flex gap-3">
                                {order.status === 'Received' && (
                                  <button 
                                    onClick={() => updateOrderStatus(order.id, 'Preparing')}
                                    className="flex-1 bg-white/5 text-white py-4 rounded-2xl text-[10px] uppercase tracking-widest font-black hover:bg-white/10 transition-all"
                                  >
                                    Start Cooking
                                  </button>
                                )}
                                {order.status === 'Preparing' && (
                                  <button 
                                    onClick={() => handleMarkAsReady(order)}
                                    className="flex-1 bg-coffee-gold text-coffee-espresso py-4 rounded-2xl text-[10px] uppercase tracking-widest font-black hover:bg-white transition-all shadow-lg"
                                  >
                                    Ready to Serve
                                  </button>
                                )}
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Real-time Sales Graph */}
                      <div className="space-y-8">
                        <h3 className="text-2xl font-serif text-white">Live Sales Tracker</h3>
                        <div className="bg-white/5 p-8 rounded-[40px] border border-white/5 h-[400px]">
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={analytics.hourlySales}>
                              <defs>
                                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#C5A059" stopOpacity={0.3}/>
                                  <stop offset="95%" stopColor="#C5A059" stopOpacity={0}/>
                                </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                              <XAxis 
                                dataKey="time" 
                                stroke="#ffffff20" 
                                fontSize={10} 
                                tickLine={false} 
                                axisLine={false}
                                tick={{ fill: '#ffffff40' }}
                              />
                              <YAxis hide />
                              <Tooltip 
                                contentStyle={{ backgroundColor: '#000', border: '1px solid #ffffff10', borderRadius: '16px' }}
                                itemStyle={{ color: '#C5A059', fontWeight: 'bold' }}
                              />
                              <Area 
                                type="monotone" 
                                dataKey="revenue" 
                                stroke="#C5A059" 
                                strokeWidth={3}
                                fillOpacity={1} 
                                fill="url(#colorRev)" 
                              />
                            </AreaChart>
                          </ResponsiveContainer>
                          <div className="mt-8 p-6 bg-coffee-gold/5 rounded-3xl border border-coffee-gold/10">
                            <p className="text-coffee-gold text-[10px] uppercase tracking-widest font-black mb-2">Insight</p>
                            <p className="text-white/40 text-xs italic">Peak hours detected between 6 PM - 8 PM. Consider adding extra staff.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'menu' && (
                  <div className="text-center py-20 opacity-20 italic">Menu Manager coming soon...</div>
                )}
              </div>
            </main>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const OrderTracking = ({ isOpen, onClose, orderId }: any) => {
  const stages = ['Received', 'Preparing', 'Ready'];
  const [currentStage, setCurrentStage] = useState(0);

  useEffect(() => {
    if (isOpen) {
      const timer = setInterval(() => {
        setCurrentStage(prev => (prev < 2 ? prev + 1 : prev));
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/80 backdrop-blur-xl" />
          <motion.div 
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            className="relative w-full max-w-lg bg-zinc-900 rounded-t-[60px] md:rounded-[60px] p-8 md:p-12 border border-white/10 shadow-2xl text-center max-h-[90vh] overflow-y-auto"
          >
            <div className="w-16 h-16 md:w-20 md:h-20 bg-coffee-gold/10 rounded-3xl flex items-center justify-center text-coffee-gold mx-auto mb-8">
              <Timer size={32} />
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">Live Order Tracking</h2>
            <p className="text-coffee-gold font-mono font-bold text-[10px] uppercase tracking-widest mb-12">{orderId}</p>
            
            <div className="flex justify-between mb-12 relative px-4">
              <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white/10 -translate-y-1/2 z-0" />
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(currentStage / 2) * 100}%` }}
                className="absolute top-1/2 left-0 h-[2px] bg-coffee-gold -translate-y-1/2 z-0 transition-all duration-1000" 
              />
              
              {stages.map((stage, idx) => (
                <div key={stage} className="relative z-10 flex flex-col items-center gap-4">
                  <motion.div 
                    animate={{ 
                      scale: idx === currentStage ? 1.2 : 1,
                      backgroundColor: idx <= currentStage ? '#C5A059' : '#27272a'
                    }}
                    className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-500 ${idx <= currentStage ? 'text-coffee-espresso' : 'text-white/20'}`}
                  >
                    {idx < currentStage ? <CheckCircle2 size={20} /> : <Timer size={20} />}
                  </motion.div>
                  <span className={`text-[8px] uppercase tracking-widest font-black ${idx <= currentStage ? 'text-white' : 'text-white/20'}`}>{stage}</span>
                </div>
              ))}
            </div>

            <div className="bg-white/5 p-6 rounded-3xl border border-white/5 mb-12">
              <p className="text-white/60 italic leading-relaxed text-sm">
                {currentStage === 0 && "We've received your order and our baristas are getting ready."}
                {currentStage === 1 && "Your handcrafted brew is being prepared with love."}
                {currentStage === 2 && "Your Aroma experience is ready at the counter!"}
              </p>
            </div>

            <button onClick={onClose} className="w-full bg-coffee-gold text-coffee-espresso py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white transition-all shadow-xl active:scale-95">
              Back to Menu
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const SubscriptionModal = ({ isOpen, onClose }: any) => {
  const plans = [
    { name: 'Starter Pass', price: 999, coffees: 7, valid: 15, desc: 'Perfect for casual coffee lovers.' },
    { name: 'Aroma Pro', price: 1999, coffees: 15, valid: 30, desc: 'Our most popular monthly pass.' },
    { name: 'Elite Circle', price: 3499, coffees: 30, valid: 30, desc: 'Unlimited daily brew for true connoisseurs.' }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/90 backdrop-blur-2xl" />
          <motion.div 
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            className="relative w-full max-w-4xl bg-zinc-900 rounded-t-[60px] md:rounded-[60px] overflow-hidden border border-white/10 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="p-12 text-center">
              <span className="text-coffee-gold uppercase tracking-[0.4em] text-[10px] font-black mb-6 block">Exclusive Access</span>
              <h2 className="text-4xl md:text-6xl font-serif text-white mb-4">Monthly Coffee Passes</h2>
              <p className="text-white/40 italic mb-12 max-w-2xl mx-auto">Subscribe to our premium passes and save up to 40% on your daily handcrafted brews.</p>
              
              <div className="grid md:grid-cols-3 gap-8">
                {plans.map((plan, i) => (
                  <div key={i} className="bg-white/5 p-10 rounded-[40px] border border-white/5 hover:border-coffee-gold/30 transition-all group flex flex-col justify-between">
                    <div>
                      <h4 className="text-2xl font-serif text-white mb-4">{plan.name}</h4>
                      <div className="mb-6">
                        <span className="text-4xl font-black text-coffee-gold">₹{plan.price}</span>
                        <span className="text-white/20 text-xs uppercase tracking-widest block mt-2">One-time payment</span>
                      </div>
                      <p className="text-white/40 text-sm italic mb-8">{plan.desc}</p>
                      <ul className="text-left space-y-4 mb-12">
                        <li className="flex items-center gap-3 text-white/60 text-xs"><CheckCircle2 size={14} className="text-coffee-gold" /> {plan.coffees} Handcrafted Coffees</li>
                        <li className="flex items-center gap-3 text-white/60 text-xs"><CheckCircle2 size={14} className="text-coffee-gold" /> Valid for {plan.valid} Days</li>
                        <li className="flex items-center gap-3 text-white/60 text-xs"><CheckCircle2 size={14} className="text-coffee-gold" /> Priority Service</li>
                      </ul>
                    </div>
                    <button className="w-full bg-coffee-gold text-coffee-espresso py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-white transition-all shadow-xl">Buy Pass</button>
                  </div>
                ))}
              </div>
              <button onClick={onClose} className="mt-12 text-white/20 uppercase tracking-widest text-[10px] font-black hover:text-white transition-colors">Maybe Later</button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const BrewCustomizer = ({ isOpen, onClose, item, onAdd }: any) => {
  const [milk, setMilk] = useState('Full Cream');
  const [sweetness, setSweetness] = useState(50);
  const [extraShot, setExtraShot] = useState(false);
  const [syrup, setSyrup] = useState('None');
  const [toppings, setToppings] = useState<string[]>([]);

  const syrupPrices: any = { 'None': 0, 'Vanilla': 30, 'Caramel': 30, 'Hazelnut': 30 };
  const toppingPrice = 20;

  const totalPrice = item.price + (extraShot ? 40 : 0) + syrupPrices[syrup] + (toppings.length * toppingPrice);

  const toggleTopping = (t: string) => {
    setToppings(prev => prev.includes(t) ? prev.filter(item => item !== t) : [...prev, t]);
  };

  // Visualization logic
  const getMilkColor = () => {
    switch(milk) {
      case 'Oat': return 'bg-[#f5f5dc]';
      case 'Almond': return 'bg-[#efdfbb]';
      case 'Soy': return 'bg-[#f0ead6]';
      default: return 'bg-white';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/80 backdrop-blur-xl" />
          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="relative w-full max-w-4xl bg-zinc-900 rounded-t-[60px] md:rounded-[60px] overflow-hidden border border-white/10 shadow-2xl flex flex-col md:flex-row max-h-[95vh] overflow-y-auto"
          >
            <div className="w-full md:w-1/2 bg-black p-8 md:p-12 flex flex-col items-center justify-center relative overflow-hidden min-h-[300px] md:min-h-0">
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="relative z-10 w-full max-w-[300px]"
              >
                {/* Coffee Cup Visualization */}
                <div className="relative aspect-[4/5] w-full">
                  {/* Cup Base */}
                  <div className="absolute inset-0 bg-zinc-800 rounded-b-[100px] rounded-t-[20px] border-4 border-white/10 shadow-2xl overflow-hidden">
                    {/* Coffee Liquid */}
                    <motion.div 
                      initial={{ height: '0%' }}
                      animate={{ height: '70%' }}
                      className="absolute bottom-0 left-0 w-full bg-[#3c2a21] transition-all duration-1000"
                    />
                    {/* Milk Layer */}
                    <motion.div 
                      animate={{ height: milk === 'None' ? '0%' : '20%', opacity: milk === 'None' ? 0 : 0.8 }}
                      className={`absolute bottom-[70%] left-0 w-full ${getMilkColor()} transition-all duration-1000 blur-sm`}
                    />
                    {/* Foam Layer */}
                    <motion.div 
                      animate={{ height: '10%' }}
                      className="absolute bottom-[85%] left-0 w-full bg-white/40 backdrop-blur-md transition-all duration-1000"
                    />
                    {/* Syrup Drizzle */}
                    {syrup !== 'None' && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className={`absolute inset-0 bg-gradient-to-b from-transparent via-${syrup.toLowerCase() === 'caramel' ? 'orange-900/40' : 'amber-900/40'} to-transparent`}
                      />
                    )}
                  </div>
                  {/* Toppings Visualization */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-full flex justify-center gap-1">
                    {toppings.includes('Whipped Cream') && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-12 bg-white rounded-full blur-md opacity-80" />
                    )}
                  </div>
                </div>
                
                <div className="mt-8 text-center">
                  <h3 className="text-3xl font-serif text-white mb-2">{item.name}</h3>
                  <div className="flex flex-wrap justify-center gap-2">
                    <span className="text-[8px] uppercase tracking-widest bg-white/5 px-2 py-1 rounded-full text-white/40">{milk} Milk</span>
                    {extraShot && <span className="text-[8px] uppercase tracking-widest bg-coffee-gold/20 px-2 py-1 rounded-full text-coffee-gold">+Extra Shot</span>}
                    {syrup !== 'None' && <span className="text-[8px] uppercase tracking-widest bg-amber-900/20 px-2 py-1 rounded-full text-amber-600">{syrup} Syrup</span>}
                  </div>
                </div>
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-coffee-gold/10 to-transparent z-0" />
            </div>
            
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col gap-8 overflow-y-auto custom-scrollbar">
              <h4 className="text-coffee-gold uppercase tracking-[0.4em] text-[10px] font-black">Customize Your Brew</h4>
              
              <div className="space-y-6">
                <div>
                  <label className="text-white/40 uppercase tracking-widest text-[8px] font-black mb-4 block">Milk Type</label>
                  <div className="flex flex-wrap gap-2">
                    {['Full Cream', 'Oat', 'Almond', 'Soy'].map(m => (
                      <button key={m} onClick={() => setMilk(m)} className={`px-4 py-2 rounded-xl text-[10px] uppercase tracking-widest font-black transition-all ${milk === m ? 'bg-coffee-gold text-coffee-espresso' : 'bg-white/5 text-white/40 hover:bg-white/10'}`}>{m}</button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-white/40 uppercase tracking-widest text-[8px] font-black mb-4 block">Sweetness ({sweetness}%)</label>
                  <input type="range" min="0" max="100" step="25" value={sweetness} onChange={(e) => setSweetness(Number(e.target.value))} className="w-full accent-coffee-gold h-1 bg-white/10 rounded-full appearance-none cursor-pointer" />
                  <div className="flex justify-between mt-2 text-[8px] text-white/20 uppercase font-black tracking-widest">
                    <span>Bitter</span>
                    <span>Balanced</span>
                    <span>Sweet</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-3">
                    <Zap size={16} className={extraShot ? 'text-coffee-gold' : 'text-white/20'} />
                    <span className="text-white text-xs">Extra Espresso Shot (+₹40)</span>
                  </div>
                  <button onClick={() => setExtraShot(!extraShot)} className={`w-12 h-6 rounded-full transition-all relative ${extraShot ? 'bg-coffee-gold' : 'bg-white/10'}`}>
                    <motion.div animate={{ x: extraShot ? 24 : 4 }} className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-md" />
                  </button>
                </div>

                <div>
                  <label className="text-white/40 uppercase tracking-widest text-[8px] font-black mb-4 block">Syrup Type (+₹30)</label>
                  <div className="flex flex-wrap gap-2">
                    {['None', 'Vanilla', 'Caramel', 'Hazelnut'].map(s => (
                      <button key={s} onClick={() => setSyrup(s)} className={`px-4 py-2 rounded-xl text-[10px] uppercase tracking-widest font-black transition-all ${syrup === s ? 'bg-coffee-gold text-coffee-espresso' : 'bg-white/5 text-white/40 hover:bg-white/10'}`}>{s}</button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-white/40 uppercase tracking-widest text-[8px] font-black mb-4 block">Toppings (+₹20 each)</label>
                  <div className="flex flex-wrap gap-2">
                    {['Whipped Cream', 'Choco Drizzle', 'Caramel Drizzle', 'Cinnamon'].map(t => (
                      <button key={t} onClick={() => toggleTopping(t)} className={`px-4 py-2 rounded-xl text-[10px] uppercase tracking-widest font-black transition-all ${toppings.includes(t) ? 'bg-coffee-gold text-coffee-espresso' : 'bg-white/5 text-white/40 hover:bg-white/10'}`}>{t}</button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-8 border-t border-white/5 flex items-center justify-between">
                <div>
                  <span className="text-white/20 text-[10px] uppercase tracking-widest block mb-1">Total Price</span>
                  <span className="text-3xl font-black text-white">₹{totalPrice}</span>
                </div>
                <button 
                  onClick={() => {
                    onAdd({ ...item, price: totalPrice, customizations: { milk, sweetness, extraShot, syrup, toppings } });
                    onClose();
                  }}
                  className="bg-coffee-gold text-coffee-espresso px-10 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-white transition-all shadow-xl"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const LoyaltyCard = ({ isOpen, onClose }: any) => {
  const [phone, setPhone] = useState('');
  const [isJoined, setIsJoined] = useState(false);
  const [points, setPoints] = useState(0);

  const handleJoin = () => {
    if (phone.length >= 10) {
      setIsJoined(true);
      setPoints(450); // Mock points for demo
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/90 backdrop-blur-2xl" />
          <motion.div 
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            className="relative w-full max-w-lg bg-zinc-900 rounded-t-[60px] md:rounded-[60px] p-12 border border-white/10 shadow-2xl text-center"
          >
            <div className="w-20 h-20 bg-coffee-gold/10 rounded-3xl flex items-center justify-center text-coffee-gold mx-auto mb-8">
              <Gift size={40} />
            </div>
            <h2 className="text-4xl font-serif text-white mb-4">Aroma Rewards</h2>
            <p className="text-white/40 italic mb-12">Earn 1 point for every ₹100 spent. Redeem points for free coffee and exclusive treats.</p>
            
            {!isJoined ? (
              <div className="space-y-6">
                <input 
                  type="tel" 
                  placeholder="Enter Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-8 text-white text-center focus:outline-none focus:border-coffee-gold transition-all font-light italic"
                />
                <button 
                  onClick={handleJoin}
                  className="w-full bg-coffee-gold text-coffee-espresso py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white transition-all shadow-xl"
                >
                  Unlock Rewards
                </button>
              </div>
            ) : (
              <div className="space-y-12">
                <div className="bg-white/5 p-8 rounded-[40px] border border-white/5">
                  <span className="text-coffee-gold uppercase tracking-widest text-[10px] font-black mb-2 block">Your Balance</span>
                  <h3 className="text-5xl font-black text-white mb-2">{points}</h3>
                  <p className="text-white/20 text-[8px] uppercase tracking-widest">Points Available</p>
                </div>

                <div className="grid grid-cols-5 gap-4">
                  {[...Array(10)].map((_, i) => (
                    <motion.div 
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className={`aspect-square rounded-2xl flex items-center justify-center ${i < Math.floor(points/100) ? 'bg-coffee-gold text-coffee-espresso' : 'bg-white/5 text-white/10 border border-white/5'}`}
                    >
                      <CoffeeIcon size={16} />
                    </motion.div>
                  ))}
                </div>
                
                <p className="text-white/40 text-xs italic">You're {100 - (points % 100)} points away from your next free brew!</p>
                
                <button onClick={onClose} className="w-full bg-white/5 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all">
                  Keep Brewing
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const WhatsAppButton = () => (
  <motion.a 
    href={`https://wa.me/9798399440`}
    target="_blank"
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    className="fixed bottom-6 right-6 z-40 w-14 h-14 md:w-16 md:h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl"
  >
    <MessageCircle size={28} className="md:w-8 md:h-8" />
  </motion.a>
);

const AmbientSound = ({ isPlaying, toggle }: any) => (
  <button 
    onClick={toggle}
    className="fixed bottom-6 right-24 md:right-32 z-40 w-14 h-14 md:w-16 md:h-16 bg-white/5 backdrop-blur-md border border-white/10 text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-coffee-gold hover:text-coffee-espresso transition-all"
  >
    {isPlaying ? <Volume2 size={20} className="md:w-6 md:h-6" /> : <VolumeX size={20} className="md:w-6 md:h-6" />}
  </button>
);
