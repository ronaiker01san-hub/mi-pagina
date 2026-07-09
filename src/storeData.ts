import { StoreProduct } from './types';

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: 'ps5-slim',
    name: 'PlayStation 5 Slim Digital',
    brand: 'Sony',
    price: 449.99,
    originalPrice: 499.99,
    condition: 'Nuevo',
    rating: 4.8,
    reviewsCount: 215,
    image: 'ps5',
    description: 'Experimenta una velocidad de carga sorprendente gracias a su SSD de ultra alta velocidad. Sumérgete en mundos con un nivel de realismo sin precedentes y disfruta de una fluidez espectacular con soporte para 120 fps en pantallas 4K.',
    stock: 12,
    includedItems: [
      'Consola PlayStation 5 Slim (Edición Digital)',
      '1 Mando inalámbrico DualSense original',
      'Cable HDMI de alta velocidad',
      'Cable de alimentación AC y Base vertical de soporte',
      'Cupón digital para Astro Bot'
    ],
    specs: {
      storage: '1 TB SSD ultrarrápido',
      controllers: '1x DualSense con retroalimentación háptica',
      resolution: 'Hasta 4K UHD a 120Hz'
    }
  },
  {
    id: 'switch-oled',
    name: 'Nintendo Switch OLED Modelo Blanco',
    brand: 'Nintendo',
    price: 349.99,
    condition: 'Nuevo',
    rating: 4.9,
    reviewsCount: 142,
    image: 'switch',
    description: 'Disfruta de tus juegos favoritos en cualquier momento y lugar con la brillante pantalla OLED de 7 pulgadas. Cuenta con un soporte ancho ajustable, una base con puerto LAN por cable, 64 GB de almacenamiento interno y audio mejorado.',
    stock: 18,
    includedItems: [
      'Consola Nintendo Switch (Pantalla OLED)',
      '2 Mandos Joy-Con (Izquierdo y Derecho)',
      'Soporte/Dock para TV con puerto LAN',
      'Soporte de Joy-Cons y correas de seguridad',
      'Adaptador de corriente original y Cable HDMI'
    ],
    specs: {
      storage: '64 GB eMMC (expandible hasta 2TB)',
      controllers: '2x Joy-Con desmontables con vibración HD',
      resolution: '720p portátil / 1080p acoplada en Dock'
    }
  },
  {
    id: 'xbox-series-x',
    name: 'Xbox Series X Core Edition',
    brand: 'Microsoft',
    price: 499.99,
    condition: 'Nuevo',
    rating: 4.7,
    reviewsCount: 184,
    image: 'xbox',
    description: 'La Xbox más rápida y potente de la historia. Diseñada para una generación de consolas centrada en el jugador, con arquitectura Velocity para un rendimiento inigualable y Quick Resume para saltar entre juegos al instante.',
    stock: 8,
    includedItems: [
      'Consola Xbox Series X Negra de 1TB',
      '1 Control Inalámbrico Xbox (Carbon Black)',
      'Cable HDMI de velocidad ultra-alta',
      'Cable de alimentación AC',
      '1 mes de prueba de Xbox Game Pass Ultimate'
    ],
    specs: {
      storage: '1 TB Custom NVMe SSD',
      controllers: '1x Control Inalámbrico Xbox Serie S/X',
      resolution: '4K Nativo estable a 60/120 fps'
    }
  },
  {
    id: 'snes-classic',
    name: 'Super Nintendo (SNES) Classic Edition',
    brand: 'Nintendo',
    price: 139.99,
    originalPrice: 159.99,
    condition: 'Colección Vintage',
    rating: 4.9,
    reviewsCount: 95,
    image: 'snes',
    description: 'Revive la época dorada de los 16 bits con esta versión miniatura de la legendaria Super Nintendo. Viene precargada con 21 de los mejores juegos de la historia, incluyendo clásicos icónicos y el inédito Star Fox 2.',
    stock: 5,
    includedItems: [
      'Consola Super Nintendo Classic Edition',
      '2 Mandos clásicos de SNES cableados (clavija original)',
      '21 Juegos legendarios preinstalados',
      'Cable de alimentación Micro-USB',
      'Cable HDMI de alta velocidad'
    ],
    specs: {
      storage: 'Memoria Flash interna (Inmodificable)',
      controllers: '2x Mandos clásicos de Super Nintendo réplica 1:1',
      resolution: '720p HD con filtros CRT scanlines'
    }
  },
  {
    id: 'gba-sp-ips',
    name: 'Game Boy Advance SP Mod IPS v2',
    brand: 'Nintendo',
    price: 159.99,
    condition: 'Reacondicionado',
    rating: 4.9,
    reviewsCount: 78,
    image: 'gba',
    description: 'La legendaria portátil plegable restaurada a mano por expertos. Actualizada con una espectacular pantalla IPS retroiluminada de 10 niveles de brillo, batería nueva de mayor capacidad de 850mAh y carcasa de calidad premium.',
    stock: 4,
    includedItems: [
      'Consola Game Boy Advance SP Reconstruida',
      'Cargador de pared USB dedicado',
      'Funda rígida de protección contra impactos',
      'Cartucho multijuegos "Everdrive Clone" con más de 100 títulos retro'
    ],
    specs: {
      storage: 'Ranura física compatible con cartuchos GB, GBC y GBA',
      controllers: 'Botones y cruceta mecánicos restaurados de alta respuesta',
      resolution: 'Pantalla IPS con escalado perfecto 4x y control de brillo'
    }
  },
  {
    id: 'ps2-collector',
    name: 'PlayStation 2 Slim Coleccionista Pack',
    brand: 'Sony',
    price: 179.99,
    originalPrice: 199.99,
    condition: 'Reacondicionado',
    rating: 4.8,
    reviewsCount: 112,
    image: 'ps2',
    description: 'Consola PS2 Slim (modelo SCPH-70000/90000) totalmente revisada, calibrada de lente láser y restaurada estéticamente. Incluye una tarjeta de memoria programada con cargador de copias de seguridad de juegos directos desde USB.',
    stock: 6,
    includedItems: [
      'Consola PlayStation 2 Slim Negra',
      '1 Mando DualShock 2 original restaurado',
      'Memory Card de 8MB con software libre FreeMcBoot',
      'Cable AV de video compuesto y Adaptador de corriente AC',
      'Pendrive de 32GB con juegos clásicos instalados'
    ],
    specs: {
      storage: 'Lector óptico de DVD/CD y Memory Card de 8MB',
      controllers: '1x Mando DualShock 2 analógico negro',
      resolution: '480i / 480p analógico mediante cable componente'
    }
  },
  {
    id: 'genesis-mini',
    name: 'Sega Genesis Mini 2',
    brand: 'Sega',
    price: 99.99,
    condition: 'Colección Vintage',
    rating: 4.6,
    reviewsCount: 64,
    image: 'sega',
    description: 'La mini réplica oficial de la consola de 16 bits de SEGA. Con hardware de emulación sofisticado provisto por M2, cuenta con 60 juegos clásicos de Genesis y Sega CD, incluyendo gemas de rol y acción arcade arcade.',
    stock: 10,
    includedItems: [
      'Consola Sega Genesis Mini 2',
      '1 Mando clásico oficial de Sega de 6 botones (USB)',
      '60 Juegos legendarios preinstalados',
      'Cable de alimentación USB y Adaptador AC',
      'Cable HDMI de alta definición'
    ],
    specs: {
      storage: 'Memoria Flash interna de emulación oficial M2',
      controllers: '1x Mando réplica USB de 6 botones optimizado',
      resolution: '720p / 480p de alta definición con opciones de ratio'
    }
  },
  {
    id: 'atari-plus',
    name: 'Atari 2600+ Modern Remake',
    brand: 'Atari',
    price: 119.99,
    condition: 'Nuevo',
    rating: 4.5,
    reviewsCount: 32,
    image: 'atari',
    description: 'Un homenaje moderno al hardware original de 1977. La Atari 2600+ lee cartuchos reales tanto de la 2600 como de la 7800 mediante un socket de precisión física y posee conexión HDMI directa, joystick CX40+ y formato expandido 16:9.',
    stock: 7,
    includedItems: [
      'Consola Atari 2600+ con ranura para cartuchos físicos',
      '1 Mando de palanca clásico CX40+ cableado',
      'Cartucho multijuegos "10-in-1" original de Atari',
      'Cable de alimentación USB-C de poder',
      'Cable HDMI'
    ],
    specs: {
      storage: 'Socket físico compatible con cartuchos originales de Atari',
      controllers: '1x Joystick CX40+ réplica original exacta',
      resolution: '720p HDMI con soporte nativo de pantalla ancha'
    }
  }
];
