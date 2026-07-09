import { ConsoleData, TriviaQuestion } from './types';

export const CONSOLES_DATA: ConsoleData[] = [
  {
    id: 'atari2600',
    name: 'Atari 2600',
    brand: 'Atari',
    generation: 2,
    releaseYear: 1977,
    unitsSold: 30.0,
    type: 'Sobremesa',
    launchPrice: 199,
    description: 'La consola que popularizó los videojuegos en los hogares de todo el mundo. Originalmente lanzada como Atari VCS (Video Computer System), introdujo el uso de cartuchos intercambiables en lugar de tener juegos pregrabados en la máquina, definiendo la industria moderna de los videojuegos.',
    specs: {
      cpu: 'MOS Technology 6507 a 1.19 MHz',
      gpu: 'Atari Stella TIA (Television Interface Adaptor)',
      ram: '128 bytes (sí, bytes, no KB o MB)',
      storage: 'Ninguno (lectura directa desde cartucho)',
      media: 'Cartucho ROM (usualmente de 2KB a 4KB)'
    },
    topGames: [
      {
        title: 'Pac-Man',
        year: 1982,
        sales: 8.0,
        description: 'A pesar de sus críticas por las limitaciones técnicas, fue el juego más vendido de la consola.'
      },
      {
        title: 'Space Invaders',
        year: 1980,
        sales: 6.2,
        description: 'La adaptación del legendario arcade de Taito duplicó las ventas de la consola.'
      },
      {
        title: 'Pitfall!',
        year: 1982,
        sales: 4.0,
        description: 'Creado por David Crane para Activision, sentó las bases de los juegos de plataformas.'
      }
    ],
    colorTheme: {
      primary: '#D97706', // Brown/wood
      bgCard: '#1E1B18',
      accentText: '#FBBF24',
      accentBg: 'rgba(217, 119, 6, 0.15)',
      accentBorder: 'border-amber-500/30',
      glowColor: 'rgba(217, 119, 6, 0.5)'
    },
    funFact: 'La Atari 2600 se mantuvo en producción comercial activa hasta 1992, logrando un ciclo de vida récord de 14 años y convirtiéndose en una de las marcas más reconocidas de la cultura pop del siglo XX.',
    retroBootLines: [
      'ATARI VCS SYSTEM LNK V1.0',
      'RAM TEST: 128 BYTES OK',
      'TIA VIDEO REGISTER INIT... OK',
      'READY TO RUN CARTRIDGE_ROM'
    ]
  },
  {
    id: 'nes',
    name: 'Nintendo Entertainment System (NES)',
    brand: 'Nintendo',
    generation: 3,
    releaseYear: 1983,
    unitsSold: 61.9,
    type: 'Sobremesa',
    launchPrice: 179,
    description: 'Conocida en Japón como Famicom (Family Computer), la NES rescató por sí sola a la industria estadounidense de los videojuegos tras el colapso de 1983. Estableció estándares fundamentales de hardware, como la cruceta (D-pad), y licenció software creando las bases de franquicias inmortales.',
    specs: {
      cpu: 'Ricoh 2A03 de 8 bits a 1.79 MHz',
      gpu: 'Ricoh 2C02 (PPU) con paleta de 52 colores',
      ram: '2 KB RAM de sistema + 2 KB VRAM',
      storage: 'Ninguno (lectura desde cartucho)',
      media: 'Cartucho ROM de 8 bits'
    },
    topGames: [
      {
        title: 'Super Mario Bros.',
        year: 1985,
        sales: 40.24,
        description: 'El juego que redefinió los videojuegos de plataformas y se convirtió en un ícono cultural global.'
      },
      {
        title: 'Duck Hunt',
        year: 1984,
        sales: 28.3,
        description: 'Aprovechaba la icónica pistola de luz "Zapper", un accesorio revolucionario en su época.'
      },
      {
        title: 'The Legend of Zelda',
        year: 1986,
        sales: 6.5,
        description: 'Primer juego de consola doméstica con batería interna para guardar partidas guardadas.'
      }
    ],
    colorTheme: {
      primary: '#DC2626', // Nintendo Red
      bgCard: '#1E293B',
      accentText: '#EF4444',
      accentBg: 'rgba(220, 38, 38, 0.1)',
      accentBorder: 'border-red-500/30',
      glowColor: 'rgba(220, 38, 38, 0.5)'
    },
    funFact: 'Para evitar el estigma del "colapso de los videojuegos", Nintendo diseñó la versión occidental de la NES para que pareciera un equipo de entretenimiento doméstico en lugar de un juguete, de ahí su carga frontal de cartuchos similar a una videograbadora VHS.',
    retroBootLines: [
      'NINTENDO SYSTEM BOOT V1.3',
      'CPU: RICOH 2A03 8-BIT',
      'VRAM: 2KB DETECTION... PASSED',
      'CHECKING LOCKOUT CHIP (10NES)... DETECTED',
      'LAUNCHING GAME CARTRIDGE...'
    ]
  },
  {
    id: 'genesis',
    name: 'Sega Genesis / Mega Drive',
    brand: 'Sega',
    generation: 4,
    releaseYear: 1988,
    unitsSold: 30.7,
    type: 'Sobremesa',
    launchPrice: 189,
    description: 'La Mega Drive (llamada Genesis en Norteamérica) compitió de tú a tú con Nintendo usando campañas agresivas de marketing bajo el lema "Sega does what Nintendon\'t" ("Sega hace lo que Nintendo no"). Ofrecía una actitud más madura y rebelde y velocidades de juego sin precedentes gracias al "Procesamiento de Blast".',
    specs: {
      cpu: 'Motorola 68000 a 7.67 MHz (16 bits) + Zilog Z80 a 3.58 MHz (coprocesador)',
      gpu: 'VDP (Video Display Processor) de 512 colores (64 en pantalla)',
      ram: '64 KB RAM principal + 64 KB VRAM + 8 KB RAM de audio',
      storage: 'Ninguno (lectura desde cartucho)',
      media: 'Cartucho ROM de 16 bits'
    },
    topGames: [
      {
        title: 'Sonic the Hedgehog 2',
        year: 1992,
        sales: 6.0,
        description: 'Introdujo a Tails y refinó el plataformeo veloz que definió la identidad rebelde de Sega.'
      },
      {
        title: 'Sonic the Hedgehog',
        year: 1991,
        sales: 15.0,
        description: 'El nacimiento de la mascota de Sega, diseñado específicamente para demostrar la velocidad de la CPU.'
      },
      {
        title: 'Aladdin',
        year: 1993,
        sales: 4.0,
        description: 'Con animaciones sobresalientes provistas directamente por los artistas de Walt Disney.'
      }
    ],
    colorTheme: {
      primary: '#2563EB', // Sega Blue
      bgCard: '#0F172A',
      accentText: '#60A5FA',
      accentBg: 'rgba(37, 99, 235, 0.1)',
      accentBorder: 'border-blue-500/30',
      glowColor: 'rgba(37, 99, 235, 0.5)'
    },
    funFact: 'La consola contaba con capacidades de expansión alucinantes en su época, permitiendo conectar la Sega CD para reproducir discos compactos, y la Sega 32X para convertirla en una máquina de 32 bits.',
    retroBootLines: [
      'SEGA MEGA DRIVE SYSTEM BOOT',
      'CPU: MOTOROLA 68000 (16-BIT)',
      'SOUND CO-PROCESSOR: ZILOG Z80',
      'SEGA MASTER SYSTEM COMPATIBILITY ENABLED',
      'PROCESAMIENTO DE BLAST... ACTIVADO',
      'S-E-G-A-!'
    ]
  },
  {
    id: 'snes',
    name: 'Super Nintendo (SNES)',
    brand: 'Nintendo',
    generation: 4,
    releaseYear: 1990,
    unitsSold: 49.1,
    type: 'Sobremesa',
    launchPrice: 199,
    description: 'La Super Famicom (occidentalizada como SNES) consolidó el liderazgo de Nintendo con un procesador de audio de Sony espectacular (SPC700), una paleta de colores inmensa y el Modo 7, que permitía rotar y escalar fondos en 3D simulado. Alberga algunos de los mejores RPG de la historia.',
    specs: {
      cpu: 'Ricoh 5A22 a 3.58 MHz (16 bits)',
      gpu: 'S-PPU de 16 bits, hasta 32,768 colores, soporte Modo 7',
      ram: '128 KB de RAM de trabajo + 64 KB de VRAM + 64 KB de RAM de sonido',
      storage: 'Ninguno (lectura desde cartucho)',
      media: 'Cartucho ROM con soporte de chips de asistencia (DSP, Super FX)'
    },
    topGames: [
      {
        title: 'Super Mario World',
        year: 1990,
        sales: 20.61,
        description: 'La obra maestra de lanzamiento que introdujo a Yoshi y expandió los límites del diseño de niveles.'
      },
      {
        title: 'Super Mario Kart',
        year: 1992,
        sales: 8.76,
        description: 'Dio nacimiento al género de carreras de karts usando la tecnología de renderizado del Modo 7.'
      },
      {
        title: 'Chrono Trigger',
        year: 1995,
        sales: 2.7,
        description: 'Considerado por muchos el mejor RPG de la historia, creado por un "Dream Team" de desarrolladores.'
      }
    ],
    colorTheme: {
      primary: '#7C3AED', // SNES Purple
      bgCard: '#1E293B',
      accentText: '#A78BFA',
      accentBg: 'rgba(124, 58, 237, 0.1)',
      accentBorder: 'border-violet-500/30',
      glowColor: 'rgba(124, 58, 237, 0.5)'
    },
    funFact: 'Algunos cartuchos incluían microchips adicionales dentro del propio plástico para ayudar a la consola con gráficos avanzados. El más famoso es el chip Super FX, que permitió renderizar polígonos 3D reales para el juego Star Fox.',
    retroBootLines: [
      'SUPER NINTENDO SYSTEM CHECK',
      'CPU: RICOH 5A22 16-BIT',
      'DSP SOUND SYSTEM DETECTED (SONY SPC700)',
      'MODE 7 HARDWARE INITIATED... READY',
      'CARTRIDGE DETECTED: READ SUCCESSFUL'
    ]
  },
  {
    id: 'ps1',
    name: 'PlayStation (PS1)',
    brand: 'Sony',
    generation: 5,
    releaseYear: 1994,
    unitsSold: 102.4,
    type: 'Sobremesa',
    launchPrice: 299,
    description: 'Nacida de un acuerdo fallido con Nintendo para crear un lector de CD para la SNES, Sony decidió lanzar su propia consola y cambió la industria para siempre. PlayStation popularizó los gráficos poligonales 3D reales, expandió el mercado hacia adolescentes y adultos con campañas de club nocturno, y coronó el formato CD-ROM.',
    specs: {
      cpu: 'MIPS R3000A de 32 bits a 33.86 MHz',
      gpu: 'GPU dedicada a renderizar polígonos, 16.7 millones de colores',
      ram: '2 MB RAM principal + 1 MB VRAM + 512 KB RAM de sonido',
      storage: 'Memory Cards extraíbles (128 KB)',
      media: 'CD-ROM (doble velocidad, 650 MB de almacenamiento)'
    },
    topGames: [
      {
        title: 'Gran Turismo',
        year: 1997,
        sales: 10.85,
        description: 'Redefinió los simuladores de carreras con un realismo físico asombroso para la época.'
      },
      {
        title: 'Final Fantasy VII',
        year: 1997,
        sales: 10.0,
        description: 'Hizo de la saga Final Fantasy un fenómeno global gracias a cinemáticas CGI espectaculares.'
      },
      {
        title: 'Metal Gear Solid',
        year: 1998,
        sales: 7.0,
        description: 'La obra maestra de espionaje cinematográfico de Hideo Kojima que cambió la narrativa interactiva.'
      }
    ],
    colorTheme: {
      primary: '#4B5563', // Slate Gray
      bgCard: '#111827',
      accentText: '#9CA3AF',
      accentBg: 'rgba(75, 85, 99, 0.1)',
      accentBorder: 'border-gray-500/30',
      glowColor: 'rgba(156, 163, 175, 0.4)'
    },
    funFact: 'Los CD-ROM originales de PlayStation tenían la parte inferior pintada de un color negro brillante icónico. No era por seguridad anticopia, sino un toque estético para que los discos se distinguieran inmediatamente de los CD de audio comunes.',
    retroBootLines: [
      'SONY COMPUTER ENTERTAINMENT INC.',
      'CPU: MIPS R3000A 32-BIT SYSTEM',
      'CD-ROM DRIVE CONTROLLER... VERIFYING SPIN',
      'READING LICENSED DISC FOR REGION: PAL/NTSC',
      'MEMORY CARD EN SLOT 1 DETECTADA (15 BLOQUES)',
      'INICIANDO SOFTWARE...'
    ]
  },
  {
    id: 'n64',
    name: 'Nintendo 64',
    brand: 'Nintendo',
    generation: 5,
    releaseYear: 1996,
    unitsSold: 32.9,
    type: 'Sobremesa',
    launchPrice: 199,
    description: 'La primera consola puramente 3D de Nintendo, diseñada en colaboración con Silicon Graphics. Aunque se aferró tercamente al cartucho en lugar de dar el salto al CD-ROM, el hardware redefinió cómo se controlan los juegos en espacios 3D con la introducción del stick analógico en el mando, la vibración con el Rumble Pak y el soporte nativo para 4 jugadores.',
    specs: {
      cpu: 'NEC VR4300 de 64 bits a 93.75 MHz',
      gpu: 'SGI RCP (Reality Coprocessor) a 62.5 MHz',
      ram: '4 MB de RAM unificada (expandible a 8 MB con el Expansion Pak)',
      storage: 'Controller Pak (tarjeta de memoria en el mando) o cartucho con pila',
      media: 'Cartucho ROM de 64 bits (hasta 64 MB)'
    },
    topGames: [
      {
        title: 'Super Mario 64',
        year: 1996,
        sales: 11.91,
        description: 'Estableció el estándar universal del movimiento y control de cámara en mundos tridimensionales.'
      },
      {
        title: 'The Legend of Zelda: Ocarina of Time',
        year: 1998,
        sales: 7.6,
        description: 'A menudo citado como el mejor videojuego jamás creado; introdujo el enfoque de blanco (Z-targeting).'
      },
      {
        title: 'GoldenEye 007',
        year: 1997,
        sales: 8.0,
        description: 'Demostró que los shooters en primera persona podían triunfar y ser divertidísimos en consolas.'
      }
    ],
    colorTheme: {
      primary: '#10B981', // Emerald/Nintendo 64 Green
      bgCard: '#1E293B',
      accentText: '#34D399',
      accentBg: 'rgba(16, 185, 129, 0.1)',
      accentBorder: 'border-emerald-500/30',
      glowColor: 'rgba(16, 185, 129, 0.5)'
    },
    funFact: 'La N64 fue nombrada originalmente Project Reality durante su desarrollo, y posteriormente Nintendo Ultra 64. Se quitó la palabra "Ultra" antes del lanzamiento global debido a marcas registradas poseídas por Konami.',
    retroBootLines: [
      'NINTENDO ULTRA 64 ARCHITECTURE',
      'CPU: MIPS NEC VR4300 64-BIT PROCESSOR',
      'RAM: 4MB RAMBUS RDRAM DETECTED',
      'EXPANSION PAK DETECTED: FALSE (MANTENIENDO 4MB)',
      'SGI COPROCESSOR INIT GRAPHICS PIPELINE... OK',
      'BOOTING CARTRIDGE...'
    ]
  },
  {
    id: 'ps2',
    name: 'PlayStation 2',
    brand: 'Sony',
    generation: 6,
    releaseYear: 2000,
    unitsSold: 155.0,
    type: 'Sobremesa',
    launchPrice: 299,
    description: 'La consola de sobremesa más vendida de todos los tiempos. Gracias a su potente chip "Emotion Engine", retrocompatibilidad con la PS1 original y un lector de DVD incorporado que costaba menos que la mayoría de reproductores de DVD independientes en la época, se convirtió en el epicentro absoluto del entretenimiento multimedia de los hogares.',
    specs: {
      cpu: 'Emotion Engine a 294.9 MHz (128 bits)',
      gpu: 'Graphics Synthesizer a 147.4 MHz, 4MB de VRAM integrada',
      ram: '32 MB de RDRAM de sistema unificada',
      storage: 'Memory Cards de 8MB (tecnología MagicGate)',
      media: 'DVD-ROM y CD-ROM, soporte para discos de doble capa'
    },
    topGames: [
      {
        title: 'Grand Theft Auto: San Andreas',
        year: 2004,
        sales: 17.33,
        description: 'Un hito cultural de mundo abierto sin precedentes que exprimió al máximo el hardware de la consola.'
      },
      {
        title: 'Gran Turismo 3: A-Spec',
        year: 2001,
        sales: 14.89,
        description: 'Consiguió un fotorrealismo apabullante en el año de lanzamiento de la generación.'
      },
      {
        title: 'Shadow of the Colossus',
        year: 2005,
        sales: 1.5,
        description: 'Una obra de arte minimalista que demostró el poder de la consola para evocar melancolía y escala.'
      }
    ],
    colorTheme: {
      primary: '#1D4ED8', // PS2 Deep Blue
      bgCard: '#090D16',
      accentText: '#3B82F6',
      accentBg: 'rgba(29, 78, 216, 0.15)',
      accentBorder: 'border-blue-600/30',
      glowColor: 'rgba(29, 78, 216, 0.6)'
    },
    funFact: 'Las icónicas columnas blancas que suben y bajan en la pantalla de inicio de la consola representan el historial de juego de tu Memory Card. Mientras más juegos hayas jugado y más tiempo les hayas dedicado, más altas y numerosas serán las torres.',
    retroBootLines: [
      'PLAYSTATION 2 COMPUTER ENTERTAINMENT',
      'CPU: EMOTION ENGINE 128-BIT @ 294.9MHZ',
      'SYSTEM MEMORY: 32MB DIRECT RDRAM',
      'MAGICGATE MEMORY CARD RETRIEVED: YES',
      'READING MEMORY CARD RECORDS... DETECTED 18 SAVES',
      'BOOTING COMPATIBLE DISK...'
    ]
  },
  {
    id: 'gamecube',
    name: 'Nintendo GameCube',
    brand: 'Nintendo',
    generation: 6,
    releaseYear: 2001,
    unitsSold: 21.7,
    type: 'Sobremesa',
    launchPrice: 199,
    description: 'Con su icónica forma de cubo, asa de transporte trasera e inusuales mini-DVD de 8cm para mitigar la piratería, la GameCube fue la máquina de potencia pura de Nintendo. Presentó uno de los mejores mandos de la historia del gaming y un catálogo legendario de exclusivas que hoy en día son piezas de culto de alto valor.',
    specs: {
      cpu: 'IBM PowerPC "Gekko" a 485 MHz',
      gpu: 'ATI "Flipper" a 162 MHz con memoria embebida DRAM',
      ram: '24 MB RAM de sistema + 16 MB A-RAM (memoria auxiliar)',
      storage: 'Memory Cards propietarias (de 59, 251 y 1019 bloques)',
      media: 'Mini DVD propietario de 8cm (1.5 GB de capacidad)'
    },
    topGames: [
      {
        title: 'Super Smash Bros. Melee',
        year: 2001,
        sales: 7.09,
        description: 'El pináculo del juego de lucha competitivo de la consola, con una jugabilidad frenética activa hasta hoy.'
      },
      {
        title: 'The Legend of Zelda: The Wind Waker',
        year: 2002,
        sales: 4.6,
        description: 'Incomprendido en su lanzamiento por sus gráficos Cel-Shading, hoy considerado una obra de arte visual.'
      },
      {
        title: 'Resident Evil 4',
        year: 2005,
        sales: 1.6,
        description: 'Debutó originalmente como exclusivo de GameCube, revolucionando la cámara sobre el hombro.'
      }
    ],
    colorTheme: {
      primary: '#6366F1', // Indigo Purple
      bgCard: '#1E1B29',
      accentText: '#818CF8',
      accentBg: 'rgba(99, 102, 241, 0.1)',
      accentBorder: 'border-indigo-500/30',
      glowColor: 'rgba(99, 102, 241, 0.5)'
    },
    funFact: 'Si mantienes presionado el botón "Z" del mando 1 mientras enciendes la consola, escucharás un sonido de inicio diferente con risas de niños e instrumentos de juguete. Y si conectas cuatro mandos y mantienes presionado "Z" en todos, se escuchará un tema de Kabuki japonés.',
    retroBootLines: [
      'NINTENDO GAMECUBE SYSTEM V1.0',
      'CPU: IBM POWERPC GEKKO AT 485MHZ',
      'GPU: ATI FLIPPER INITIATING GRAPHICS... OK',
      'MEDIA: 8CM PROPRIETARY OPTICAL DISC READ',
      'ENJOY G-AMING!'
    ]
  },
  {
    id: 'xbox',
    name: 'Xbox',
    brand: 'Microsoft',
    generation: 6,
    releaseYear: 2001,
    unitsSold: 24.0,
    type: 'Sobremesa',
    launchPrice: 299,
    description: 'La primera incursión de Microsoft en el hardware de consolas. Construida con una arquitectura de tipo PC (Intel Pentium III y tarjetas gráficas NVIDIA), fue la primera consola en incluir un disco duro interno de fábrica y puerto Ethernet de serie, sentando las bases del multijugador online moderno con el debut de Xbox Live.',
    specs: {
      cpu: 'Intel Pentium III "Coppermine" a 733 MHz',
      gpu: 'NVIDIA NV2A a 233 MHz (soporte para sombreado por hardware)',
      ram: '64 MB DDR SDRAM compartida a 200 MHz',
      storage: 'Disco duro interno de 8 GB o 10 GB (formato FATX)',
      media: 'DVD-ROM, lector de banda ancha Ethernet de serie'
    },
    topGames: [
      {
        title: 'Halo 2',
        year: 2004,
        sales: 8.46,
        description: 'El rey absoluto de Xbox Live, un shooter multijugador que perfeccionó las partidas competitivas modernas.'
      },
      {
        title: 'Halo: Combat Evolved',
        year: 2001,
        sales: 5.0,
        description: 'Redefinió los controles de disparos en consola y convirtió a Xbox en una marca de peso inmediato.'
      },
      {
        title: 'Fable',
        year: 2004,
        sales: 3.0,
        description: 'Un RPG innovador donde las decisiones éticas cambiaban el aspecto físico de tu personaje en tiempo real.'
      }
    ],
    colorTheme: {
      primary: '#10B981', // Xbox Green
      bgCard: '#06130B',
      accentText: '#10B981',
      accentBg: 'rgba(16, 185, 129, 0.1)',
      accentBorder: 'border-emerald-500/30',
      glowColor: 'rgba(16, 185, 129, 0.5)'
    },
    funFact: 'El sistema operativo de la Xbox original estaba basado en una versión muy recortada de Windows 2000. Los desarrolladores programaban usando bibliotecas DirectX, lo que explica de dónde proviene el nombre original "DirectX Box", acortado finalmente a Xbox.',
    retroBootLines: [
      'XBOX KERNEL VERSION 3944',
      'CPU: INTEL PENTIUM III CUSTOM COPROCESSOR',
      'HDD INTEGRITY CHECK... HEALTHY (8.4GB)',
      'DHCP ENET: WIRE ALIVE... REQUESTING IP',
      'XBOX LIVE SUBSCRIPTION STATUS... CONNECTED',
      'STARTING SYSTEM DASHBOARD...'
    ]
  },
  {
    id: 'wii',
    name: 'Nintendo Wii',
    brand: 'Nintendo',
    generation: 7,
    releaseYear: 2006,
    unitsSold: 101.6,
    type: 'Sobremesa',
    launchPrice: 249,
    description: 'Nintendo dio la espalda a la carrera armamentística de potencia de hardware contra Sony y Microsoft para centrarse en un concepto radical: la jugabilidad por sensores de movimiento. Con el mando Wii Remote, la Wii atrajo por igual a niños, abuelos y no-jugadores, convirtiéndose en un éxito de masas arrollador.',
    specs: {
      cpu: 'IBM "Broadway" a 729 MHz de 32 bits',
      gpu: 'ATI "Hollywood" a 243 MHz',
      ram: '88 MB de RAM total (24MB interna 1T-SRAM + 64MB externa GDDR3)',
      storage: '512 MB de memoria Flash integrada (ampliable con tarjetas SD)',
      media: 'Wii Disc de 12cm y discos de GameCube de 8cm'
    },
    topGames: [
      {
        title: 'Wii Sports',
        year: 2006,
        sales: 82.9,
        description: 'Incluido con la consola en Occidente, se convirtió en el juego más vendido en una sola plataforma.'
      },
      {
        title: 'Mario Kart Wii',
        year: 2008,
        sales: 37.38,
        description: 'Hizo un uso brillante del volante accesorio Wii Wheel y el modo de juego en línea.'
      },
      {
        title: 'Super Mario Galaxy',
        year: 2007,
        sales: 12.8,
        description: 'Un viaje gravitacional maravilloso que llevó el plataformeo 3D a cumbres celestiales.'
      }
    ],
    colorTheme: {
      primary: '#0EA5E9', // Sky/Wii Blue
      bgCard: '#1F2937',
      accentText: '#38BDF8',
      accentBg: 'rgba(14, 165, 233, 0.1)',
      accentBorder: 'border-sky-500/30',
      glowColor: 'rgba(14, 165, 233, 0.5)'
    },
    funFact: 'La Wii consume tan poca energía que Nintendo diseñó WiiConnect24, un modo de reposo activo donde la consola se mantenía conectada de noche recibiendo noticias o emails de amigos, iluminando la ranura de disco con un halo azul espectacular.',
    retroBootLines: [
      'WII MENU ARCHITECTURE BUILD 4.3U',
      'CPU: IBM BROADWAY IN PROCESS...',
      'WIFI ENGINE INITIATED... OK',
      'BLUETOOTH CHIP (BROADCOM) ACTIVATED',
      'SENSOR BAR CALIBRATION COMPLETED',
      'PLEASE WEAR THE WRIST STRAP!'
    ]
  },
  {
    id: 'xbox360',
    name: 'Xbox 360',
    brand: 'Microsoft',
    generation: 7,
    releaseYear: 2005,
    unitsSold: 84.0,
    type: 'Sobremesa',
    launchPrice: 299,
    description: 'Xbox 360 se adelantó un año a su rival y definió la era de la alta definición (HD). Trajo una interfaz con pestañas (blades), logros unificados, juegos arcade indie espectaculares con Xbox Live Arcade y sagas colosales. Desgraciadamente estuvo plagada por las infames luces rojas de la muerte (RROD) debidas al sobrecalentamiento.',
    specs: {
      cpu: 'IBM Xenon de 3 núcleos a 3.2 GHz (arquitectura PowerPC)',
      gpu: 'ATI "Xenos" a 500 MHz con memoria eDRAM integrada',
      ram: '512 MB de RAM GDDR3 unificada para CPU y GPU',
      storage: 'Discos duros extraíbles propietarios (20GB hasta 500GB)',
      media: 'DVD-ROM de doble capa, soporte para añadir lector externo HD-DVD'
    },
    topGames: [
      {
        title: 'Halo 3',
        year: 2007,
        sales: 14.5,
        description: 'El fenómeno cultural definitivo que "completó la lucha" y rompió récords de entretenimiento.'
      },
      {
        title: 'Minecraft: Xbox 360 Edition',
        year: 2012,
        sales: 13.0,
        description: 'Demostró que el fenómeno de Mojang tenía una tracción gigantesca en los salones de casa.'
      },
      {
        title: 'Gears of War 2',
        year: 2008,
        sales: 6.0,
        description: 'Estableció el estándar del género de disparos con coberturas cinematográficas.'
      }
    ],
    colorTheme: {
      primary: '#16A34A', // Xbox 360 Green
      bgCard: '#141E15',
      accentText: '#4ADE80',
      accentBg: 'rgba(22, 163, 74, 0.1)',
      accentBorder: 'border-green-500/30',
      glowColor: 'rgba(22, 163, 74, 0.5)'
    },
    funFact: 'Microsoft gastó más de 1,150 millones de dólares para solucionar el problema de las "Tres Luces Rojas de la Muerte" ofreciendo una garantía de 3 años sin costo para todos los afectados, logrando salvar la reputación de la marca a largo plazo.',
    retroBootLines: [
      'XBOX 360 DASHBOARD INITIATING',
      'CPU: TRI-CORE IBM POWERPC XENON',
      'XBOX LIVE CONNECTION SETUP... CHECKING STATUS',
      'RING OF LIGHT HARDWARE CALIBRATION... ALL GREEN',
      'LOGGED IN: RETRO_GAMER_99 (GOLD ACCOUNT)',
      'ACHIEVEMENT UNLOCKED: "CONSOLAS DE VIDEOJUEGOS" (100G)'
    ]
  },
  {
    id: 'ps3',
    name: 'PlayStation 3',
    brand: 'Sony',
    generation: 7,
    releaseYear: 2006,
    unitsSold: 87.4,
    type: 'Sobremesa',
    launchPrice: 499,
    description: 'A pesar de un lanzamiento difícil con un precio estratosférico, la PS3 remontó hasta coronar su generación. Su procesador "Cell" de arquitectura única era increíblemente potente pero difícil de programar. Ofrecía multijugador online gratuito a través del servicio PlayStation Network y lector Blu-ray nativo de fábrica.',
    specs: {
      cpu: 'Cell Broadband Engine (1 PPE + 7 SPEs activos) a 3.2 GHz',
      gpu: 'NVIDIA RSX "Reality Synthesizer" a 550 MHz de 256MB VRAM',
      ram: '256 MB XDR de sistema + 256 MB GDDR3 de memoria gráfica',
      storage: 'Disco duro SATA de 2.5 pulgadas de serie (remplazable por el usuario)',
      media: 'Blu-ray Disc (el formato ganador para alta definición)'
    },
    topGames: [
      {
        title: 'Grand Theft Auto V',
        year: 2013,
        sales: 21.3,
        description: 'La cumbre técnica de la generación que batió récords de recaudación mundiales en 24 horas.'
      },
      {
        title: 'The Last of Us',
        year: 2013,
        sales: 8.0,
        description: 'Obra maestra de Naughty Dog de narrativa postapocalíptica de madurez emocional inédita.'
      },
      {
        title: 'Uncharted 2: Among Thieves',
        year: 2009,
        sales: 6.5,
        description: 'Definió la aventura de acción cinematográfica como si fuera una película interactiva.'
      }
    ],
    colorTheme: {
      primary: '#3F3F46', // Cool gray dark
      bgCard: '#0E1117',
      accentText: '#FFFFFF',
      accentBg: 'rgba(255, 255, 255, 0.05)',
      accentBorder: 'border-zinc-700',
      glowColor: 'rgba(255, 255, 255, 0.3)'
    },
    funFact: 'Debido a la potencia computacional pura de la arquitectura "Cell", la Fuerza Aérea de los Estados Unidos construyó un supercomputador apodado "The Condor Cluster" interconectando 1,760 consolas PlayStation 3 para procesar imágenes satelitales en alta resolución.',
    retroBootLines: [
      'PLAYSTATION 3 KERNEL INITIALIZED',
      'CPU: CELL BROADBAND ENGINE MULTI-CORE ARCHITECTURE',
      'GPU: NVIDIA REALITY SYNTHESIZER READY',
      'BLU-RAY DRIVE: SPINNING... LICENSED MEDIA CONFIRMED',
      'XMB (XROSSMEDIABAR) GUI INI: OK'
    ]
  },
  {
    id: 'switch',
    name: 'Nintendo Switch',
    brand: 'Nintendo',
    generation: 9,
    releaseYear: 2017,
    unitsSold: 143.0,
    type: 'Híbrida',
    launchPrice: 299,
    description: 'Nintendo unificó sus divisiones de sobremesa y portátiles para crear la primera consola híbrida de masas. La Switch puede usarse como portátil de alta definición o colocarse en un dock para jugar en la TV de casa. Con sus mandos acoplables "Joy-Con", resucitó el multijugador local instantáneo en cualquier lugar.',
    specs: {
      cpu: 'Procesador NVIDIA Tegra X1 personalizado a 1.02 GHz',
      gpu: 'GPU NVIDIA de arquitectura Maxwell con núcleos CUDA personalizados',
      ram: '4 GB LPDDR4 compartida para CPU y gráficos',
      storage: '32 GB o 64 GB de memoria Flash eMMC (expandible mediante MicroSD)',
      media: 'Cartucho propietario de Nintendo Switch (Game Card)'
    },
    topGames: [
      {
        title: 'The Legend of Zelda: Breath of the Wild',
        year: 2017,
        sales: 32.0,
        description: 'Revolucionó el diseño de los mundos abiertos ofreciendo libertad de interacción absoluta.'
      },
      {
        title: 'Mario Kart 8 Deluxe',
        year: 2017,
        sales: 62.9,
        description: 'El juego más vendido de la consola, con actualizaciones activas de circuitos durante años.'
      },
      {
        title: 'Animal Crossing: New Horizons',
        year: 2020,
        sales: 45.85,
        description: 'Se convirtió en un salvavidas de escape social global durante la pandemia del COVID-19.'
      }
    ],
    colorTheme: {
      primary: '#EF4444', // Red / Switch Neon Red
      bgCard: '#111827',
      accentText: '#06B6D4', // Neon Cyan
      accentBg: 'rgba(6, 182, 212, 0.08)',
      accentBorder: 'border-cyan-500/30',
      glowColor: 'rgba(239, 68, 68, 0.4)'
    },
    funFact: 'Los cartuchos de los juegos de Nintendo Switch están recubiertos con benzoato de denatonio, el compuesto químico más amargo conocido por el ser humano. Nintendo hizo esto a propósito para evitar que los niños pequeños o las mascotas se traguen accidentalmente los minúsculos juegos.',
    retroBootLines: [
      'NINTENDO SWITCH HORIZON OS INIT',
      'CPU: CUSTOM TEGRA X1 64-BIT PROCESSOR',
      'DOCK STATUS: DISCONNECTED (PORTABLE MODE)',
      'JOY-CON CONTROLLERS: LEFT & RIGHT WIRELESS CONNECTED',
      'BOOT_OK'
    ]
  },
  {
    id: 'ps5',
    name: 'PlayStation 5',
    brand: 'Sony',
    generation: 9,
    releaseYear: 2020,
    unitsSold: 59.0,
    type: 'Sobremesa',
    launchPrice: 499,
    description: 'La PlayStation 5 introdujo tiempos de carga inexistentes gracias a su velocísima unidad de estado sólido (SSD) ultrarrápida. También revolucionó la inmersión de juego con el mando "DualSense", que cuenta con retroalimentación háptica hiperrealista y gatillos adaptativos que ofrecen resistencia física física real al apretarlos.',
    specs: {
      cpu: 'AMD Zen 2 de 8 núcleos a 3.5 GHz (frecuencia variable)',
      gpu: 'AMD RDNA 2 personalizada (36 CUs a 2.23 GHz, 10.28 TFLOPS)',
      ram: '16 GB GDDR6 con ancho de banda de 448 GB/s',
      storage: '825 GB SSD personalizado ultrarrápido (5.5 GB/s lectura nativa)',
      media: 'Ultra HD Blu-ray o Digital Edition sin ranura de discos'
    },
    topGames: [
      {
        title: 'Spider-Man 2',
        year: 2023,
        sales: 11.0,
        description: 'Exprime el SSD con transiciones instantáneas entre héroes y balanceo hiperveloz por Nueva York.'
      },
      {
        title: 'Elden Ring',
        year: 2022,
        sales: 25.0,
        description: 'La obra maestra de mundo abierto de FromSoftware brilla con tiempos de carga mínimos.'
      },
      {
        title: 'Astros Playroom',
        year: 2020,
        sales: 59.0,
        description: 'Preinstalado gratis, es la demostración física más brillante de las capacidades del DualSense.'
      }
    ],
    colorTheme: {
      primary: '#3B82F6', // Sony Blue / PS5 Light Blue
      bgCard: '#0F172A',
      accentText: '#FFFFFF',
      accentBg: 'rgba(59, 130, 246, 0.1)',
      accentBorder: 'border-blue-500/30',
      glowColor: 'rgba(59, 130, 246, 0.6)'
    },
    funFact: 'La textura blanca antideslizante que recubre la carcasa de plástico de la PS5 y el reverso del mando DualSense está compuesta por miles de diminutos micro-grabados repetidos de los icónicos cuatro símbolos de PlayStation: el Círculo, la Cruz, el Cuadrado y el Triángulo.',
    retroBootLines: [
      'SONY PLAYSTATION 5 SYSTEMS BOOTING...',
      'HARDWARE STACK: CUSTOM AMD ZEN 2 @ 3.5GHZ',
      'HIGH SPEED CUSTOM SSD LINK ENCRYPTED (5.5GB/S) ACTIVE',
      'DUALSENSE WIRELESS CONTROL INTERFACE CONNECTED via BT 5.1',
      'PSN NETWORK: OK (SERVER LATENCY: 12MS)',
      'WELCOME TO PLAYSTATION 5'
    ]
  },
  {
    id: 'xboxseriesx',
    name: 'Xbox Series X',
    brand: 'Microsoft',
    generation: 9,
    releaseYear: 2020,
    unitsSold: 28.0,
    type: 'Sobremesa',
    launchPrice: 499,
    description: 'La consola de sobremesa más potente sobre el papel lanzada en su generación, con 12 Teraflops de rendimiento gráfico. Su diseño cúbico de torre de refrigeración silenciosa esconde soporte para Ray Tracing, Quick Resume (para suspender varios juegos simultáneamente y saltar entre ellos en 5 segundos) y un catálogo inmenso unificado gracias a Xbox Game Pass.',
    specs: {
      cpu: 'AMD Zen 2 de 8 núcleos a 3.8 GHz (3.66 GHz con SMT)',
      gpu: 'AMD RDNA 2 personalizada (52 CUs a 1.825 GHz, 12 TFLOPS)',
      ram: '16 GB GDDR6 con bus unificado de memoria',
      storage: '1 TB SSD personalizado NVMe (2.4 GB/s lectura bruta)',
      media: 'Ultra HD Blu-ray y soporte de tarjeta de expansión propietaria Seagate'
    },
    topGames: [
      {
        title: 'Forza Horizon 5',
        year: 2021,
        sales: 38.0,
        description: 'La recreación fotorrealista de México a 4K 60FPS es el escaparate visual definitivo de la consola.'
      },
      {
        title: 'Halo Infinite',
        year: 2021,
        sales: 20.0,
        description: 'Llevó la saga clásica al mundo abierto conservando una jugabilidad competitiva impecable.'
      },
      {
        title: 'Starfield',
        year: 2023,
        sales: 15.0,
        description: 'La colosal ópera espacial de Bethesda de exploración interestelar.'
      }
    ],
    colorTheme: {
      primary: '#22C55E', // Series X Green
      bgCard: '#090D0A',
      accentText: '#4ADE80',
      accentBg: 'rgba(34, 197, 94, 0.1)',
      accentBorder: 'border-green-600/30',
      glowColor: 'rgba(34, 197, 94, 0.6)'
    },
    funFact: 'La Xbox Series X cuenta con un diminuto huevo de pascua en su ventilador superior gigante. Las aletas plásticas de refrigeración interior están pintadas de verde neón por un lado, lo que crea la ilusión óptica tridimensional de que la rejilla emite luz verde constante sin consumir nada de electricidad.',
    retroBootLines: [
      'XBOX SERIES HARDWARE PIPELINE',
      'VELOCITY ARCHITECTURE DETECTED: ACTIVE',
      'CPU: 8X CORES CUSTOM AMD ZEN 2 ACTIVE',
      'GPU POWER: 12 TFLOPS DIRECTX RAY TRACING PIPELINE',
      'QUICK RESUME SLOTS READY: (4 ACTIVE SAVES)',
      'JUMP IN'
    ]
  }
];

export const TRIVIA_QUESTIONS: TriviaQuestion[] = [
  {
    id: 1,
    question: '¿Cuál es la consola de videojuegos de sobremesa más vendida de toda la historia?',
    options: [
      'Nintendo Wii',
      'PlayStation 2',
      'PlayStation 4',
      'Nintendo DS'
    ],
    answerIndex: 1,
    explanation: 'La PlayStation 2 es la reina indiscutible de las consolas de sobremesa, habiendo vendido más de 155 millones de unidades en todo el mundo durante sus 13 años de vida comercial.'
  },
  {
    id: 2,
    question: '¿Qué innovador chip se incluyó directamente en los cartuchos de SNES para renderizar gráficos 3D reales, como los de Star Fox?',
    options: [
      'Super FX',
      'Modo 7 Coprocessor',
      'Sega Blast Chip',
      'Ricoh 5A22 Turbo'
    ],
    answerIndex: 0,
    explanation: 'El chip Super FX era un coprocesador de diseño RISC personalizado que se colocaba en las placas de los cartuchos de Super Nintendo para calcular polígonos 3D simples en tiempo real.'
  },
  {
    id: 3,
    question: 'La Xbox original incluía un sistema operativo y bibliotecas basadas en qué tecnología de desarrollo de PC de Microsoft?',
    options: [
      'Windows ME',
      'ActiveX Control',
      'DirectX',
      'MS-DOS Terminal Suite'
    ],
    answerIndex: 2,
    explanation: 'DirectX inspiró directamente el nombre de "DirectX Box", abreviada finalmente a Xbox. Utilizaba una versión especial de Windows 2000 y DirectX 8.'
  },
  {
    id: 4,
    question: '¿Qué componente químico extremadamente amargo se aplica en los cartuchos de Nintendo Switch para evitar ingestiones?',
    options: [
      'Cianuro de potasio',
      'Benzoato de denatonio',
      'Sulfato de zinc neutro',
      'Aspirina concentrada'
    ],
    answerIndex: 1,
    explanation: 'El benzoato de denatonio es el compuesto químico más amargo del mundo. Es completamente inofensivo para la salud, pero su horrible sabor previene ingestiones accidentales.'
  },
  {
    id: 5,
    question: '¿Qué consola introdujo el disco duro de fábrica por primera vez y puerto Ethernet de serie?',
    options: [
      'PlayStation 2',
      'Sega Dreamcast',
      'Xbox',
      'PlayStation 3'
    ],
    answerIndex: 2,
    explanation: 'La Xbox original de Microsoft de 2001 revolucionó el hardware de consolas al añadir de serie un disco duro interno (de 8 a 10 GB) y puerto Ethernet de banda ancha.'
  },
  {
    id: 6,
    question: '¿Qué significan las icónicas torres blancas que suben y bajan en la pantalla de inicio de PlayStation 2?',
    options: [
      'La capacidad libre del disco duro interno',
      'La cantidad y duración de las partidas guardadas en tu Memory Card',
      'La versión de firmware regional cargada',
      'La velocidad de lectura actual de la lente de DVD'
    ],
    answerIndex: 1,
    explanation: 'Esas torres representan los bloques de memoria y partidas almacenadas en tu Memory Card insertada. Mientras más juegas y guardas, más altas, complejas y densas son las torres en el inicio.'
  }
];
