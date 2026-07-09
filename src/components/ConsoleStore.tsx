import React, { useState, useMemo, useEffect } from 'react';
import { STORE_PRODUCTS } from '../storeData';
import { StoreProduct, CartItem, Order } from '../types';
import { ConsoleSVG } from './ConsoleSVG';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  Tag, 
  CreditCard, 
  Truck, 
  CheckCircle, 
  ChevronRight, 
  Clock, 
  Sparkles, 
  AlertCircle, 
  X, 
  Star, 
  RotateCcw, 
  Heart,
  Eye,
  Info,
  Package,
  Wrench,
  Search,
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ConsoleStoreProps {
  onGoToMuseum?: () => void;
}

export const ConsoleStore: React.FC<ConsoleStoreProps> = ({ onGoToMuseum }) => {
  // Navigation & View States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<StoreProduct | null>(null);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  
  // Catalog Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [selectedCondition, setSelectedCondition] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [wishlist, setWishlist] = useState<string[]>([]);

  // Promo Codes State
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; type: 'percent' | 'fixed' | 'shipping'; value: number } | null>(null);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  // Refurbish / Customizer Lab State
  const [customizerBase, setCustomizerBase] = useState<'gba' | 'snes' | 'ps2'>('gba');
  const [customShell, setCustomShell] = useState<'classic' | 'purple' | 'mint' | 'cyberpunk' | 'orange'>('purple');
  const [customExtras, setCustomExtras] = useState<string[]>(['mando']); // mando, cable, protector
  const [isCustomizing, setIsCustomizing] = useState(false);

  // Checkout Flow State
  const [checkoutStep, setCheckoutStep] = useState<'idle' | 'shipping' | 'payment' | 'processing' | 'confirmed'>('idle');
  const [shippingForm, setShippingForm] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    paymentMethod: 'card'
  });
  const [cardForm, setCardForm] = useState({
    number: '',
    expiry: '',
    cvv: ''
  });
  const [isFormValid, setIsFormValid] = useState(false);

  // Active Shipment Simulator Step
  const [shipmentProgress, setShipmentProgress] = useState(0); // 0: Processing, 1: Packing, 2: Shipped, 3: In Transit, 4: Delivered

  // Load cart and wishlist from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('retro_store_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Error loading cart', e);
      }
    }
    const savedWishlist = localStorage.getItem('retro_store_wishlist');
    if (savedWishlist) {
      try {
        setWishlist(JSON.parse(savedWishlist));
      } catch (e) {
        console.error('Error loading wishlist', e);
      }
    }
  }, []);

  // Save cart to localStorage
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('retro_store_cart', JSON.stringify(newCart));
  };

  // Save wishlist to localStorage
  const saveWishlist = (newWish: string[]) => {
    setWishlist(newWish);
    localStorage.setItem('retro_store_wishlist', JSON.stringify(newWish));
  };

  // Filter & Sort Products
  const filteredProducts = useMemo(() => {
    let result = [...STORE_PRODUCTS];

    // Search filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      );
    }

    // Brand filter
    if (selectedBrand !== 'All') {
      result = result.filter(p => p.brand.toLowerCase() === selectedBrand.toLowerCase());
    }

    // Condition filter
    if (selectedCondition !== 'All') {
      result = result.filter(p => p.condition === selectedCondition);
    }

    // Sorting
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [searchQuery, selectedBrand, selectedCondition, sortBy]);

  // Shopping Cart Totals
  const totals = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => {
      let basePrice = item.product.price;
      if (item.hasExtraController) basePrice += 39.99;
      if (item.hasExtendedWarranty) basePrice += 24.99;
      return sum + basePrice * item.quantity;
    }, 0);

    let discount = 0;
    let shipping = subtotal > 200 || subtotal === 0 ? 0 : 15.00;

    if (appliedDiscount) {
      if (appliedDiscount.type === 'percent') {
        discount = subtotal * (appliedDiscount.value / 100);
      } else if (appliedDiscount.type === 'fixed') {
        discount = Math.min(appliedDiscount.value, subtotal);
      } else if (appliedDiscount.type === 'shipping') {
        shipping = 0;
        discount = 0; // Handled by making shipping zero
      }
    }

    const total = Math.max(0, subtotal - discount + shipping);

    return {
      subtotal,
      discount,
      shipping,
      total,
      itemCount: cart.reduce((sum, i) => sum + i.quantity, 0)
    };
  }, [cart, appliedDiscount]);

  // Handle Add to Cart
  const handleAddToCart = (
    product: StoreProduct, 
    quantity = 1, 
    color = 'Estandar', 
    extraController = false, 
    extendedWarranty = false
  ) => {
    const existingIndex = cart.findIndex(
      item => item.product.id === product.id && 
              item.customColor === color && 
              item.hasExtraController === extraController && 
              item.hasExtendedWarranty === extendedWarranty
    );

    let newCart = [...cart];
    if (existingIndex > -1) {
      newCart[existingIndex].quantity += quantity;
    } else {
      newCart.push({
        product,
        quantity,
        customColor: color,
        hasExtraController: extraController,
        hasExtendedWarranty: extendedWarranty
      });
    }
    
    saveCart(newCart);
    setIsCartOpen(true);
    
    // Toast alert feedback (using simple browser timing or nice micro UI notices)
    setPromoSuccess(`¡Añadido al carrito: ${product.name}!`);
    setTimeout(() => setPromoSuccess(''), 3000);
  };

  // Remove from Cart
  const handleRemoveFromCart = (index: number) => {
    const newCart = cart.filter((_, i) => i !== index);
    saveCart(newCart);
  };

  // Update Cart Quantity
  const handleUpdateQuantity = (index: number, delta: number) => {
    const newCart = [...cart];
    const newQty = newCart[index].quantity + delta;
    if (newQty <= 0) {
      newCart.splice(index, 1);
    } else {
      newCart[index].quantity = newQty;
    }
    saveCart(newCart);
  };

  // Handle Promo Codes
  const applyPromo = () => {
    setPromoError('');
    setPromoSuccess('');
    const code = promoCode.trim().toUpperCase();

    if (code === 'RETRO15') {
      setAppliedDiscount({ code, type: 'percent', value: 15 });
      setPromoSuccess('¡Código RETRO15 aplicado! 15% de descuento en tu orden.');
    } else if (code === 'GAMER20') {
      setAppliedDiscount({ code, type: 'fixed', value: 20 });
      setPromoSuccess('¡Código GAMER20 aplicado! $20.00 de descuento.');
    } else if (code === 'FREESHIP') {
      setAppliedDiscount({ code, type: 'shipping', value: 15 });
      setPromoSuccess('¡Envío Gratis aplicado!');
    } else {
      setPromoError('Código promocional no válido o expirado.');
    }
  };

  // Toggle Wishlist
  const toggleWishlist = (id: string) => {
    let newWish = [...wishlist];
    if (newWish.includes(id)) {
      newWish = newWish.filter(item => item !== id);
    } else {
      newWish.push(id);
    }
    saveWishlist(newWish);
  };

  // Check form validity
  useEffect(() => {
    const { fullName, email, address, city, zipCode } = shippingForm;
    const isShippingValid = 
      fullName.trim().length > 3 && 
      email.includes('@') && 
      address.trim().length > 5 && 
      city.trim().length > 2 && 
      zipCode.trim().length > 3;

    if (shippingForm.paymentMethod === 'card') {
      const { number, expiry, cvv } = cardForm;
      const isCardValid = number.replace(/\s/g, '').length >= 13 && expiry.includes('/') && cvv.length >= 3;
      setIsFormValid(isShippingValid && isCardValid);
    } else {
      setIsFormValid(isShippingValid);
    }
  }, [shippingForm, cardForm]);

  // Handle Customizer Build Addition
  const handleAddCustomBuild = () => {
    let customName = '';
    let customDesc = '';
    let customPrice = 149.99;
    let baseImg = 'gba';

    if (customizerBase === 'gba') {
      customName = `Game Boy Advance SP Shell Edition`;
      customDesc = `Portátil GBA SP reacondicionada y modificada a mano.`;
      customPrice = 159.99;
      baseImg = 'gba';
    } else if (customizerBase === 'snes') {
      customName = `Super Nintendo Vintage Recasing`;
      customDesc = `Edición Retro-Mod de la mítica SNES de 16-bits.`;
      customPrice = 139.99;
      baseImg = 'snes';
    } else {
      customName = `PlayStation 2 Slim Carbon-Edition`;
      customDesc = `PS2 Slim restaurada con acabados premium y carcasa personalizada.`;
      customPrice = 179.99;
      baseImg = 'ps2';
    }

    // Add colors prefix
    const colorNames: Record<string, string> = {
      classic: 'Gris Clásico',
      purple: 'Morado Atómico Translúcido',
      mint: 'Menta Neo-Geo',
      cyberpunk: 'Neon Cyberpunk 2077',
      orange: 'Naranja Fuego Volcánico'
    };

    customName += ` (${colorNames[customShell]})`;

    // Dynamic price modifiers
    let extraCost = 0;
    if (customExtras.includes('mando')) extraCost += 15.00;
    if (customExtras.includes('cable')) extraCost += 9.99;
    if (customExtras.includes('protector')) extraCost += 19.99;

    const customProduct: StoreProduct = {
      id: `custom-${customizerBase}-${Date.now()}`,
      name: customName,
      brand: customizerBase === 'gba' || customizerBase === 'snes' ? 'Nintendo' : 'Sony',
      price: customPrice + extraCost,
      condition: 'Reacondicionado',
      rating: 5.0,
      reviewsCount: 1,
      image: baseImg,
      description: `${customDesc} Equipado con carcasa personalizada color ${colorNames[customShell]}. Accesorios incluidos: ${customExtras.join(', ')}.`,
      stock: 5,
      includedItems: [
        `Consola customizada en laboratorio retro`,
        `Carcasa de diseño ${colorNames[customShell]}`,
        ...customExtras.map(ext => ext === 'mando' ? 'Mando retro adicional' : ext === 'cable' ? 'Cable HDMI chapado en oro' : 'Estuche rígido de viaje de alta resistencia')
      ],
      specs: {
        storage: 'Custom Flash',
        controllers: customExtras.includes('mando') ? '2 mandos incluidos' : '1 mando incluido',
        resolution: customizerBase === 'gba' ? 'Pantalla IPS v2' : '720p HD Mod'
      }
    };

    handleAddToCart(customProduct, 1, colorNames[customShell], false, false);
    setIsCustomizing(false);
  };

  // Handle Checkout submission
  const processCheckout = () => {
    if (!isFormValid) return;

    setCheckoutStep('processing');
    
    // Simulate payment validation gateway
    setTimeout(() => {
      const orderId = `RETRO-${Math.floor(100000 + Math.random() * 900000)}`;
      const newOrder: Order = {
        id: orderId,
        items: [...cart],
        subtotal: totals.subtotal,
        discount: totals.discount,
        shipping: totals.shipping,
        total: totals.total,
        shippingDetails: { ...shippingForm },
        status: 'Procesando',
        date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }),
        trackingCode: `TRK-${Math.floor(10000000 + Math.random() * 90000000)}`
      };

      setActiveOrder(newOrder);
      setCart([]);
      localStorage.removeItem('retro_store_cart');
      setCheckoutStep('confirmed');
      setShipmentProgress(0);
    }, 2500);
  };

  // Progress shipment simulation manually
  const advanceShipment = () => {
    if (shipmentProgress < 4) {
      setShipmentProgress(prev => prev + 1);
    }
  };

  // Get current status string based on progress step
  const getShipmentStatusName = (step: number): 'Procesando' | 'Enviado' | 'En tránsito' | 'Entregado' => {
    if (step <= 1) return 'Procesando';
    if (step === 2) return 'Enviado';
    if (step === 3) return 'En tránsito';
    return 'Entregado';
  };

  return (
    <div className="space-y-8" id="console-store-container">
      {/* Dynamic Promotion Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-950 to-indigo-950 border border-emerald-500/30 rounded-3xl p-6 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full filter blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="absolute -bottom-10 left-1/3 w-60 h-60 bg-indigo-500/10 rounded-full filter blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-emerald-400/20 text-emerald-300 font-mono text-[10px] font-bold rounded-full uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              Oferta Especial de Temporada
            </span>
            <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              ¡REACONDICIONADOS CON GARANTÍA DE POR VIDA!
            </h3>
            <p className="text-xs md:text-sm text-slate-300 mt-2 max-w-xl leading-relaxed">
              Consolas vintage restauradas profesionalmente en nuestro laboratorio con carcasas premium y pantallas de última generación. Usa el código <span className="text-emerald-400 font-mono font-bold bg-slate-950/60 px-1.5 py-0.5 rounded border border-emerald-500/20">RETRO15</span> para un <strong className="text-white">15% de descuento</strong>.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => {
                setIsCustomizing(true);
                // Scroll to customizer
                document.getElementById('customizer-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-5 py-3 bg-white text-slate-950 font-bold rounded-xl text-xs flex items-center gap-2 hover:bg-slate-100 transition-all shadow-md active:scale-95"
            >
              <Wrench className="w-4 h-4 text-emerald-600" />
              Laboratorio Customizer
            </button>
            {onGoToMuseum && (
              <button
                onClick={onGoToMuseum}
                className="px-5 py-3 bg-slate-900/80 border border-slate-700/80 text-slate-100 font-bold rounded-xl text-xs hover:bg-slate-800 transition-all active:scale-95"
              >
                Volver al Museo
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Retro Console Refurbish Customizer (Collapsible/Modal triggered) */}
      <AnimatePresence>
        {isCustomizing && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-slate-900 border-2 border-indigo-500/30 rounded-3xl p-6 shadow-xl relative overflow-hidden"
            id="customizer-section"
          >
            <button 
              onClick={() => setIsCustomizing(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-950/60 rounded-xl transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center gap-1.5 text-[10px] font-mono bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 px-2.5 py-1 rounded-full uppercase tracking-wider mb-4">
              <Wrench className="w-3.5 h-3.5 text-indigo-400" />
              Custom Retro Refurbish Lab
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Customizer View Preview */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center bg-slate-950/80 p-8 rounded-2xl border border-slate-800 relative">
                <div className="absolute inset-0 bg-radial-glow opacity-25 pointer-events-none" />
                
                {/* Simulated Customizing Console Graphic */}
                <div className="w-48 h-48 flex items-center justify-center relative z-10 transition-transform duration-300">
                  <ConsoleSVG consoleId={customizerBase === 'gba' ? 'switch' : customizerBase === 'snes' ? 'snes' : 'ps2'} className="w-40 h-40" isBooted={true} />
                </div>

                {/* Shell Color Preview Indicator */}
                <div className="mt-4 flex items-center gap-2">
                  <span className="text-xs text-slate-400 font-mono">Carcasa:</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    customShell === 'classic' ? 'bg-slate-700 text-slate-100' :
                    customShell === 'purple' ? 'bg-purple-600 text-purple-100' :
                    customShell === 'mint' ? 'bg-teal-500 text-teal-950' :
                    customShell === 'cyberpunk' ? 'bg-pink-600 text-yellow-300' :
                    'bg-amber-600 text-amber-100'
                  }`}>
                    {customShell.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Customizer Selection Options */}
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <h4 className="text-lg font-bold text-white flex items-center gap-2">
                    Diseña tu Consola Retro de Ensueño
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Elige el modelo original, el color de la carcasa translúcida o mate, y los extras del kit para recibirla lista para jugar.
                  </p>
                </div>

                {/* Step 1: Base Model */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-indigo-400 uppercase tracking-wider">1. Modelo Base Retro</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'gba', name: 'Game Boy Advance SP', price: '$159.99' },
                      { id: 'snes', name: 'Super Nintendo Classic', price: '$139.99' },
                      { id: 'ps2', name: 'PlayStation 2 Slim', price: '$179.99' }
                    ].map(model => (
                      <button
                        key={model.id}
                        onClick={() => setCustomizerBase(model.id as any)}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          customizerBase === model.id
                            ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400'
                            : 'bg-slate-950 border-slate-850 hover:bg-slate-850 text-slate-400'
                        }`}
                      >
                        <div className="text-xs font-bold">{model.name}</div>
                        <div className="text-[10px] font-mono mt-1 opacity-70">Base: {model.price}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 2: Custom Shell Finish */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-indigo-400 uppercase tracking-wider">2. Color / Acabado de Carcasa</label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'classic', label: 'Gris Clásico', color: 'bg-slate-500' },
                      { id: 'purple', label: 'Morado Translúcido', color: 'bg-purple-600 shadow-[0_0_8px_rgba(147,51,234,0.5)]' },
                      { id: 'mint', label: 'Verde Menta', color: 'bg-teal-400 shadow-[0_0_8px_rgba(45,212,191,0.5)]' },
                      { id: 'cyberpunk', label: 'Neon Cyberpunk', color: 'bg-pink-500 shadow-[0_0_8px_rgba(236,72,153,0.5)]' },
                      { id: 'orange', label: 'Naranja Fuego', color: 'bg-amber-500' }
                    ].map(shell => (
                      <button
                        key={shell.id}
                        onClick={() => setCustomShell(shell.id as any)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs transition-all ${
                          customShell === shell.id
                            ? 'border-indigo-500 bg-indigo-500/5 text-white'
                            : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <span className={`w-3 h-3 rounded-full ${shell.color}`} />
                        {shell.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 3: Bundle Extras */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-indigo-400 uppercase tracking-wider">3. Accesorios Premium Incluidos</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'mando', label: 'Mando Retro Extra', desc: 'Para multijugador local', price: '+$15.00' },
                      { id: 'cable', label: 'HDMI Pro de Oro', desc: 'Máxima fidelidad AV', price: '+$9.99' },
                      { id: 'protector', label: 'Estuche de Viaje', desc: 'Rígido anti-impacto', price: '+$19.99' }
                    ].map(ext => {
                      const isSelected = customExtras.includes(ext.id);
                      return (
                        <button
                          key={ext.id}
                          onClick={() => {
                            if (isSelected) {
                              setCustomExtras(customExtras.filter(e => e !== ext.id));
                            } else {
                              setCustomExtras([...customExtras, ext.id]);
                            }
                          }}
                          className={`p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                            isSelected
                              ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400'
                              : 'bg-slate-950 border-slate-850 hover:bg-slate-850 text-slate-400'
                          }`}
                        >
                          <div>
                            <div className="text-[11px] font-bold leading-tight">{ext.label}</div>
                            <div className="text-[9px] mt-0.5 opacity-60 leading-normal">{ext.desc}</div>
                          </div>
                          <div className="text-[10px] font-mono font-bold mt-2 text-right">{ext.price}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Action button to Add Custom build to Cart */}
                <div className="pt-2 flex gap-3 justify-end">
                  <button
                    onClick={() => setIsCustomizing(false)}
                    className="px-4 py-2 text-xs text-slate-400 hover:text-white transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleAddCustomBuild}
                    className="px-6 py-2 bg-gradient-to-r from-indigo-500 to-emerald-500 hover:from-indigo-600 hover:to-emerald-600 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-lg active:scale-95 transition-transform"
                  >
                    <Plus className="w-4 h-4" />
                    Añadir Build Personalizada al Carrito
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main E-Commerce Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="store-main-layout">
        {/* LEFT COLUMN: Filters, Search, and Catalog grid (Lg: col-span-9) */}
        <div className="lg:col-span-9 space-y-6">
          {/* Filtering Tools Panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between shadow-md">
            {/* Search */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar consolas, accesorios..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>

            {/* Quick Filters Group */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto items-center justify-end">
              {/* Brand Select */}
              <div className="flex items-center gap-1">
                <span className="text-[10px] font-mono text-slate-500 uppercase">Marca:</span>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-emerald-500"
                >
                  <option value="All">Todas</option>
                  <option value="Sony">Sony</option>
                  <option value="Nintendo">Nintendo</option>
                  <option value="Microsoft">Microsoft</option>
                  <option value="Sega">Sega</option>
                  <option value="Atari">Atari</option>
                </select>
              </div>

              {/* Condition Select */}
              <div className="flex items-center gap-1">
                <span className="text-[10px] font-mono text-slate-500 uppercase">Estado:</span>
                <select
                  value={selectedCondition}
                  onChange={(e) => setSelectedCondition(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-emerald-500"
                >
                  <option value="All">Todos</option>
                  <option value="Nuevo">Nuevo</option>
                  <option value="Reacondicionado">Reacondicionado</option>
                  <option value="Colección Vintage">Colección Vintage</option>
                </select>
              </div>

              {/* Sort By */}
              <div className="flex items-center gap-1">
                <span className="text-[10px] font-mono text-slate-500 uppercase">Ordenar:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-emerald-500"
                >
                  <option value="featured">Relevancia</option>
                  <option value="price-asc">Precio: Menor a Mayor</option>
                  <option value="price-desc">Precio: Mayor a Menor</option>
                  <option value="rating">Calificación</option>
                </select>
              </div>
            </div>
          </div>

          {/* Product Catalog Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6" id="product-catalog-grid">
            {filteredProducts.map((product) => {
              const isWish = wishlist.includes(product.id);
              const isLowStock = product.stock <= 5;
              
              return (
                <div
                  key={product.id}
                  className="bg-slate-900 border border-slate-800/80 hover:border-slate-700/80 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col group h-full shadow-lg hover:shadow-emerald-500/5 hover:-translate-y-0.5"
                  id={`product-card-${product.id}`}
                >
                  {/* Image/SVG Container Area */}
                  <div className="h-48 bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden shrink-0">
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                      {/* Condition badge */}
                      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border ${
                        product.condition === 'Nuevo' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                        product.condition === 'Reacondicionado' ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400' :
                        'bg-amber-500/10 border-amber-500/20 text-amber-400'
                      }`}>
                        {product.condition}
                      </span>
                    </div>

                    {/* Wishlist Button */}
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="absolute top-3 right-3 p-2 bg-slate-900/60 hover:bg-slate-850 rounded-xl text-slate-400 hover:text-red-400 transition-all z-10 active:scale-95 border border-slate-800"
                    >
                      <Heart className={`w-4 h-4 ${isWish ? 'fill-red-500 text-red-500' : ''}`} />
                    </button>

                    {/* SVG Graphic vector rendering of console */}
                    <div className="w-32 h-32 flex items-center justify-center transition-transform group-hover:scale-105 duration-300">
                      <ConsoleSVG consoleId={product.image} className="w-28 h-28 drop-shadow-xl" isBooted={true} />
                    </div>

                    {/* Stock Alert Badge */}
                    {isLowStock && (
                      <span className="absolute bottom-2 right-2 bg-red-500/10 border border-red-500/20 text-red-400 text-[9px] font-mono font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        ¡Pocas Unidades!
                      </span>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Brand Label */}
                      <span className="text-[10px] font-mono uppercase text-slate-500 tracking-wider">
                        {product.brand}
                      </span>
                      
                      {/* Name */}
                      <h4 className="font-bold text-sm text-slate-100 group-hover:text-emerald-400 transition-colors mt-0.5 leading-snug">
                        {product.name}
                      </h4>

                      {/* Ratings */}
                      <div className="flex items-center gap-1 mt-1.5">
                        <div className="flex text-amber-400">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-amber-400' : 'text-slate-700'}`} 
                            />
                          ))}
                        </div>
                        <span className="text-[11px] text-slate-400 font-mono font-bold">({product.reviewsCount})</span>
                      </div>

                      {/* Specs pills */}
                      <div className="grid grid-cols-2 gap-1 mt-3.5 border-t border-slate-850 pt-3">
                        <div className="text-[10px] font-mono text-slate-500 flex flex-col">
                          <span>Almacenamiento:</span>
                          <span className="text-slate-300 font-semibold truncate text-[11px]">{product.specs.storage}</span>
                        </div>
                        <div className="text-[10px] font-mono text-slate-500 flex flex-col">
                          <span>Mandos:</span>
                          <span className="text-slate-300 font-semibold truncate text-[11px]">{product.specs.controllers}</span>
                        </div>
                      </div>
                    </div>

                    {/* Footer / Pricing & Add button */}
                    <div className="mt-5 border-t border-slate-850 pt-4 flex items-center justify-between">
                      <div>
                        {product.originalPrice && (
                          <span className="text-xs text-slate-500 line-through font-mono">
                            ${product.originalPrice.toFixed(2)}
                          </span>
                        )}
                        <div className="text-lg font-black font-mono text-emerald-400 leading-none mt-0.5">
                          ${product.price.toFixed(2)}
                        </div>
                      </div>

                      <div className="flex gap-1.5">
                        <button
                          onClick={() => setSelectedProduct(product)}
                          className="p-2.5 bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-300 rounded-xl text-xs flex items-center gap-1.5 transition-colors active:scale-95"
                          title="Ver detalles completos"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleAddToCart(product, 1, 'Estandar', false, false)}
                          className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-md active:scale-95 transition-transform"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          Comprar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Shopping Cart Drawer Sidebar (Always persistent/Lg: col-span-3) */}
        <div className="lg:col-span-3">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sticky top-8 shadow-2xl flex flex-col max-h-[750px]" id="cart-sidebar-panel">
            <h4 className="font-bold text-base text-slate-100 flex items-center gap-2 border-b border-slate-800 pb-3 mb-4">
              <ShoppingBag className="w-5 h-5 text-emerald-400" />
              Tu Carrito ({totals.itemCount})
            </h4>

            {/* Cart scroll area */}
            <div className="overflow-y-auto space-y-3 flex-1 pr-1 custom-scrollbar min-h-[220px]">
              {cart.length > 0 ? (
                cart.map((item, idx) => (
                  <div
                    key={`${item.product.id}-${idx}`}
                    className="p-3 bg-slate-950 border border-slate-850 rounded-2xl flex gap-3 relative group"
                  >
                    {/* Tiny Console SVG representation */}
                    <div className="w-10 h-10 bg-slate-900 rounded-xl border border-slate-850 flex items-center justify-center p-1 shrink-0">
                      <ConsoleSVG consoleId={item.product.image} className="w-8 h-8" isBooted={true} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-xs text-slate-200 truncate pr-4">
                        {item.product.name}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                        ${item.product.price.toFixed(2)}
                      </div>

                      {/* Render configurations if applied */}
                      {(item.customColor !== 'Estandar' || item.hasExtraController || item.hasExtendedWarranty) && (
                        <div className="space-y-0.5 mt-1">
                          {item.customColor !== 'Estandar' && (
                            <div className="text-[8px] px-1.5 py-0.5 bg-indigo-500/10 text-indigo-400 border border-indigo-500/10 rounded inline-block">
                              Shell: {item.customColor}
                            </div>
                          )}
                          {item.hasExtraController && (
                            <div className="text-[8px] block text-emerald-400 font-semibold">
                              + Mando Adicional (+$39.99)
                            </div>
                          )}
                          {item.hasExtendedWarranty && (
                            <div className="text-[8px] block text-indigo-400 font-semibold">
                              + Garantía de por Vida (+$24.99)
                            </div>
                          )}
                        </div>
                      )}

                      {/* Quantity Selector controls */}
                      <div className="flex items-center gap-2.5 mt-2">
                        <button
                          onClick={() => handleUpdateQuantity(idx, -1)}
                          className="p-1 bg-slate-900 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold font-mono text-slate-100">{item.quantity}</span>
                        <button
                          onClick={() => handleUpdateQuantity(idx, 1)}
                          className="p-1 bg-slate-900 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={() => handleRemoveFromCart(idx)}
                      className="absolute top-2.5 right-2.5 p-1 text-slate-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center text-center py-10 text-slate-500 gap-2">
                  <ShoppingBag className="w-10 h-10 opacity-15 text-emerald-400" />
                  <span className="text-xs">El carrito está vacío.</span>
                  <p className="text-[10px] text-slate-600 max-w-[160px] leading-relaxed">
                    Añade consolas desde el catálogo o diseña la tuya en el laboratorio.
                  </p>
                </div>
              )}
            </div>

            {/* Totals & Promos Summary Footer */}
            {cart.length > 0 && (
              <div className="border-t border-slate-800 pt-4 mt-4 space-y-3 shrink-0 bg-slate-900">
                {/* Coupon promo code input field */}
                <div className="space-y-1.5">
                  <div className="relative">
                    <Tag className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
                    <input
                      type="text"
                      placeholder="CÓDIGO DE CUPÓN"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl py-1.5 pl-8 pr-16 text-[10px] text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500 uppercase font-mono"
                    />
                    <button
                      onClick={applyPromo}
                      className="absolute right-1 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-slate-850 hover:bg-slate-800 text-[10px] font-bold text-emerald-400 rounded-lg transition-colors border border-slate-800"
                    >
                      Aplicar
                    </button>
                  </div>

                  {/* Coupon feedback notices */}
                  {promoError && <p className="text-[9px] text-red-400 font-medium">{promoError}</p>}
                  {promoSuccess && <p className="text-[9px] text-emerald-400 font-medium">{promoSuccess}</p>}
                </div>

                {/* Subtotals Pricing */}
                <div className="space-y-1.5 border-t border-slate-850 pt-3">
                  <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                    <span>Subtotal:</span>
                    <span>${totals.subtotal.toFixed(2)}</span>
                  </div>
                  {totals.discount > 0 && (
                    <div className="flex justify-between text-[11px] text-emerald-400 font-mono font-medium">
                      <span>Descuento ({appliedDiscount?.code}):</span>
                      <span>-${totals.discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                    <span>Envío:</span>
                    <span>{totals.shipping === 0 ? 'GRATIS' : `$${totals.shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-sm font-black font-mono text-slate-100 border-t border-slate-850 pt-2.5">
                    <span>Total:</span>
                    <span className="text-emerald-400">${totals.total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Action trigger button */}
                <button
                  onClick={() => setCheckoutStep('shipping')}
                  className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/5 hover:scale-[1.01] active:scale-[0.99]"
                >
                  <CreditCard className="w-4 h-4" />
                  Proceder al Pago Seguro
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* DETAILED VIEW MODAL (When active product selected) */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-2xl w-full relative overflow-hidden shadow-2xl"
              id="product-details-modal"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-950/60 rounded-xl transition-colors border border-slate-800"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start mt-4">
                {/* Product Media SVG preview */}
                <div className="md:col-span-5 bg-slate-950 p-6 rounded-2xl border border-slate-850 flex items-center justify-center min-h-[180px]">
                  <ConsoleSVG consoleId={selectedProduct.image} className="w-32 h-32" isBooted={true} />
                </div>

                {/* Detailed Spec Configuration */}
                <div className="md:col-span-7 space-y-4">
                  <div>
                    <span className="inline-block px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider">
                      {selectedProduct.condition}
                    </span>
                    <h3 className="text-xl font-bold text-slate-100 mt-1 leading-snug">{selectedProduct.name}</h3>
                    <div className="text-xs text-slate-400 mt-0.5">Marca: <strong className="text-slate-300">{selectedProduct.brand}</strong></div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {selectedProduct.description}
                  </p>

                  {/* Core Technical Table Specs */}
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-1.5">
                    <div className="flex justify-between text-[10px] font-mono text-slate-400 border-b border-slate-850 pb-1.5">
                      <span>Almacenamiento:</span>
                      <strong className="text-slate-200">{selectedProduct.specs.storage}</strong>
                    </div>
                    <div className="flex justify-between text-[10px] font-mono text-slate-400 border-b border-slate-850 pb-1.5">
                      <span>Mandos Base:</span>
                      <strong className="text-slate-200">{selectedProduct.specs.controllers}</strong>
                    </div>
                    <div className="flex justify-between text-[10px] font-mono text-slate-400">
                      <span>Resolución Máx:</span>
                      <strong className="text-slate-200">{selectedProduct.specs.resolution}</strong>
                    </div>
                  </div>

                  {/* Bundle checklist values */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-slate-500 uppercase">Qué incluye la caja:</span>
                    <ul className="text-[10px] text-slate-400 space-y-1 list-disc list-inside">
                      {selectedProduct.includedItems.map((item, i) => (
                        <li key={i} className="truncate">{item}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Bundle customization options */}
                  <div className="pt-3 border-t border-slate-850 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-mono text-slate-500">Precio de oferta:</div>
                      <div className="text-2xl font-black font-mono text-emerald-400">${selectedProduct.price.toFixed(2)}</div>
                    </div>
                    <button
                      onClick={() => {
                        handleAddToCart(selectedProduct, 1, 'Estandar', false, false);
                        setSelectedProduct(null);
                      }}
                      className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold text-xs rounded-xl flex items-center gap-1.5 shadow-md active:scale-95 transition-transform"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Añadir al Carrito
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CHECKOUT EXPERIENCE MODAL FLOW */}
      <AnimatePresence>
        {checkoutStep !== 'idle' && checkoutStep !== 'confirmed' && (
          <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-xl w-full relative my-8 shadow-2xl"
              id="checkout-modal-flow"
            >
              {/* Stepper Header indicator */}
              <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-5">
                <span className="text-xs uppercase font-mono tracking-wider text-slate-400 font-bold flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-emerald-500" />
                  Pasarela de Pago Segura Retro-Pay
                </span>
                <button
                  onClick={() => setCheckoutStep('idle')}
                  className="p-1 text-slate-500 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Steps progression bar indicator */}
              <div className="flex items-center justify-between mb-6 text-[10px] font-mono uppercase tracking-widest text-slate-500 px-4">
                <span className={`${checkoutStep === 'shipping' ? 'text-emerald-400 font-bold' : 'text-slate-500'}`}>1. Envío</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className={`${checkoutStep === 'payment' ? 'text-emerald-400 font-bold' : 'text-slate-500'}`}>2. Pago</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className={`${checkoutStep === 'processing' ? 'text-emerald-400 font-bold' : 'text-slate-500'}`}>3. Verificando</span>
              </div>

              {/* STEP 1: SHIPPING INFORMATION */}
              {checkoutStep === 'shipping' && (
                <div className="space-y-4">
                  <div className="text-xs text-slate-400 leading-relaxed mb-1">
                    Introduce tus datos postales de entrega para calcular la logística y asegurar la reserva de stock de las consolas retro seleccionadas.
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="col-span-2 space-y-1">
                      <label className="text-[10px] font-mono text-slate-400 uppercase">Nombre Completo</label>
                      <input
                        type="text"
                        value={shippingForm.fullName}
                        onChange={(e) => setShippingForm({ ...shippingForm, fullName: e.target.value })}
                        placeholder="John Connor"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500"
                        required
                      />
                    </div>

                    <div className="col-span-2 space-y-1">
                      <label className="text-[10px] font-mono text-slate-400 uppercase">Correo Electrónico</label>
                      <input
                        type="email"
                        value={shippingForm.email}
                        onChange={(e) => setShippingForm({ ...shippingForm, email: e.target.value })}
                        placeholder="jconnor@skynet.com"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500"
                        required
                      />
                    </div>

                    <div className="col-span-2 space-y-1">
                      <label className="text-[10px] font-mono text-slate-400 uppercase">Dirección de Entrega</label>
                      <input
                        type="text"
                        value={shippingForm.address}
                        onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                        placeholder="Av. del Retro 128 bits, Edif. Cartucho"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-400 uppercase">Ciudad</label>
                      <input
                        type="text"
                        value={shippingForm.city}
                        onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                        placeholder="Arcade City"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-400 uppercase">Código Postal</label>
                      <input
                        type="text"
                        value={shippingForm.zipCode}
                        onChange={(e) => setShippingForm({ ...shippingForm, zipCode: e.target.value })}
                        placeholder="1983-Retro"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-850 flex justify-between items-center">
                    <div className="text-xs font-mono text-slate-400">
                      Envío estimado: <span className="text-emerald-400 font-bold">2-4 Días hábiles</span>
                    </div>
                    <button
                      type="button"
                      disabled={!shippingForm.fullName || !shippingForm.email || !shippingForm.address}
                      onClick={() => setCheckoutStep('payment')}
                      className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 disabled:hover:bg-emerald-500 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors"
                    >
                      Siguiente: Método de Pago
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: SIMULATED PAYMENT METHOD */}
              {checkoutStep === 'payment' && (
                <div className="space-y-4">
                  <div className="text-xs text-slate-400 leading-relaxed mb-1">
                    Selecciona tu método de pago preferido para procesar de forma encriptada y protegida tu pedido virtual.
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <button
                      onClick={() => setShippingForm({ ...shippingForm, paymentMethod: 'card' })}
                      className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                        shippingForm.paymentMethod === 'card'
                          ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400'
                          : 'bg-slate-950 border-slate-850 text-slate-400 hover:bg-slate-850'
                      }`}
                    >
                      <CreditCard className="w-4 h-4 shrink-0" />
                      <div className="text-xs font-bold">Tarjeta de Crédito</div>
                    </button>
                    <button
                      onClick={() => setShippingForm({ ...shippingForm, paymentMethod: 'coins' })}
                      className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                        shippingForm.paymentMethod === 'coins'
                          ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400'
                          : 'bg-slate-950 border-slate-850 text-slate-400 hover:bg-slate-850'
                      }`}
                    >
                      <Sparkles className="w-4 h-4 shrink-0 text-amber-400" />
                      <div className="text-xs font-bold">Retro Coins Gratuitas</div>
                    </button>
                  </div>

                  {shippingForm.paymentMethod === 'card' ? (
                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850 space-y-3">
                      <div className="space-y-1">
                        <label className="text-[9px] font-mono text-slate-400 uppercase">Número de Tarjeta</label>
                        <input
                          type="text"
                          value={cardForm.number}
                          onChange={(e) => setCardForm({ ...cardForm, number: e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim() })}
                          placeholder="4152 8392 0184 7392"
                          maxLength={19}
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs font-mono text-slate-100 placeholder-slate-700 focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[9px] font-mono text-slate-400 uppercase">Vencimiento</label>
                          <input
                            type="text"
                            value={cardForm.expiry}
                            onChange={(e) => setCardForm({ ...cardForm, expiry: e.target.value })}
                            placeholder="MM/AA"
                            maxLength={5}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs font-mono text-slate-100 placeholder-slate-700 focus:outline-none focus:border-emerald-500"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-mono text-slate-400 uppercase">CVV</label>
                          <input
                            type="password"
                            value={cardForm.cvv}
                            onChange={(e) => setCardForm({ ...cardForm, cvv: e.target.value.replace(/\D/g, '') })}
                            placeholder="123"
                            maxLength={4}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs font-mono text-slate-100 placeholder-slate-700 focus:outline-none focus:border-emerald-500"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-2xl text-xs text-amber-300 leading-relaxed flex items-start gap-3">
                      <Info className="w-5 h-5 shrink-0 text-amber-400 mt-0.5" />
                      <div>
                        <strong>Modo Monedas de Arcade Virtual:</strong> Has seleccionado pagar utilizando tus Retro Coins virtuales acumuladas en el museo. La transacción se procesará de forma inmediata e ilimitada. ¡Totalmente gratis para pruebas!
                      </div>
                    </div>
                  )}

                  {/* Summary row */}
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 flex justify-between items-center">
                    <span className="text-xs text-slate-400">Monto total a pagar:</span>
                    <strong className="text-sm font-mono text-emerald-400 font-black">${totals.total.toFixed(2)}</strong>
                  </div>

                  <div className="pt-4 border-t border-slate-850 flex justify-between items-center">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('shipping')}
                      className="text-xs text-slate-400 hover:text-white"
                    >
                      Atrás: Envío
                    </button>
                    <button
                      type="button"
                      disabled={!isFormValid}
                      onClick={processCheckout}
                      className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 disabled:opacity-40 disabled:hover:from-emerald-500 disabled:hover:to-teal-500 text-slate-950 font-black text-xs rounded-xl flex items-center gap-1.5 transition-all shadow-md"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Confirmar y Pagar
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: PROCESSING SIMULATED TRANSITION GATEWAY */}
              {checkoutStep === 'processing' && (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="relative">
                    {/* Retro radial progress loader animation */}
                    <div className="w-16 h-16 rounded-full border-4 border-emerald-500/10 border-t-emerald-500 animate-spin" />
                    <ShoppingBag className="w-6 h-6 text-emerald-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-slate-100">Validando Transacción Encriptada...</h4>
                    <p className="text-xs text-slate-500 mt-1 max-w-sm">
                      Procesando pasarela de pago virtual mediante tokens seguros. Por favor, no recargues la pestaña del museo gamer.
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* COMPLETED ORDER AND REAL-TIME TRACKING RECEIPT PANEL */}
      <AnimatePresence>
        {checkoutStep === 'confirmed' && activeOrder && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900 border-2 border-emerald-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden"
            id="order-success-receipt"
          >
            <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full filter blur-3xl pointer-events-none" />
            
            {/* Confirmed Icon Header */}
            <div className="text-center max-w-xl mx-auto space-y-3 pb-6 border-b border-slate-800">
              <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-400/30">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-slate-100">¡Compra Confirmada Exitosamente!</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Gracias por tu compra en el <strong className="text-emerald-400 font-bold">Museo & Tienda de Consolas Retro</strong>. Tu pedido ha sido asignado a nuestro laboratorio de preparación técnica de hardware.
              </p>
            </div>

            {/* REAL-TIME LOGISTICAL SHIPMENT TRACKER */}
            <div className="py-8 bg-slate-950 rounded-2xl border border-slate-850 p-5 md:p-6 my-6 space-y-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase">CÓDIGO DE SEGUIMIENTO REAL-TIME</div>
                  <div className="text-sm font-mono font-bold text-emerald-400 mt-0.5">{activeOrder.trackingCode}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-2 py-1 rounded border border-slate-800 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
                    Estado actual: <strong className="text-white">{getShipmentStatusName(shipmentProgress)}</strong>
                  </span>
                  {shipmentProgress < 4 ? (
                    <button
                      onClick={advanceShipment}
                      className="px-3 py-1.5 bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 font-bold text-[10px] rounded border border-indigo-500/30 transition-colors flex items-center gap-1 cursor-pointer"
                      title="Simular avance del transporte en tiempo real"
                    >
                      <Truck className="w-3 h-3" />
                      Avanzar Estado
                    </button>
                  ) : (
                    <span className="bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" />
                      ¡Entregado!
                    </span>
                  )}
                </div>
              </div>

              {/* Progress Stepper Bar with line */}
              <div className="relative pt-4">
                {/* Horizontal line */}
                <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-1 bg-slate-800 rounded-full z-0" />
                <div 
                  className="absolute left-4 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-emerald-500 to-indigo-500 rounded-full z-0 transition-all duration-500" 
                  style={{ width: `${(shipmentProgress / 4) * 90}%` }}
                />

                {/* Milestones nodes */}
                <div className="relative z-10 flex justify-between px-2">
                  {[
                    { label: 'Procesando', desc: 'Laboratorio de Revisión' },
                    { label: 'Empacando', desc: 'Sello Anti-impactos' },
                    { label: 'Enviado', desc: 'Guía de Tránsito' },
                    { label: 'En Ruta', desc: 'Reparto Postal' },
                    { label: 'Entregado', desc: '¡Listo para Jugar!' }
                  ].map((step, idx) => {
                    const isPassed = idx <= shipmentProgress;
                    const isCurrent = idx === shipmentProgress;
                    return (
                      <div key={idx} className="flex flex-col items-center text-center group">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
                          isPassed 
                            ? 'bg-slate-900 border-emerald-500 text-emerald-400 font-bold' 
                            : 'bg-slate-950 border-slate-800 text-slate-600'
                        } ${isCurrent ? 'ring-4 ring-emerald-500/20 scale-110' : ''}`}>
                          {idx === 4 && isPassed ? (
                            <CheckCircle className="w-4 h-4" />
                          ) : (
                            <span className="text-xs font-mono">{idx + 1}</span>
                          )}
                        </div>
                        <span className={`text-[10px] font-bold mt-2 ${isPassed ? 'text-slate-100' : 'text-slate-500'}`}>
                          {step.label}
                        </span>
                        <span className="text-[8px] text-slate-500 hidden md:block max-w-[80px] mt-0.5 leading-normal">
                          {step.desc}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* ORDER INVOICE RECEIPT TABLE */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              {/* Left Column: Billing / Shipping Info */}
              <div className="md:col-span-4 bg-slate-950/40 p-5 rounded-2xl border border-slate-850 space-y-4">
                <h5 className="font-bold text-xs text-slate-300 border-b border-slate-850 pb-2 flex items-center gap-1.5 uppercase tracking-wide">
                  <Truck className="w-4 h-4 text-emerald-500" />
                  Datos de Despacho
                </h5>
                <div className="space-y-3 text-[11px] leading-relaxed">
                  <div>
                    <span className="text-slate-500 block">Comprador:</span>
                    <strong className="text-slate-200">{activeOrder.shippingDetails.fullName}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Correo electrónico:</span>
                    <strong className="text-slate-200">{activeOrder.shippingDetails.email}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Dirección de entrega:</span>
                    <strong className="text-slate-200">{activeOrder.shippingDetails.address}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Ciudad / Código Postal:</span>
                    <strong className="text-slate-200">{activeOrder.shippingDetails.city}, {activeOrder.shippingDetails.zipCode}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Método de pago:</span>
                    <strong className="text-slate-200 uppercase font-mono">
                      {activeOrder.shippingDetails.paymentMethod === 'card' ? '💳 Tarjeta Virtual' : '🪙 Retro Coins'}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Right Column: Purchased Items & Billing receipt breakdown */}
              <div className="md:col-span-8 bg-slate-950/40 p-5 rounded-2xl border border-slate-850 space-y-4">
                <h5 className="font-bold text-xs text-slate-300 border-b border-slate-850 pb-2 flex items-center gap-1.5 uppercase tracking-wide">
                  <Package className="w-4 h-4 text-emerald-500" />
                  Resumen de Facturación ({activeOrder.id})
                </h5>

                <div className="divide-y divide-slate-850 max-h-[180px] overflow-y-auto pr-1">
                  {activeOrder.items.map((item, idx) => (
                    <div key={idx} className="py-2.5 flex justify-between items-center text-xs">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 bg-slate-900 rounded border border-slate-800 flex items-center justify-center shrink-0">
                          <ConsoleSVG consoleId={item.product.image} className="w-5 h-5" isBooted={true} />
                        </div>
                        <div>
                          <div className="font-bold text-slate-200 truncate max-w-[220px]">{item.product.name}</div>
                          {item.customColor !== 'Estandar' && (
                            <span className="text-[9px] text-indigo-400">Shell: {item.customColor}</span>
                          )}
                        </div>
                      </div>
                      <div className="text-slate-400 font-mono">
                        {item.quantity}x <span className="text-slate-300">${item.product.price.toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Subtotals receipt breakdown */}
                <div className="border-t border-slate-850 pt-3 space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-500 font-mono">
                    <span>Subtotal del Hardware:</span>
                    <span className="text-slate-300">${activeOrder.subtotal.toFixed(2)}</span>
                  </div>
                  {activeOrder.discount > 0 && (
                    <div className="flex justify-between text-emerald-400 font-mono font-bold">
                      <span>Descuento aplicado:</span>
                      <span>-${activeOrder.discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-500 font-mono">
                    <span>Costo de Despacho:</span>
                    <span className="text-slate-300">{activeOrder.shipping === 0 ? 'GRATIS' : `$${activeOrder.shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-sm font-black font-mono text-slate-100 border-t border-slate-850 pt-2.5">
                    <span>Total Cancelado:</span>
                    <span className="text-emerald-400">${activeOrder.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Back action */}
            <div className="mt-8 border-t border-slate-800 pt-6 text-right">
              <button
                onClick={() => setCheckoutStep('idle')}
                className="px-6 py-2.5 bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-300 font-bold text-xs rounded-xl transition-all active:scale-95"
              >
                Volver a la Tienda
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
