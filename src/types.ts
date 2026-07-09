export interface Game {
  title: string;
  year: number;
  sales: number; // in millions
  description: string;
}

export interface ConsoleSpecs {
  cpu: string;
  gpu: string;
  ram: string;
  storage: string;
  media: string;
}

export interface ConsoleColorTheme {
  primary: string;   // e.g., 'bg-red-600' or hex/tailwind text classes
  bgCard: string;    // e.g., 'bg-slate-900'
  accentText: string;// e.g., 'text-red-400'
  accentBg: string;  // e.g., 'bg-red-500/10'
  accentBorder: string; // e.g., 'border-red-500/30'
  glowColor: string; // e.g., 'rgba(239, 68, 68, 0.5)'
}

export interface ConsoleData {
  id: string;
  name: string;
  brand: 'Nintendo' | 'Sega' | 'Sony' | 'Microsoft' | 'Atari' | 'Retro';
  generation: number;
  releaseYear: number;
  unitsSold: number; // in millions
  type: 'Sobremesa' | 'Portátil' | 'Híbrida';
  launchPrice: number; // USD
  description: string;
  specs: ConsoleSpecs;
  topGames: Game[];
  colorTheme: ConsoleColorTheme;
  funFact: string;
  retroBootLines: string[];
}

export interface TriviaQuestion {
  id: number;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface StoreProduct {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  condition: 'Nuevo' | 'Reacondicionado' | 'Colección Vintage';
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  stock: number;
  includedItems: string[];
  specs: {
    storage: string;
    controllers: string;
    resolution: string;
  };
}

export interface CartItem {
  product: StoreProduct;
  quantity: number;
  customColor: string;
  hasExtraController: boolean;
  hasExtendedWarranty: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  shippingDetails: {
    fullName: string;
    email: string;
    address: string;
    city: string;
    zipCode: string;
    paymentMethod: string;
  };
  status: 'Procesando' | 'Enviado' | 'En tránsito' | 'Entregado';
  date: string;
  trackingCode: string;
}

