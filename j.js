/* =========================================================
   AUTO ATLAS — Car Dataset, SVG Studio Renderer & Engine
   ========================================================= */

const BRANDS = [
    {
        id: 'ferrari',
        name: 'Ferrari',
        monogram: 'SF',
        country: 'Italy',
        region: 'Europe',
        founded: 1947,
        hq: 'Maranello',
        accent: '#ef4444',
        tagline: 'Prancing Horse engineering forged on Formula 1 circuits.'
    },
    {
        id: 'lamborghini',
        name: 'Lamborghini',
        monogram: 'LB',
        country: 'Italy',
        region: 'Europe',
        founded: 1963,
        hq: "Sant'Agata Bolognese",
        accent: '#f59e0b',
        tagline: 'Razor-edged Italian drama powered by screaming V12 and V10 hearts.'
    },
    {
        id: 'porsche',
        name: 'Porsche',
        monogram: 'PS',
        country: 'Germany',
        region: 'Europe',
        founded: 1931,
        hq: 'Stuttgart',
        accent: '#e11d48',
        tagline: 'Precision-engineered German sports cars built for road and track alike.'
    },
    {
        id: 'bugatti',
        name: 'Bugatti',
        monogram: 'BG',
        country: 'France',
        region: 'Europe',
        founded: 1909,
        hq: 'Molsheim',
        accent: '#38bdf8',
        tagline: 'Hyper-luxury grand tourers pushing the physics of top speed.'
    },
    {
        id: 'mclaren',
        name: 'McLaren',
        monogram: 'MC',
        country: 'United Kingdom',
        region: 'Europe',
        founded: 1963,
        hq: 'Woking',
        accent: '#fb923c',
        tagline: 'Carbon-monocoque British supercars sculpted by aerodynamic obsession.'
    },
    {
        id: 'aston-martin',
        name: 'Aston Martin',
        monogram: 'AM',
        country: 'United Kingdom',
        region: 'Europe',
        founded: 1913,
        hq: 'Gaydon',
        accent: '#10b981',
        tagline: 'Timeless grand touring elegance paired with thunderous British muscle.'
    },
    {
        id: 'bmw',
        name: 'BMW M',
        monogram: 'BM',
        country: 'Germany',
        region: 'Europe',
        founded: 1916,
        hq: 'Munich',
        accent: '#3b82f6',
        tagline: 'Rear-biased dynamics and twin-turbo inline-six & V8 mastery.'
    },
    {
        id: 'mercedes-amg',
        name: 'Mercedes-AMG',
        monogram: 'AMG',
        country: 'Germany',
        region: 'Europe',
        founded: 1967,
        hq: 'Affalterbach',
        accent: '#2dd4bf',
        tagline: 'One man, one engine — handcrafted German performance and luxury.'
    },
    {
        id: 'audi',
        name: 'Audi Sport',
        monogram: 'RS',
        country: 'Germany',
        region: 'Europe',
        founded: 1909,
        hq: 'Neckarsulm',
        accent: '#f43f5e',
        tagline: 'Quattro all-wheel traction, progressive design, and rapid electric tourers.'
    },
    {
        id: 'koenigsegg',
        name: 'Koenigsegg',
        monogram: 'KS',
        country: 'Sweden',
        region: 'Europe',
        founded: 1994,
        hq: 'Ängelholm',
        accent: '#eab308',
        tagline: 'Megacar breakthroughs from Sweden redefining power-to-weight ratios.'
    },
    {
        id: 'toyota',
        name: 'Toyota Gazoo',
        monogram: 'GR',
        country: 'Japan',
        region: 'Japan',
        founded: 1937,
        hq: 'Toyota City',
        accent: '#dc2626',
        tagline: 'Rally-bred agility, indestructible off-roaders, and driver-focused coupes.'
    },
    {
        id: 'nissan',
        name: 'Nissan',
        monogram: 'NS',
        country: 'Japan',
        region: 'Japan',
        founded: 1933,
        hq: 'Yokohama',
        accent: '#ef4444',
        tagline: 'Japanese street legends led by the twin-turbo GT-R and iconic Z heritage.'
    },
    {
        id: 'honda',
        name: 'Honda',
        monogram: 'HD',
        country: 'Japan',
        region: 'Japan',
        founded: 1948,
        hq: 'Tokyo',
        accent: '#f87171',
        tagline: 'High-revving engineering purity and front-drive Nürburgring records.'
    },
    {
        id: 'ford',
        name: 'Ford Performance',
        monogram: 'FP',
        country: 'United States',
        region: 'USA',
        founded: 1903,
        hq: 'Dearborn',
        accent: '#2563eb',
        tagline: 'American V8 heritage, Le Mans-winning supercars, and desert-ready trucks.'
    },
    {
        id: 'tesla',
        name: 'Tesla',
        monogram: 'TS',
        country: 'United States',
        region: 'USA',
        founded: 2003,
        hq: 'Austin',
        accent: '#06b6d4',
        tagline: 'Tri-motor electric acceleration and software-defined performance.'
    },
    {
        id: 'dodge',
        name: 'Dodge',
        monogram: 'DG',
        country: 'United States',
        region: 'USA',
        founded: 1900,
        hq: 'Auburn Hills',
        accent: '#f97316',
        tagline: 'Unapologetic supercharged American muscle built for straight-line fury.'
    }
];

const BRAND_MODELS = {
    ferrari: [
        {
            id: 'ferrari-sf90-stradale',
            name: 'SF90 Stradale',
            year: 2024,
            category: 'Hypercar',
            bodyStyle: 'hypercar',
            hp: 986,
            zeroToHundred: 2.5,
            topSpeed: 340,
            torque: 800,
            engine: '4.0L Twin-Turbo V8 + 3 E-Motors',
            transmission: '8-Speed F1 DCT',
            drivetrain: 'AWD',
            weight: '1,570 kg',
            price: '$524,800',
            colors: [
                { name: 'Rosso Corsa', hex: '#dc2626', hexDark: '#7f1d1d' },
                { name: 'Giallo Modena', hex: '#eab308', hexDark: '#854d0e' },
                { name: 'Grigio Titanio', hex: '#94a3b8', hexDark: '#334155' }
            ],
            description: "Ferrari's plug-in hybrid flagship blends a twin-turbo V8 with three electric motors for blistering all-wheel-drive launch control and razor-sharp track balance."
        },
        {
            id: 'ferrari-296-gtb',
            name: '296 GTB',
            year: 2024,
            category: 'Supercar',
            bodyStyle: 'supercar',
            hp: 819,
            zeroToHundred: 2.9,
            topSpeed: 330,
            torque: 740,
            engine: '3.0L Twin-Turbo V6 Hybrid',
            transmission: '8-Speed F1 DCT',
            drivetrain: 'RWD',
            weight: '1,470 kg',
            price: '$342,200',
            colors: [
                { name: 'Rosso Imola', hex: '#b91c1c', hexDark: '#450a0a' },
                { name: 'Blu Corsa', hex: '#2563eb', hexDark: '#1e3a8a' },
                { name: 'Bianco Cervino', hex: '#e2e8f0', hexDark: '#64748b' }
            ],
            description: 'A compact, short-wheelbase berlinetta whose 120-degree V6 earns the "Piccolo V12" nickname with instantaneous electric torque fill.'
        },
        {
            id: 'ferrari-12cilindri',
            name: '12Cilindri',
            year: 2025,
            category: 'Sports',
            bodyStyle: 'coupe',
            hp: 819,
            zeroToHundred: 2.9,
            topSpeed: 340,
            torque: 678,
            engine: '6.5L Naturally Aspirated V12',
            transmission: '8-Speed F1 DCT',
            drivetrain: 'RWD',
            weight: '1,560 kg',
            price: '$423,000',
            colors: [
                { name: 'Rosso Rubino', hex: '#9f1239', hexDark: '#4c0519' },
                { name: 'Nero Daytona', hex: '#334155', hexDark: '#0f172a' },
                { name: 'Argento Nurburgring', hex: '#cbd5e1', hexDark: '#475569' }
            ],
            description: 'Revving all the way to 9,500 rpm without turbochargers, the 12Cilindri celebrates front-mid V12 grand touring heritage in retro-futuristic style.'
        },
        {
            id: 'ferrari-purosangue',
            name: 'Purosangue',
            year: 2024,
            category: 'SUV',
            bodyStyle: 'suv',
            hp: 715,
            zeroToHundred: 3.3,
            topSpeed: 310,
            torque: 716,
            engine: '6.5L Naturally Aspirated V12',
            transmission: '8-Speed DCT',
            drivetrain: 'AWD',
            weight: '2,033 kg',
            price: '$402,000',
            colors: [
                { name: 'Nero Purosangue', hex: '#475569', hexDark: '#0f172a' },
                { name: 'Rosso Portofino', hex: '#be123c', hexDark: '#4c0519' },
                { name: 'Verde Zeltweg', hex: '#15803d', hexDark: '#052e16' }
            ],
            description: "Ferrari's first four-door, four-seater pairs active Multimatic spool-valve suspension with an uncompromising naturally aspirated V12."
        },
        {
            id: 'ferrari-daytona-sp3',
            name: 'Daytona SP3',
            year: 2024,
            category: 'Hypercar',
            bodyStyle: 'roadster',
            hp: 829,
            zeroToHundred: 2.8,
            topSpeed: 340,
            torque: 697,
            engine: '6.5L Naturally Aspirated V12',
            transmission: '7-Speed F1 DCT',
            drivetrain: 'RWD',
            weight: '1,485 kg',
            price: '$2,250,000',
            colors: [
                { name: 'Rosso Magma', hex: '#ef4444', hexDark: '#7f1d1d' },
                { name: 'Bianco Artico', hex: '#f1f5f9', hexDark: '#64748b' },
                { name: 'Blu Tour de France', hex: '#1d4ed8', hexDark: '#172554' }
            ],
            description: 'An Icona-series targa tribute to the 1967 Daytona 24 Hours podium sweep, featuring wrap-around louvers and pure V12 acoustics.'
        }
    ],
    lamborghini: [
        {
            id: 'lamborghini-revuelto',
            name: 'Revuelto',
            year: 2025,
            category: 'Hypercar',
            bodyStyle: 'hypercar',
            hp: 1001,
            zeroToHundred: 2.5,
            topSpeed: 350,
            torque: 1062,
            engine: '6.5L V12 + 3 Electric Motors',
            transmission: '8-Speed Transverse DCT',
            drivetrain: 'AWD',
            weight: '1,772 kg',
            price: '$608,358',
            colors: [
                { name: 'Arancio Apodis', hex: '#f97316', hexDark: '#9a3412' },
                { name: 'Verde Scandal', hex: '#84cc16', hexDark: '#3f6212' },
                { name: 'Grigio Acheso', hex: '#64748b', hexDark: '#1e293b' }
            ],
            description: 'The High Performance Electrified Vehicle successor to the Aventador fuses a 9,500-rpm V12 with twin front axial-flux motors.'
        },
        {
            id: 'lamborghini-temerario',
            name: 'Temerario',
            year: 2025,
            category: 'Supercar',
            bodyStyle: 'supercar',
            hp: 907,
            zeroToHundred: 2.7,
            topSpeed: 343,
            torque: 730,
            engine: '4.0L Twin-Turbo V8 + 3 E-Motors',
            transmission: '8-Speed DCT',
            drivetrain: 'AWD',
            weight: '1,690 kg',
            price: '$390,000',
            colors: [
                { name: 'Blu Marinus', hex: '#38bdf8', hexDark: '#0369a1' },
                { name: 'Giallo Inti', hex: '#facc15', hexDark: '#854d0e' },
                { name: 'Nero Noctis', hex: '#334155', hexDark: '#090d16' }
            ],
            description: 'Replacing the Huracán, the Temerario introduces a flat-plane-crank twin-turbo V8 capable of screaming to an astonishing 10,000 rpm.'
        },
        {
            id: 'lamborghini-huracan-tecnica',
            name: 'Huracán Tecnica',
            year: 2024,
            category: 'Supercar',
            bodyStyle: 'supercar',
            hp: 631,
            zeroToHundred: 3.2,
            topSpeed: 325,
            torque: 565,
            engine: '5.2L Naturally Aspirated V10',
            transmission: '7-Speed LDF DCT',
            drivetrain: 'RWD',
            weight: '1,379 kg',
            price: '$244,800',
            colors: [
                { name: 'Verde Selvans', hex: '#22c55e', hexDark: '#14532d' },
                { name: 'Arancio Xanto', hex: '#ea580c', hexDark: '#7c2d12' },
                { name: 'Bianco Monocerus', hex: '#e2e8f0', hexDark: '#475569' }
            ],
            description: 'The purist sweet spot of the Huracán lineage, pairing rear-wheel steering and STO aerodynamics with everyday road poise.'
        },
        {
            id: 'lamborghini-urus-se',
            name: 'Urus SE',
            year: 2025,
            category: 'SUV',
            bodyStyle: 'suv',
            hp: 789,
            zeroToHundred: 3.4,
            topSpeed: 312,
            torque: 950,
            engine: '4.0L Twin-Turbo V8 Plug-In Hybrid',
            transmission: '8-Speed Automatic',
            drivetrain: 'AWD',
            weight: '2,505 kg',
            price: '$262,000',
            colors: [
                { name: 'Arancio Egon', hex: '#f59e0b', hexDark: '#78350f' },
                { name: 'Bianco Sapphirus', hex: '#cbd5e1', hexDark: '#334155' },
                { name: 'Nero Helene', hex: '#475569', hexDark: '#0f172a' }
            ],
            description: 'The electrified Super SUV pairs a reworked twin-turbo V8 with an electric torque-vectoring transfer case for surreal all-weather pace.'
        }
    ],
    porsche: [
        {
            id: 'porsche-911-gt3-rs',
            name: '911 GT3 RS',
            year: 2024,
            category: 'Supercar',
            bodyStyle: 'coupe',
            hp: 518,
            zeroToHundred: 3.2,
            topSpeed: 296,
            torque: 465,
            engine: '4.0L Naturally Aspirated Flat-6',
            transmission: '7-Speed PDK',
            drivetrain: 'RWD',
            weight: '1,450 kg',
            price: '$241,300',
            colors: [
                { name: 'Ice Grey Metallic', hex: '#cbd5e1', hexDark: '#475569' },
                { name: 'Guards Red', hex: '#dc2626', hexDark: '#7f1d1d' },
                { name: 'Python Green', hex: '#16a34a', hexDark: '#14532d' }
            ],
            description: 'Generating 860 kg of downforce with its swan-neck DRS wing and front diffuser, the GT3 RS is a street-legal GT3 race car.'
        },
        {
            id: 'porsche-911-turbo-s',
            name: '911 Turbo S',
            year: 2024,
            category: 'Supercar',
            bodyStyle: 'coupe',
            hp: 640,
            zeroToHundred: 2.7,
            topSpeed: 330,
            torque: 800,
            engine: '3.7L Twin-Turbo Flat-6',
            transmission: '8-Speed PDK',
            drivetrain: 'AWD',
            weight: '1,640 kg',
            price: '$230,400',
            colors: [
                { name: 'Gentian Blue', hex: '#1d4ed8', hexDark: '#172554' },
                { name: 'GT Silver', hex: '#94a3b8', hexDark: '#334155' },
                { name: 'Carmine Red', hex: '#be123c', hexDark: '#4c0519' }
            ],
            description: 'The benchmark all-weather supercar delivers repeatable 2.7-second launches while remaining effortless on a daily commute.'
        },
        {
            id: 'porsche-718-gt4-rs',
            name: '718 Cayman GT4 RS',
            year: 2024,
            category: 'Sports',
            bodyStyle: 'coupe',
            hp: 493,
            zeroToHundred: 3.4,
            topSpeed: 315,
            torque: 450,
            engine: '4.0L Naturally Aspirated Flat-6',
            transmission: '7-Speed PDK',
            drivetrain: 'RWD',
            weight: '1,415 kg',
            price: '$164,200',
            colors: [
                { name: 'Shark Blue', hex: '#0284c7', hexDark: '#0c4a6e' },
                { name: 'Racing Yellow', hex: '#eab308', hexDark: '#713f12' },
                { name: 'Arctic Grey', hex: '#64748b', hexDark: '#1e293b' }
            ],
            description: 'Mid-engine balance meets the 9,000-rpm GT3 flat-six, complete with carbon air intakes directly behind the driver’s ears.'
        },
        {
            id: 'porsche-taycan-turbo-gt',
            name: 'Taycan Turbo GT',
            year: 2025,
            category: 'Electric',
            bodyStyle: 'sedan',
            hp: 1019,
            zeroToHundred: 2.2,
            topSpeed: 305,
            torque: 1240,
            engine: 'Dual-Motor Silicon-Carbide EV',
            transmission: '2-Speed Rear + Direct',
            drivetrain: 'AWD',
            weight: '2,220 kg',
            price: '$230,000',
            colors: [
                { name: 'Purple Sky', hex: '#8b5cf6', hexDark: '#4c1d95' },
                { name: 'Shade Green', hex: '#10b981', hexDark: '#064e3b' },
                { name: 'White', hex: '#f1f5f9', hexDark: '#64748b' }
            ],
            description: 'With Attack Mode pushing over 1,000 horsepower and active Porsche Active Ride suspension, it holds sedan lap records at Laguna Seca and the Nürburgring.'
        },
        {
            id: 'porsche-cayenne-turbo-gt',
            name: 'Cayenne Turbo GT',
            year: 2024,
            category: 'SUV',
            bodyStyle: 'suv',
            hp: 650,
            zeroToHundred: 3.3,
            topSpeed: 305,
            torque: 850,
            engine: '4.0L Twin-Turbo V8',
            transmission: '8-Speed Tiptronic S',
            drivetrain: 'AWD',
            weight: '2,245 kg',
            price: '$196,300',
            colors: [
                { name: 'Algarve Blue', hex: '#2563eb', hexDark: '#1e3a8a' },
                { name: 'Chalk', hex: '#cbd5e1', hexDark: '#475569' },
                { name: 'Carrara White', hex: '#e2e8f0', hexDark: '#64748b' }
            ],
            description: 'A titanium center-exit exhaust, carbon roof, and bespoke chassis geometry make this coupe-SUV handle like a lowered sports sedan.'
        }
    ],
    bugatti: [
        {
            id: 'bugatti-tourbillon',
            name: 'Tourbillon',
            year: 2026,
            category: 'Hypercar',
            bodyStyle: 'hypercar',
            hp: 1775,
            zeroToHundred: 2.0,
            topSpeed: 445,
            torque: 900,
            engine: '8.3L NA V16 + 3 E-Motors',
            transmission: '8-Speed Transverse DCT',
            drivetrain: 'AWD',
            weight: '1,995 kg',
            price: '$4,100,000',
            colors: [
                { name: 'Bugatti French Blue', hex: '#0ea5e9', hexDark: '#0369a1' },
                { name: 'Nocturne Carbon', hex: '#334155', hexDark: '#090d16' },
                { name: 'Rouge Pur', hex: '#be123c', hexDark: '#4c0519' }
            ],
            description: 'Equipped with a Cosworth-developed 9,000-rpm naturally aspirated V16 and Swiss-watchmaker skeletonized instrument cluster.'
        },
        {
            id: 'bugatti-chiron-super-sport',
            name: 'Chiron Super Sport',
            year: 2024,
            category: 'Hypercar',
            bodyStyle: 'hypercar',
            hp: 1578,
            zeroToHundred: 2.4,
            topSpeed: 440,
            torque: 1600,
            engine: '8.0L Quad-Turbo W16',
            transmission: '7-Speed DSG',
            drivetrain: 'AWD',
            weight: '1,978 kg',
            price: '$3,900,000',
            colors: [
                { name: 'Le Patron Orange', hex: '#f97316', hexDark: '#7c2d12' },
                { name: 'Blanc Glacier', hex: '#f1f5f9', hexDark: '#64748b' },
                { name: 'Atlantic Blue', hex: '#2563eb', hexDark: '#172554' }
            ],
            description: 'Long-tail aerodynamics and four sequential turbochargers allow effortless stability well beyond 400 km/h.'
        },
        {
            id: 'bugatti-mistral',
            name: 'W16 Mistral',
            year: 2024,
            category: 'Hypercar',
            bodyStyle: 'roadster',
            hp: 1578,
            zeroToHundred: 2.4,
            topSpeed: 453,
            torque: 1600,
            engine: '8.0L Quad-Turbo W16',
            transmission: '7-Speed DSG',
            drivetrain: 'AWD',
            weight: '1,950 kg',
            price: '$5,000,000',
            colors: [
                { name: 'La Vie en Rose Gold', hex: '#eab308', hexDark: '#713f12' },
                { name: 'Deep Carbon', hex: '#475569', hexDark: '#0f172a' },
                { name: 'Azure Sky', hex: '#38bdf8', hexDark: '#075985' }
            ],
            description: 'The ultimate open-top swan song for the legendary W16 engine, holding the title of fastest roadster ever recorded.'
        },
        {
            id: 'bugatti-bolide',
            name: 'Bolide',
            year: 2024,
            category: 'Hypercar',
            bodyStyle: 'hypercar',
            hp: 1578,
            zeroToHundred: 2.2,
            topSpeed: 380,
            torque: 1600,
            engine: '8.0L Quad-Turbo W16',
            transmission: '7-Speed Sequential',
            drivetrain: 'AWD',
            weight: '1,450 kg',
            price: '$4,300,000',
            colors: [
                { name: 'Agile Blue', hex: '#0284c7', hexDark: '#082f49' },
                { name: 'Signal Yellow', hex: '#facc15', hexDark: '#713f12' },
                { name: 'Crimson Carbon', hex: '#dc2626', hexDark: '#450a0a' }
            ],
            description: 'A track-only carbon monocoque weapon producing nearly three tons of peak aerodynamic downforce.'
        }
    ],
    mclaren: [
        {
            id: 'mclaren-w1',
            name: 'W1',
            year: 2025,
            category: 'Hypercar',
            bodyStyle: 'hypercar',
            hp: 1258,
            zeroToHundred: 2.7,
            topSpeed: 350,
            torque: 1340,
            engine: '4.0L Twin-Turbo V8 Hybrid',
            transmission: '8-Speed DCT',
            drivetrain: 'RWD',
            weight: '1,399 kg',
            price: '$2,100,000',
            colors: [
                { name: 'Papaya Spark', hex: '#f97316', hexDark: '#9a3412' },
                { name: 'Silica White', hex: '#e2e8f0', hexDark: '#475569' },
                { name: 'Aurora Blue', hex: '#3b82f6', hexDark: '#1e3a8a' }
            ],
            description: 'Successor to the F1 and P1, deploying an Active Long Tail rear wing and 1,000 kg of ground-effect downforce strictly to the rear wheels.'
        },
        {
            id: 'mclaren-750s',
            name: '750S',
            year: 2024,
            category: 'Supercar',
            bodyStyle: 'supercar',
            hp: 740,
            zeroToHundred: 2.8,
            topSpeed: 332,
            torque: 800,
            engine: '4.0L Twin-Turbo V8',
            transmission: '7-Speed SSG',
            drivetrain: 'RWD',
            weight: '1,389 kg',
            price: '$324,000',
            colors: [
                { name: 'Ventura Orange', hex: '#fb923c', hexDark: '#9a3412' },
                { name: 'Ludus Blue', hex: '#0ea5e9', hexDark: '#075985' },
                { name: 'Amethyst Black', hex: '#6366f1', hexDark: '#1e1b4b' }
            ],
            description: 'Featherweight Monocage II carbon structure and electro-hydraulic steering deliver telepathic road feel.'
        },
        {
            id: 'mclaren-artura',
            name: 'Artura',
            year: 2025,
            category: 'Supercar',
            bodyStyle: 'supercar',
            hp: 690,
            zeroToHundred: 3.0,
            topSpeed: 330,
            torque: 720,
            engine: '3.0L Twin-Turbo V6 Hybrid',
            transmission: '8-Speed SSG',
            drivetrain: 'RWD',
            weight: '1,498 kg',
            price: '$254,100',
            colors: [
                { name: 'Flux Green', hex: '#10b981', hexDark: '#064e3b' },
                { name: 'Volcano Yellow', hex: '#eab308', hexDark: '#713f12' },
                { name: 'Storm Grey', hex: '#94a3b8', hexDark: '#334155' }
            ],
            description: "McLaren's next-generation carbon architecture combines silent electric city cruising with instant hybrid-assisted throttle response."
        },
        {
            id: 'mclaren-gts',
            name: 'GTS',
            year: 2024,
            category: 'Sports',
            bodyStyle: 'coupe',
            hp: 626,
            zeroToHundred: 3.2,
            topSpeed: 326,
            torque: 630,
            engine: '4.0L Twin-Turbo V8',
            transmission: '7-Speed SSG',
            drivetrain: 'RWD',
            weight: '1,520 kg',
            price: '$219,400',
            colors: [
                { name: 'Lava Grey', hex: '#64748b', hexDark: '#1e293b' },
                { name: 'Mantle Blue', hex: '#2563eb', hexDark: '#1e3a8a' },
                { name: 'Blade Silver', hex: '#cbd5e1', hexDark: '#475569' }
            ],
            description: 'A mid-engine grand tourer with adaptive hydraulic suspension, generous luggage space, and genuine supercar pace.'
        }
    ],
    'aston-martin': [
        {
            id: 'aston-valkyrie',
            name: 'Valkyrie',
            year: 2024,
            category: 'Hypercar',
            bodyStyle: 'hypercar',
            hp: 1139,
            zeroToHundred: 2.5,
            topSpeed: 355,
            torque: 900,
            engine: '6.5L Cosworth V12 Hybrid',
            transmission: '7-Speed Ricardo Sequential',
            drivetrain: 'RWD',
            weight: '1,355 kg',
            price: '$3,500,000',
            colors: [
                { name: 'Aston Racing Green', hex: '#10b981', hexDark: '#064e3b' },
                { name: 'Satin Xenon Grey', hex: '#94a3b8', hexDark: '#334155' },
                { name: 'Hyper Red', hex: '#ef4444', hexDark: '#7f1d1d' }
            ],
            description: 'Co-engineered with Adrian Newey, its full-length Venturi tunnels and 11,100-rpm V12 bring Formula 1 aerodynamics to public roads.'
        },
        {
            id: 'aston-vanquish',
            name: 'Vanquish',
            year: 2025,
            category: 'Sports',
            bodyStyle: 'coupe',
            hp: 824,
            zeroToHundred: 3.3,
            topSpeed: 345,
            torque: 1000,
            engine: '5.2L Twin-Turbo V12',
            transmission: '8-Speed ZF Automatic',
            drivetrain: 'RWD',
            weight: '1,774 kg',
            price: '$429,000',
            colors: [
                { name: 'Buckinghamshire Green', hex: '#059669', hexDark: '#022c22' },
                { name: 'Hammerhead Silver', hex: '#cbd5e1', hexDark: '#475569' },
                { name: 'Oberon Black', hex: '#475569', hexDark: '#0f172a' }
            ],
            description: 'Long-bonnet British grand touring royalty propelled by a thoroughly reinforced V12 producing 1,000 Nm of effortless torque.'
        },
        {
            id: 'aston-vantage',
            name: 'Vantage',
            year: 2025,
            category: 'Sports',
            bodyStyle: 'coupe',
            hp: 656,
            zeroToHundred: 3.5,
            topSpeed: 325,
            torque: 800,
            engine: '4.0L Twin-Turbo V8',
            transmission: '8-Speed ZF Automatic',
            drivetrain: 'RWD',
            weight: '1,605 kg',
            price: '$191,000',
            colors: [
                { name: 'Lime Essence', hex: '#84cc16', hexDark: '#365314' },
                { name: 'Cobalt Blue', hex: '#2563eb', hexDark: '#172554' },
                { name: 'Titanium Grey', hex: '#94a3b8', hexDark: '#334155' }
            ],
            description: 'Wider fenders, Bilstein DTX adaptive dampers, and a massive 153-hp jump transform the Vantage into a true front-engine predator.'
        },
        {
            id: 'aston-dbx707',
            name: 'DBX707',
            year: 2025,
            category: 'SUV',
            bodyStyle: 'suv',
            hp: 697,
            zeroToHundred: 3.3,
            topSpeed: 310,
            torque: 900,
            engine: '4.0L Twin-Turbo V8',
            transmission: '9-Speed Wet-Clutch Auto',
            drivetrain: 'AWD',
            weight: '2,245 kg',
            price: '$249,000',
            colors: [
                { name: 'Podium Green', hex: '#047857', hexDark: '#022c22' },
                { name: 'Neutron White', hex: '#e2e8f0', hexDark: '#64748b' },
                { name: 'Iridescent Emerald', hex: '#14b8a6', hexDark: '#134e4a' }
            ],
            description: 'Hand-finished British cabin luxury paired with carbon-ceramic brakes and wet-clutch launch control.'
        }
    ],
    bmw: [
        {
            id: 'bmw-m4-csl',
            name: 'M4 Competition / CS',
            year: 2025,
            category: 'Sports',
            bodyStyle: 'coupe',
            hp: 543,
            zeroToHundred: 3.4,
            topSpeed: 302,
            torque: 650,
            engine: '3.0L Twin-Turbo Inline-6',
            transmission: '8-Speed M Steptronic',
            drivetrain: 'AWD',
            weight: '1,760 kg',
            price: '$124,675',
            colors: [
                { name: 'Isle of Man Green', hex: '#059669', hexDark: '#064e3b' },
                { name: 'Riviera Blue', hex: '#0ea5e9', hexDark: '#0369a1' },
                { name: 'Brooklyn Grey', hex: '#94a3b8', hexDark: '#334155' }
            ],
            description: 'The S58 twin-turbo inline-six delivers relentless mid-range punch and M xDrive traction with switchable pure rear-wheel-drive mode.'
        },
        {
            id: 'bmw-m3-touring',
            name: 'M3 Competition',
            year: 2025,
            category: 'Sedan',
            bodyStyle: 'sedan',
            hp: 523,
            zeroToHundred: 3.5,
            topSpeed: 290,
            torque: 650,
            engine: '3.0L Twin-Turbo Inline-6',
            transmission: '8-Speed M Steptronic',
            drivetrain: 'AWD',
            weight: '1,780 kg',
            price: '$86,700',
            colors: [
                { name: 'Sao Paulo Yellow', hex: '#eab308', hexDark: '#713f12' },
                { name: 'Tanzanite Blue', hex: '#1d4ed8', hexDark: '#172554' },
                { name: 'Toronto Red', hex: '#dc2626', hexDark: '#7f1d1d' }
            ],
            description: 'Four-door practicality meets flared arches, carbon bucket seats, and chassis precision honed at the Nordschleife.'
        },
        {
            id: 'bmw-m5',
            name: 'M5 (G90)',
            year: 2025,
            category: 'Sedan',
            bodyStyle: 'sedan',
            hp: 717,
            zeroToHundred: 3.5,
            topSpeed: 305,
            torque: 1000,
            engine: '4.4L Twin-Turbo V8 Hybrid',
            transmission: '8-Speed M Steptronic',
            drivetrain: 'AWD',
            weight: '2,445 kg',
            price: '$119,500',
            colors: [
                { name: 'Marina Bay Blue', hex: '#2563eb', hexDark: '#1e3a8a' },
                { name: 'Fire Red', hex: '#ef4444', hexDark: '#7f1d1d' },
                { name: 'Frozen Deep Grey', hex: '#64748b', hexDark: '#1e293b' }
            ],
            description: 'Seventh-generation super-sedan combines M Hybrid V8 punch with rear-axle steering and silent electric urban cruising.'
        },
        {
            id: 'bmw-m2',
            name: 'M2',
            year: 2025,
            category: 'Sports',
            bodyStyle: 'coupe',
            hp: 473,
            zeroToHundred: 4.0,
            topSpeed: 285,
            torque: 600,
            engine: '3.0L Twin-Turbo Inline-6',
            transmission: '6-Speed Manual / 8-Auto',
            drivetrain: 'RWD',
            weight: '1,730 kg',
            price: '$65,500',
            colors: [
                { name: 'Zandvoort Blue', hex: '#38bdf8', hexDark: '#0369a1' },
                { name: 'Vegas Red', hex: '#e11d48', hexDark: '#881337' },
                { name: 'Twilight Purple', hex: '#8b5cf6', hexDark: '#4c1d95' }
            ],
            description: 'Short wheelbase, available 6-speed manual gearbox, and pure rear-wheel drive make the M2 an old-school driver’s hooligan.'
        }
    ],
    'mercedes-amg': [
        {
            id: 'amg-one',
            name: 'AMG ONE',
            year: 2024,
            category: 'Hypercar',
            bodyStyle: 'hypercar',
            hp: 1049,
            zeroToHundred: 2.9,
            topSpeed: 352,
            torque: 900,
            engine: '1.6L F1 V6 Hybrid + 4 E-Motors',
            transmission: '7-Speed Automated Manual',
            drivetrain: 'AWD',
            weight: '1,695 kg',
            price: '$2,720,000',
            colors: [
                { name: 'Hightech Silver', hex: '#cbd5e1', hexDark: '#334155' },
                { name: 'Petronas Teal', hex: '#14b8a6', hexDark: '#134e4a' },
                { name: 'Obsidian Black', hex: '#475569', hexDark: '#090d16' }
            ],
            description: 'An actual Formula 1 power unit spinning to 11,000 rpm, complete with MGU-H, MGU-K, and active hydraulic louvers.'
        },
        {
            id: 'amg-gt-63-pro',
            name: 'AMG GT 63 PRO',
            year: 2025,
            category: 'Supercar',
            bodyStyle: 'coupe',
            hp: 603,
            zeroToHundred: 3.2,
            topSpeed: 317,
            torque: 850,
            engine: '4.0L Handcrafted Biturbo V8',
            transmission: '9-Speed MCT',
            drivetrain: 'AWD',
            weight: '1,950 kg',
            price: '$195,900',
            colors: [
                { name: 'MANUFAKTUR Green Hell', hex: '#22c55e', hexDark: '#14532d' },
                { name: 'Selenite Grey', hex: '#94a3b8', hexDark: '#334155' },
                { name: 'Sun Yellow', hex: '#eab308', hexDark: '#713f12' }
            ],
            description: 'Track-cooled biturbo V8 coupe featuring active roll stabilization, underbody aero vanes, and unmistakable AMG thunder.'
        },
        {
            id: 'amg-c63-se',
            name: 'AMG C 63 S E Performance',
            year: 2024,
            category: 'Sedan',
            bodyStyle: 'sedan',
            hp: 671,
            zeroToHundred: 3.4,
            topSpeed: 280,
            torque: 1020,
            engine: '2.0L Electric-Turbo I4 Hybrid',
            transmission: '9-Speed MCT',
            drivetrain: 'AWD',
            weight: '2,111 kg',
            price: '$86,050',
            colors: [
                { name: 'Alpine Grey', hex: '#cbd5e1', hexDark: '#475569' },
                { name: 'Spectral Blue', hex: '#2563eb', hexDark: '#1e3a8a' },
                { name: 'Patagonia Red', hex: '#dc2626', hexDark: '#7f1d1d' }
            ],
            description: 'Uses an F1-derived electrically assisted exhaust turbocharger and rear-axle electric drive unit for instant launch torque.'
        },
        {
            id: 'amg-g63',
            name: 'AMG G 63',
            year: 2025,
            category: 'SUV',
            bodyStyle: 'suv',
            hp: 577,
            zeroToHundred: 4.3,
            topSpeed: 220,
            torque: 850,
            engine: '4.0L Biturbo V8 Mild Hybrid',
            transmission: '9-Speed TCT',
            drivetrain: 'AWD',
            weight: '2,640 kg',
            price: '$186,100',
            colors: [
                { name: 'Hyper Blue Magno', hex: '#0ea5e9', hexDark: '#0c4a6e' },
                { name: 'Olive Metallic', hex: '#65a30d', hexDark: '#365314' },
                { name: 'Night Magno', hex: '#334155', hexDark: '#090d16' }
            ],
            description: 'Iconic triple-diff-lock off-road architecture paired with side-exit V8 exhausts and active hydraulic suspension.'
        }
    ],
    audi: [
        {
            id: 'audi-r8-gt',
            name: 'R8 V10 Performance GT',
            year: 2024,
            category: 'Supercar',
            bodyStyle: 'supercar',
            hp: 602,
            zeroToHundred: 3.4,
            topSpeed: 320,
            torque: 565,
            engine: '5.2L Naturally Aspirated V10',
            transmission: '7-Speed S tronic',
            drivetrain: 'RWD',
            weight: '1,570 kg',
            price: '$253,290',
            colors: [
                { name: 'Suzuka Grey', hex: '#e2e8f0', hexDark: '#64748b' },
                { name: 'Tango Red', hex: '#dc2626', hexDark: '#7f1d1d' },
                { name: 'Kemora Blue', hex: '#3b82f6', hexDark: '#1e3a8a' }
            ],
            description: 'A rear-wheel-drive limited farewell edition celebrating the howling naturally aspirated 5.2-liter V10.'
        },
        {
            id: 'audi-rs-etron-gt',
            name: 'RS e-tron GT Performance',
            year: 2025,
            category: 'Electric',
            bodyStyle: 'sedan',
            hp: 912,
            zeroToHundred: 2.5,
            topSpeed: 250,
            torque: 1027,
            engine: 'Dual-Motor 800V Electric',
            transmission: '2-Speed Rear + Direct',
            drivetrain: 'AWD',
            weight: '2,395 kg',
            price: '$167,000',
            colors: [
                { name: 'Bedford Green', hex: '#10b981', hexDark: '#064e3b' },
                { name: 'Ascari Blue', hex: '#2563eb', hexDark: '#172554' },
                { name: 'Daytona Grey', hex: '#64748b', hexDark: '#1e293b' }
            ],
            description: "Audi Sport's most powerful production car ever built, blending push-to-pass electric thrust with sculpted grand touring poise."
        },
        {
            id: 'audi-rs6-avant',
            name: 'RS 6 Avant Performance',
            year: 2025,
            category: 'Sedan',
            bodyStyle: 'sedan',
            hp: 621,
            zeroToHundred: 3.4,
            topSpeed: 280,
            torque: 850,
            engine: '4.0L Twin-Turbo V8',
            transmission: '8-Speed Tiptronic',
            drivetrain: 'Quattro AWD',
            weight: '2,090 kg',
            price: '$126,600',
            colors: [
                { name: 'Nardo Grey', hex: '#94a3b8', hexDark: '#334155' },
                { name: 'Sebring Black', hex: '#334155', hexDark: '#090d16' },
                { name: 'Grenadier Red', hex: '#e11d48', hexDark: '#881337' }
            ],
            description: 'Wide-body wagon cult hero offering family cargo utility alongside ferocious twin-turbo V8 Quattro acceleration.'
        },
        {
            id: 'audi-rs-q8',
            name: 'RS Q8 Performance',
            year: 2025,
            category: 'SUV',
            bodyStyle: 'suv',
            hp: 631,
            zeroToHundred: 3.6,
            topSpeed: 305,
            torque: 850,
            engine: '4.0L Twin-Turbo V8',
            transmission: '8-Speed Tiptronic',
            drivetrain: 'Quattro AWD',
            weight: '2,350 kg',
            price: '$136,200',
            colors: [
                { name: 'Chili Red', hex: '#ef4444', hexDark: '#7f1d1d' },
                { name: 'Waitomo Blue', hex: '#1d4ed8', hexDark: '#1e3a8a' },
                { name: 'Mythos Black', hex: '#475569', hexDark: '#0f172a' }
            ],
            description: 'Nürburgring SUV contender equipped with electromechanical active roll stabilization and carbon-ceramic stopping power.'
        }
    ],
    koenigsegg: [
        {
            id: 'koenigsegg-jesko-absolut',
            name: 'Jesko Absolut',
            year: 2025,
            category: 'Hypercar',
            bodyStyle: 'hypercar',
            hp: 1600,
            zeroToHundred: 2.5,
            topSpeed: 500,
            torque: 1500,
            engine: '5.0L Twin-Turbo V8 (E85)',
            transmission: '9-Speed Light Speed Trans.',
            drivetrain: 'RWD',
            weight: '1,390 kg',
            price: '$3,400,000',
            colors: [
                { name: 'Graphite Metallic', hex: '#94a3b8', hexDark: '#1e293b' },
                { name: 'Tang Orange', hex: '#f97316', hexDark: '#7c2d12' },
                { name: 'Crystal White', hex: '#f1f5f9', hexDark: '#64748b' }
            ],
            description: 'Engineered for minimal drag (0.278 Cd) with twin F-15-inspired vertical stabilizers and an ultra-fast 9-speed multi-clutch gearbox.'
        },
        {
            id: 'koenigsegg-gemera',
            name: 'Gemera (HV8)',
            year: 2025,
            category: 'Hypercar',
            bodyStyle: 'coupe',
            hp: 2300,
            zeroToHundred: 1.9,
            topSpeed: 400,
            torque: 2750,
            engine: '5.0L Hot-V V8 + Dark Matter E-Motor',
            transmission: '9-Speed LSTT',
            drivetrain: 'AWD',
            weight: '1,850 kg',
            price: '$2,100,000',
            colors: [
                { name: 'Ares Gold', hex: '#eab308', hexDark: '#713f12' },
                { name: 'Emerald Carbon', hex: '#10b981', hexDark: '#064e3b' },
                { name: 'Moon Silver', hex: '#cbd5e1', hexDark: '#475569' }
            ],
            description: 'The world’s first four-seat Mega-GT, pairing a 2,300-hp V8-hybrid powertrain with room for four full-size adults.'
        },
        {
            id: 'koenigsegg-cc850',
            name: 'CC850',
            year: 2024,
            category: 'Hypercar',
            bodyStyle: 'roadster',
            hp: 1385,
            zeroToHundred: 2.6,
            topSpeed: 440,
            torque: 1385,
            engine: '5.0L Twin-Turbo V8',
            transmission: 'Engage Shift System (6M/9A)',
            drivetrain: 'RWD',
            weight: '1,385 kg',
            price: '$3,650,000',
            colors: [
                { name: 'Silver Moon', hex: '#cbd5e1', hexDark: '#475569' },
                { name: 'Racing Green', hex: '#059669', hexDark: '#022c22' },
                { name: 'Regera Red', hex: '#dc2626', hexDark: '#7f1d1d' }
            ],
            description: 'Features the ingenious Engage Shift System that acts as both a gated 6-speed manual with a clutch pedal and a 9-speed automatic.'
        },
        {
            id: 'koenigsegg-regera',
            name: 'Regera',
            year: 2023,
            category: 'Hypercar',
            bodyStyle: 'hypercar',
            hp: 1500,
            zeroToHundred: 2.8,
            topSpeed: 410,
            torque: 2000,
            engine: '5.0L Twin-Turbo V8 + 3 E-Motors',
            transmission: 'Koenigsegg Direct Drive',
            drivetrain: 'RWD',
            weight: '1,590 kg',
            price: '$1,900,000',
            colors: [
                { name: 'Candy Apple Red', hex: '#ef4444', hexDark: '#7f1d1d' },
                { name: 'Swedish Blue', hex: '#0ea5e9', hexDark: '#0369a1' },
                { name: 'Bare Carbon', hex: '#475569', hexDark: '#090d16' }
            ],
            description: 'Eliminates a traditional multi-gear transmission in favor of a single-speed Direct Drive hydraulic coupling for seamless acceleration.'
        }
    ],
    toyota: [
        {
            id: 'toyota-gr-supra',
            name: 'GR Supra',
            year: 2025,
            category: 'Sports',
            bodyStyle: 'coupe',
            hp: 382,
            zeroToHundred: 3.9,
            topSpeed: 250,
            torque: 499,
            engine: '3.0L Turbo Inline-6',
            transmission: '6-Speed Manual / 8-Auto',
            drivetrain: 'RWD',
            weight: '1,540 kg',
            price: '$56,250',
            colors: [
                { name: 'Renaissance Red', hex: '#ef4444', hexDark: '#7f1d1d' },
                { name: 'Stratosphere Blue', hex: '#2563eb', hexDark: '#172554' },
                { name: 'Absolute Zero', hex: '#f1f5f9', hexDark: '#64748b' }
            ],
            description: 'Short wheelbase, wide track, and a crisp 6-speed manual transmission bring classic rear-drive sports coupe thrills.'
        },
        {
            id: 'toyota-gr86',
            name: 'GR86',
            year: 2025,
            category: 'Sports',
            bodyStyle: 'coupe',
            hp: 228,
            zeroToHundred: 6.1,
            topSpeed: 226,
            torque: 250,
            engine: '2.4L Naturally Aspirated Boxer-4',
            transmission: '6-Speed Manual',
            drivetrain: 'RWD',
            weight: '1,275 kg',
            price: '$30,000',
            colors: [
                { name: 'Track bRed', hex: '#dc2626', hexDark: '#7f1d1d' },
                { name: 'Trueno Blue', hex: '#1d4ed8', hexDark: '#172554' },
                { name: 'Ridge Green', hex: '#15803d', hexDark: '#052e16' }
            ],
            description: 'Lightweight, balanced, and endlessly communicative — an accessible analog sports coupe engineered purely for driving joy.'
        },
        {
            id: 'toyota-gr-corolla',
            name: 'GR Corolla',
            year: 2025,
            category: 'Sports',
            bodyStyle: 'sedan',
            hp: 300,
            zeroToHundred: 4.9,
            topSpeed: 230,
            torque: 400,
            engine: '1.6L Turbo 3-Cylinder',
            transmission: '6-Speed iMT Manual',
            drivetrain: 'GR-FOUR AWD',
            weight: '1,480 kg',
            price: '$38,860',
            colors: [
                { name: 'Supersonic Red', hex: '#e11d48', hexDark: '#881337' },
                { name: 'Heavy Metal', hex: '#94a3b8', hexDark: '#334155' },
                { name: 'Ice Cap', hex: '#e2e8f0', hexDark: '#64748b' }
            ],
            description: 'Packs 300 hp from a fiery 3-cylinder turbo and adjustable torque-splitting AWD into a flared rally hot hatch.'
        },
        {
            id: 'toyota-land-cruiser',
            name: 'Land Cruiser (250)',
            year: 2025,
            category: 'SUV',
            bodyStyle: 'suv',
            hp: 326,
            zeroToHundred: 7.7,
            topSpeed: 185,
            torque: 630,
            engine: '2.4L i-FORCE MAX Hybrid',
            transmission: '8-Speed Automatic',
            drivetrain: 'Full-Time 4WD',
            weight: '2,285 kg',
            price: '$56,450',
            colors: [
                { name: 'Heritage Blue', hex: '#38bdf8', hexDark: '#075985' },
                { name: 'Trail Dust', hex: '#d97706', hexDark: '#78350f' },
                { name: 'Underground', hex: '#64748b', hexDark: '#1e293b' }
            ],
            description: 'Returns to rugged, expedition-ready proportions with locking center/rear differentials and stabilizer bar disconnect.'
        }
    ],
    nissan: [
        {
            id: 'nissan-gtr-nismo',
            name: 'GT-R NISMO',
            year: 2024,
            category: 'Supercar',
            bodyStyle: 'coupe',
            hp: 600,
            zeroToHundred: 2.7,
            topSpeed: 315,
            torque: 652,
            engine: '3.8L Twin-Turbo V6 (VR38)',
            transmission: '6-Speed Dual-Clutch',
            drivetrain: 'ATTESA E-TS AWD',
            weight: '1,725 kg',
            price: '$221,090',
            colors: [
                { name: 'Stealth Gray', hex: '#94a3b8', hexDark: '#334155' },
                { name: 'Bayside Blue', hex: '#2563eb', hexDark: '#172554' },
                { name: 'Pearl White', hex: '#f1f5f9', hexDark: '#64748b' }
            ],
            description: 'Hand-assembled by Takumi master craftsmen, Godzilla uses GT3-spec turbochargers and carbon aero to dominate corners.'
        },
        {
            id: 'nissan-z-nismo',
            name: 'Z NISMO',
            year: 2025,
            category: 'Sports',
            bodyStyle: 'coupe',
            hp: 420,
            zeroToHundred: 3.9,
            topSpeed: 250,
            torque: 521,
            engine: '3.0L Twin-Turbo V6',
            transmission: '9-Speed Automatic',
            drivetrain: 'RWD',
            weight: '1,680 kg',
            price: '$65,750',
            colors: [
                { name: 'Passion Red', hex: '#dc2626', hexDark: '#7f1d1d' },
                { name: 'Ikazuchi Yellow', hex: '#eab308', hexDark: '#713f12' },
                { name: 'Stealth Gray', hex: '#64748b', hexDark: '#1e293b' }
            ],
            description: 'Blends retro 240Z silhouette cues with stiffer NISMO chassis bracing, wider Dunlop rubber, and 420 twin-turbo horses.'
        },
        {
            id: 'nissan-ariya-nismo',
            name: 'Ariya NISMO',
            year: 2025,
            category: 'Electric',
            bodyStyle: 'suv',
            hp: 429,
            zeroToHundred: 4.5,
            topSpeed: 200,
            torque: 600,
            engine: 'Dual-Motor e-4ORCE EV',
            transmission: 'Single-Speed Direct',
            drivetrain: 'AWD',
            weight: '2,220 kg',
            price: '$58,000',
            colors: [
                { name: 'NISMO Stealth Grey', hex: '#94a3b8', hexDark: '#334155' },
                { name: 'Akatsuki Copper', hex: '#ea580c', hexDark: '#7c2d12' },
                { name: 'Midnight Black', hex: '#334155', hexDark: '#090d16' }
            ],
            description: 'Tuned with Formula E-inspired aerodynamics and sharpened e-4ORCE torque vectoring for agile electric crossover dynamics.'
        },
        {
            id: 'nissan-frontier-pro4x',
            name: 'Frontier PRO-4X',
            year: 2025,
            category: 'Truck',
            bodyStyle: 'truck',
            hp: 310,
            zeroToHundred: 7.3,
            topSpeed: 180,
            torque: 381,
            engine: '3.8L Naturally Aspirated V6',
            transmission: '9-Speed Automatic',
            drivetrain: '4WD',
            weight: '2,135 kg',
            price: '$41,770',
            colors: [
                { name: 'Afterburn Orange', hex: '#f97316', hexDark: '#9a3412' },
                { name: 'Tactical Green', hex: '#4d7c0f', hexDark: '#1a2e05' },
                { name: 'Boulder Gray', hex: '#94a3b8', hexDark: '#334155' }
            ],
            description: 'Boxed ladder frame, Bilstein off-road shocks, and a naturally aspirated V6 built for dependable trail duty.'
        }
    ],
    honda: [
        {
            id: 'honda-civic-type-r',
            name: 'Civic Type R (FL5)',
            year: 2025,
            category: 'Sports',
            bodyStyle: 'sedan',
            hp: 315,
            zeroToHundred: 5.0,
            topSpeed: 275,
            torque: 420,
            engine: '2.0L VTEC Turbo I4',
            transmission: '6-Speed Manual',
            drivetrain: 'FWD',
            weight: '1,446 kg',
            price: '$45,595',
            colors: [
                { name: 'Championship White', hex: '#f1f5f9', hexDark: '#64748b' },
                { name: 'Boost Blue', hex: '#0ea5e9', hexDark: '#0369a1' },
                { name: 'Rallye Red', hex: '#dc2626', hexDark: '#7f1d1d' }
            ],
            description: 'The Nürburgring front-wheel-drive record holder combines Dual-Axis front suspension with one of the crispest manual shifters ever made.'
        },
        {
            id: 'honda-nsx-type-s',
            name: 'NSX Type S',
            year: 2023,
            category: 'Supercar',
            bodyStyle: 'supercar',
            hp: 600,
            zeroToHundred: 2.9,
            topSpeed: 307,
            torque: 667,
            engine: '3.5L Twin-Turbo V6 + 3 E-Motors',
            transmission: '9-Speed DCT',
            drivetrain: 'SH-AWD',
            weight: '1,776 kg',
            price: '$171,495',
            colors: [
                { name: 'Gotham Gray Matte', hex: '#64748b', hexDark: '#1e293b' },
                { name: 'Curva Red', hex: '#ef4444', hexDark: '#7f1d1d' },
                { name: 'Indy Yellow', hex: '#facc15', hexDark: '#713f12' }
            ],
            description: 'Limited-run farewell to Honda’s hybrid supercar uses twin front electric motors to actively torque-vector into every apex.'
        },
        {
            id: 'honda-civic-si',
            name: 'Civic Si',
            year: 2025,
            category: 'Sedan',
            bodyStyle: 'sedan',
            hp: 200,
            zeroToHundred: 6.6,
            topSpeed: 220,
            torque: 260,
            engine: '1.5L VTEC Turbo I4',
            transmission: '6-Speed Manual',
            drivetrain: 'FWD',
            weight: '1,339 kg',
            price: '$29,950',
            colors: [
                { name: 'Urban Gray Pearl', hex: '#94a3b8', hexDark: '#334155' },
                { name: 'Rallye Red', hex: '#dc2626', hexDark: '#7f1d1d' },
                { name: 'Crystal Black', hex: '#334155', hexDark: '#090d16' }
            ],
            description: 'Helical limited-slip differential, rev-matching 6-speed manual, and daily fuel efficiency in one sharp sport compact.'
        },
        {
            id: 'honda-prologue-elite',
            name: 'Prologue Elite',
            year: 2025,
            category: 'Electric',
            bodyStyle: 'suv',
            hp: 288,
            zeroToHundred: 5.9,
            topSpeed: 185,
            torque: 451,
            engine: 'Dual-Motor Ultium EV',
            transmission: 'Single-Speed Direct',
            drivetrain: 'AWD',
            weight: '2,390 kg',
            price: '$57,900',
            colors: [
                { name: 'North Shore Pearl', hex: '#38bdf8', hexDark: '#075985' },
                { name: 'Scarlet Red', hex: '#ef4444', hexDark: '#7f1d1d' },
                { name: 'Sonic Gray', hex: '#94a3b8', hexDark: '#334155' }
            ],
            description: "Honda's neo-rugged electric SUV offers smooth all-wheel torque and a spacious, clean-lined cabin."
        }
    ],
    ford: [
        {
            id: 'ford-mustang-gtd',
            name: 'Mustang GTD',
            year: 2025,
            category: 'Supercar',
            bodyStyle: 'coupe',
            hp: 815,
            zeroToHundred: 2.8,
            topSpeed: 325,
            torque: 900,
            engine: '5.2L Supercharged V8',
            transmission: '8-Speed Rear Transaxle DCT',
            drivetrain: 'RWD',
            weight: '1,960 kg',
            price: '$325,000',
            colors: [
                { name: 'Polymimetic Gray', hex: '#64748b', hexDark: '#1e293b' },
                { name: 'Chroma Flame Red', hex: '#dc2626', hexDark: '#7f1d1d' },
                { name: 'Frozen White', hex: '#f1f5f9', hexDark: '#64748b' }
            ],
            description: 'Sub-7-minute Nürburgring Mustang featuring carbon-fiber bodywork, pushrod inboard rear suspension, and a rear transaxle.'
        },
        {
            id: 'ford-gt-mk4',
            name: 'GT Carbon Series',
            year: 2023,
            category: 'Hypercar',
            bodyStyle: 'hypercar',
            hp: 660,
            zeroToHundred: 2.9,
            topSpeed: 348,
            torque: 746,
            engine: '3.5L EcoBoost Twin-Turbo V6',
            transmission: '7-Speed Getrag DCT',
            drivetrain: 'RWD',
            weight: '1,385 kg',
            price: '$500,000',
            colors: [
                { name: 'Liquid Blue', hex: '#2563eb', hexDark: '#172554' },
                { name: 'Triple Yellow', hex: '#eab308', hexDark: '#713f12' },
                { name: 'Frozen White', hex: '#e2e8f0', hexDark: '#475569' }
            ],
            description: 'Le Mans GTE-class winner built around a teardrop carbon tub and dramatic flying buttresses.'
        },
        {
            id: 'ford-mustang-dark-horse',
            name: 'Mustang Dark Horse',
            year: 2025,
            category: 'Sports',
            bodyStyle: 'coupe',
            hp: 500,
            zeroToHundred: 4.0,
            topSpeed: 267,
            torque: 567,
            engine: '5.0L Coyote NA V8',
            transmission: '6-Speed Tremec Manual',
            drivetrain: 'RWD',
            weight: '1,790 kg',
            price: '$63,280',
            colors: [
                { name: 'Blue Ember', hex: '#3b82f6', hexDark: '#1e1b4b' },
                { name: 'Vapor Blue', hex: '#64748b', hexDark: '#1e293b' },
                { name: 'Race Red', hex: '#ef4444', hexDark: '#7f1d1d' }
            ],
            description: 'Naturally aspirated 5.0-liter V8 muscle paired with a titanium-ball Tremec 6-speed and MagneRide track dampers.'
        },
        {
            id: 'ford-f150-raptor-r',
            name: 'F-150 Raptor R',
            year: 2025,
            category: 'Truck',
            bodyStyle: 'truck',
            hp: 720,
            zeroToHundred: 3.7,
            topSpeed: 185,
            torque: 868,
            engine: '5.2L Supercharged Predator V8',
            transmission: '10-Speed SelectShift',
            drivetrain: '4WD',
            weight: '2,698 kg',
            price: '$112,725',
            colors: [
                { name: 'Code Orange', hex: '#f97316', hexDark: '#9a3412' },
                { name: 'Avalanche', hex: '#cbd5e1', hexDark: '#475569' },
                { name: 'Agate Black', hex: '#334155', hexDark: '#090d16' }
            ],
            description: 'Drops the Shelby GT500’s supercharged V8 into a long-travel Fox Live Valve desert-jumping trophy truck.'
        }
    ],
    tesla: [
        {
            id: 'tesla-model-s-plaid',
            name: 'Model S Plaid',
            year: 2025,
            category: 'Electric',
            bodyStyle: 'sedan',
            hp: 1020,
            zeroToHundred: 2.1,
            topSpeed: 322,
            torque: 1420,
            engine: 'Tri-Motor Carbon-Sleeved EV',
            transmission: 'Single-Speed Direct',
            drivetrain: 'AWD',
            weight: '2,162 kg',
            price: '$89,990',
            colors: [
                { name: 'Ultra Red', hex: '#dc2626', hexDark: '#7f1d1d' },
                { name: 'Stealth Grey', hex: '#64748b', hexDark: '#1e293b' },
                { name: 'Pearl White', hex: '#f1f5f9', hexDark: '#64748b' }
            ],
            description: 'Three carbon-sleeved rotors hold peak power well past 250 km/h, delivering quarter-mile times under 9.3 seconds in a five-seat liftback.'
        },
        {
            id: 'tesla-model-3-performance',
            name: 'Model 3 Performance',
            year: 2025,
            category: 'Electric',
            bodyStyle: 'sedan',
            hp: 510,
            zeroToHundred: 3.1,
            topSpeed: 262,
            torque: 741,
            engine: 'Dual-Motor Performance EV',
            transmission: 'Single-Speed Direct',
            drivetrain: 'AWD',
            weight: '1,839 kg',
            price: '$54,990',
            colors: [
                { name: 'Quicksilver', hex: '#cbd5e1', hexDark: '#475569' },
                { name: 'Deep Blue Metallic', hex: '#2563eb', hexDark: '#172554' },
                { name: 'Ultra Red', hex: '#ef4444', hexDark: '#7f1d1d' }
            ],
            description: 'Adaptive damping, staggered forged wheels, and Track Mode V3 give the refreshed Model 3 genuine corner-carving composure.'
        },
        {
            id: 'tesla-model-x-plaid',
            name: 'Model X Plaid',
            year: 2025,
            category: 'SUV',
            bodyStyle: 'suv',
            hp: 1020,
            zeroToHundred: 2.6,
            topSpeed: 262,
            torque: 1420,
            engine: 'Tri-Motor Carbon-Sleeved EV',
            transmission: 'Single-Speed Direct',
            drivetrain: 'AWD',
            weight: '2,455 kg',
            price: '$94,990',
            colors: [
                { name: 'Lunar Silver', hex: '#94a3b8', hexDark: '#334155' },
                { name: 'Solid Black', hex: '#334155', hexDark: '#090d16' },
                { name: 'Ultra Red', hex: '#dc2626', hexDark: '#7f1d1d' }
            ],
            description: 'Falcon-wing doors and six-passenger comfort combined with hypercar-humbling tri-motor acceleration.'
        },
        {
            id: 'tesla-cybertruck-beast',
            name: 'Cyberbeast',
            year: 2025,
            category: 'Truck',
            bodyStyle: 'truck',
            hp: 845,
            zeroToHundred: 2.7,
            topSpeed: 209,
            torque: 1396,
            engine: 'Tri-Motor 800V EV',
            transmission: 'Single-Speed Direct',
            drivetrain: 'AWD',
            weight: '3,104 kg',
            price: '$99,990',
            colors: [
                { name: 'Stainless Steel', hex: '#cbd5e1', hexDark: '#475569' },
                { name: 'Satin Stealth Wrap', hex: '#475569', hexDark: '#0f172a' },
                { name: 'Glacier White Wrap', hex: '#f1f5f9', hexDark: '#94a3b8' }
            ],
            description: 'Cold-rolled stainless-steel exoskeleton, steer-by-wire 4-wheel steering, and tri-motor acceleration faster than most supercars.'
        }
    ],
    dodge: [
        {
            id: 'dodge-challenger-demon-170',
            name: 'Challenger SRT Demon 170',
            year: 2024,
            category: 'Sports',
            bodyStyle: 'coupe',
            hp: 1025,
            zeroToHundred: 1.7,
            topSpeed: 346,
            torque: 1281,
            engine: '6.2L Supercharged HEMI V8',
            transmission: '8-Speed TorqueFlite',
            drivetrain: 'RWD',
            weight: '1,940 kg',
            price: '$96,666',
            colors: [
                { name: 'Plum Crazy', hex: '#8b5cf6', hexDark: '#4c1d95' },
                { name: 'Go Mango', hex: '#f97316', hexDark: '#9a3412' },
                { name: 'TorRed', hex: '#ef4444', hexDark: '#7f1d1d' }
            ],
            description: 'The Last Call drag-strip monster runs on E85 ethanol to produce 1,025 hp and 2.0 G of longitudinal launch force.'
        },
        {
            id: 'dodge-charger-daytona-scat',
            name: 'Charger Daytona Scat Pack',
            year: 2025,
            category: 'Electric',
            bodyStyle: 'coupe',
            hp: 670,
            zeroToHundred: 3.3,
            topSpeed: 217,
            torque: 850,
            engine: 'Dual-Motor 400V Banshee EV',
            transmission: 'Single-Speed Direct',
            drivetrain: 'AWD',
            weight: '2,648 kg',
            price: '$73,190',
            colors: [
                { name: 'Bludicrous', hex: '#2563eb', hexDark: '#172554' },
                { name: 'Peel Out', hex: '#f97316', hexDark: '#7c2d12' },
                { name: 'Diamond Black', hex: '#334155', hexDark: '#090d16' }
            ],
            description: 'Reimagines American muscle for the electric era with widebody coke-bottle styling and Fratzonic chambered sound.'
        },
        {
            id: 'dodge-durango-hellcat',
            name: 'Durango SRT Hellcat',
            year: 2025,
            category: 'SUV',
            bodyStyle: 'suv',
            hp: 710,
            zeroToHundred: 3.5,
            topSpeed: 290,
            torque: 875,
            engine: '6.2L Supercharged HEMI V8',
            transmission: '8-Speed Automatic',
            drivetrain: 'AWD',
            weight: '2,590 kg',
            price: '$101,290',
            colors: [
                { name: 'Destroyer Gray', hex: '#94a3b8', hexDark: '#334155' },
                { name: 'Octane Red', hex: '#be123c', hexDark: '#4c0519' },
                { name: 'White Knuckle', hex: '#f1f5f9', hexDark: '#64748b' }
            ],
            description: 'Three-row SUV seating meets a screaming 710-hp supercharged V8 and 8,700-lb towing capability.'
        },
        {
            id: 'dodge-ram-1500-rho',
            name: 'Ram 1500 RHO',
            year: 2025,
            category: 'Truck',
            bodyStyle: 'truck',
            hp: 540,
            zeroToHundred: 4.6,
            topSpeed: 190,
            torque: 706,
            engine: '3.0L Hurricane Twin-Turbo I6',
            transmission: '8-Speed Automatic',
            drivetrain: '4WD',
            weight: '2,720 kg',
            price: '$69,995',
            colors: [
                { name: 'Flame Red', hex: '#ef4444', hexDark: '#7f1d1d' },
                { name: 'Hydro Blue', hex: '#0ea5e9', hexDark: '#075985' },
                { name: 'Granite Crystal', hex: '#64748b', hexDark: '#1e293b' }
            ],
            description: 'Lighter nose weight and Bilstein Black Hawk e2 adaptive dampers let this twin-turbo Baja truck fly across washes.'
        }
    ]
};

// Merge brands with their models for easy lookup
const CATALOG = BRANDS.map((brand) => ({
    ...brand,
    models: (BRAND_MODELS[brand.id] || []).map((m) => ({
        ...m,
        brandId: brand.id,
        brandName: brand.name,
        brandAccent: brand.accent,
        region: brand.region,
        country: brand.country
    }))
}));

const ALL_MODELS = CATALOG.flatMap((b) => b.models);

// Compute global maxes for normalized spec bars
const MAX_SPECS = {
    hp: Math.max(...ALL_MODELS.map((m) => m.hp)),
    topSpeed: Math.max(...ALL_MODELS.map((m) => m.topSpeed)),
    torque: Math.max(...ALL_MODELS.map((m) => m.torque)),
    minAccel: Math.min(...ALL_MODELS.map((m) => m.zeroToHundred)),
    maxAccel: Math.max(...ALL_MODELS.map((m) => m.zeroToHundred))
};

/* =========================================================
   Inline SVG Side-Profile Car Studio Renderer
   ========================================================= */
const BODY_SHAPES = {
    hypercar: {
        body: 'M 22 104 C 24 91, 44 82, 82 77 L 122 50 C 146 42, 198 42, 232 54 L 274 72 C 296 76, 308 86, 310 100 L 306 109 L 258 109 A 26 26 0 0 0 206 109 L 114 109 A 26 26 0 0 0 62 109 L 24 109 Z',
        cabin: 'M 108 75 L 136 53 C 158 47, 194 48, 218 59 L 238 74 Z',
        wing: 'M 26 78 L 54 78 L 48 86 L 22 86 Z',
        intake: 'M 178 82 L 208 78 L 204 97 L 174 97 Z',
        headlight: 'M 284 82 Q 302 83 306 90 Q 294 92 282 88 Z',
        taillight: 'M 24 89 L 38 89 L 36 95 L 23 95 Z',
        hx: 304,
        hy: 88,
        w1x: 88,
        w2x: 232,
        wy: 109,
        wr: 21
    },
    supercar: {
        body: 'M 24 105 C 26 90, 48 81, 86 76 L 128 50 C 152 44, 196 45, 226 58 L 272 74 C 294 78, 307 88, 309 101 L 305 109 L 258 109 A 25 25 0 0 0 208 109 L 112 109 A 25 25 0 0 0 62 109 L 26 109 Z',
        cabin: 'M 112 75 L 138 54 C 160 49, 192 50, 214 61 L 234 75 Z',
        wing: 'M 30 81 L 48 81 L 45 86 L 28 86 Z',
        intake: 'M 184 83 L 208 81 L 204 96 L 180 96 Z',
        headlight: 'M 283 82 Q 300 84 305 91 Q 292 92 281 88 Z',
        taillight: 'M 25 90 L 40 90 L 39 95 L 25 95 Z',
        hx: 303,
        hy: 89,
        w1x: 87,
        w2x: 233,
        wy: 109,
        wr: 20.5
    },
    roadster: {
        body: 'M 24 105 C 27 89, 48 81, 88 77 L 122 57 L 146 57 L 154 74 L 206 74 L 216 58 L 236 62 L 274 75 C 296 79, 307 88, 309 101 L 305 109 L 258 109 A 25 25 0 0 0 208 109 L 112 109 A 25 25 0 0 0 62 109 L 26 109 Z',
        cabin: 'M 118 75 L 136 58 L 194 60 L 222 74 Z',
        wing: 'M 28 79 L 52 79 L 48 85 L 26 85 Z',
        intake: 'M 180 83 L 205 81 L 201 97 L 176 97 Z',
        headlight: 'M 284 83 Q 301 84 305 91 Q 292 92 281 88 Z',
        taillight: 'M 25 90 L 40 90 L 39 95 L 25 95 Z',
        hx: 303,
        hy: 89,
        w1x: 87,
        w2x: 233,
        wy: 109,
        wr: 20.5
    },
    coupe: {
        body: 'M 24 104 C 26 89, 38 78, 66 74 L 106 47 C 134 40, 180 41, 212 57 L 272 72 C 296 77, 308 88, 309 101 L 305 109 L 258 109 A 25 25 0 0 0 208 109 L 112 109 A 25 25 0 0 0 62 109 L 26 109 Z',
        cabin: 'M 90 73 L 118 50 C 146 45, 178 46, 206 60 L 226 73 Z',
        wing: 'M 28 76 L 44 76 L 42 81 L 27 81 Z',
        intake: 'M 132 86 L 196 86 L 196 90 L 132 90 Z',
        headlight: 'M 284 81 Q 302 83 306 91 Q 293 93 282 88 Z',
        taillight: 'M 25 87 L 42 87 L 41 93 L 25 93 Z',
        hx: 304,
        hy: 88,
        w1x: 87,
        w2x: 233,
        wy: 109,
        wr: 20.5
    },
    sedan: {
        body: 'M 22 104 C 24 85, 34 74, 58 70 L 96 44 C 132 39, 182 40, 216 55 L 276 70 C 298 75, 309 87, 310 100 L 306 109 L 258 109 A 25 25 0 0 0 208 109 L 112 109 A 25 25 0 0 0 62 109 L 24 109 Z',
        cabin: 'M 80 69 L 106 48 C 138 44, 178 45, 208 58 L 228 70 Z',
        wing: '',
        intake: 'M 148 48 L 152 48 L 152 70 L 148 70 Z',
        headlight: 'M 284 80 Q 302 82 307 90 Q 294 92 282 87 Z',
        taillight: 'M 24 84 L 42 84 L 41 91 L 24 91 Z',
        hx: 305,
        hy: 87,
        w1x: 87,
        w2x: 233,
        wy: 109,
        wr: 20.5
    },
    suv: {
        body: 'M 22 101 C 22 76, 30 58, 44 46 L 68 38 C 118 35, 176 36, 208 42 L 236 62 L 284 68 C 302 72, 310 84, 310 99 L 306 107 L 260 107 A 27 27 0 0 0 206 107 L 114 107 A 27 27 0 0 0 60 107 L 24 107 Z',
        cabin: 'M 52 64 L 74 44 C 118 41, 170 42, 200 47 L 222 64 Z',
        wing: '',
        intake: 'M 136 44 L 140 44 L 140 64 L 136 64 Z',
        headlight: 'M 284 76 Q 302 78 307 87 Q 294 89 282 84 Z',
        taillight: 'M 23 72 L 38 72 L 37 83 L 23 83 Z',
        hx: 305,
        hy: 84,
        w1x: 87,
        w2x: 233,
        wy: 107,
        wr: 22.5
    },
    truck: {
        body: 'M 20 100 L 22 66 L 122 66 L 134 38 L 216 38 L 242 64 L 288 68 C 304 72, 310 83, 310 98 L 306 106 L 260 106 A 27 27 0 0 0 206 106 L 114 106 A 27 27 0 0 0 60 106 L 22 106 Z',
        cabin: 'M 142 64 L 148 44 L 210 44 L 232 64 Z',
        wing: '',
        intake: 'M 176 44 L 180 44 L 180 64 L 176 64 Z',
        headlight: 'M 286 74 Q 304 76 308 86 Q 295 88 284 82 Z',
        taillight: 'M 22 72 L 33 72 L 33 86 L 22 86 Z',
        hx: 306,
        hy: 82,
        w1x: 87,
        w2x: 233,
        wy: 106,
        wr: 23
    }
};

function renderWheelSVG(cx, cy, r) {
    const rimR = r * 0.62;
    const hubR = r * 0.2;
    const spokes = [0, 60, 120, 180, 240, 300]
        .map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x2 = (cx + Math.cos(rad) * rimR).toFixed(1);
            const y2 = (cy + Math.sin(rad) * rimR).toFixed(1);
            return `<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>`;
        })
        .join('');

    return `
        <g class="car-wheel">
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#0c1018" stroke="#1e293b" stroke-width="2"/>
            <circle cx="${cx}" cy="${cy}" r="${rimR.toFixed(1)}" fill="#1e293b" stroke="#cbd5e1" stroke-width="1.6"/>
            ${spokes}
            <circle cx="${cx}" cy="${cy}" r="${hubR.toFixed(1)}" fill="#e2e8f0"/>
        </g>
    `;
}

function renderCarSVG(bodyStyle, colorObj, idPrefix) {
    const shape = BODY_SHAPES[bodyStyle] || BODY_SHAPES.coupe;
    const safeId = String(idPrefix).replace(/[^a-zA-Z0-9_-]/g, '');
    const hex = colorObj?.hex || '#3b82f6';
    const hexDark = colorObj?.hexDark || '#1e3a8a';

    return `
        <svg class="car-svg" viewBox="0 0 340 145" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Car profile illustration">
            <defs>
                <linearGradient id="paint-${safeId}" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="${hex}"/>
                    <stop offset="55%" stop-color="${hex}"/>
                    <stop offset="100%" stop-color="${hexDark}"/>
                </linearGradient>
                <linearGradient id="glass-${safeId}" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#334155" stop-opacity="0.92"/>
                    <stop offset="100%" stop-color="#090d16" stop-opacity="0.96"/>
                </linearGradient>
                <linearGradient id="beam-${safeId}" x1="0%" y1="50%" x2="100%" y2="50%">
                    <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.8"/>
                    <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
                </linearGradient>
                <radialGradient id="shadow-${safeId}" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#000000" stop-opacity="0.72"/>
                    <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
                </radialGradient>
            </defs>

            <!-- Ground Shadow -->
            <ellipse cx="166" cy="129" rx="142" ry="10" fill="url(#shadow-${safeId})"/>

            <g class="car-chassis">
                <!-- Headlight Beam -->
                <polygon class="car-headlight-beam"
                    points="${shape.hx},${shape.hy} 340,${shape.hy - 12} 340,${shape.hy + 16}"
                    fill="url(#beam-${safeId})"
                />

                <!-- Aero Wing if applicable -->
                ${shape.wing ? `<path d="${shape.wing}" fill="${hexDark}" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>` : ''}

                <!-- Main Metallic Body -->
                <path d="${shape.body}" fill="url(#paint-${safeId})" stroke="rgba(255,255,255,0.28)" stroke-width="1.3" stroke-linejoin="round"/>

                <!-- Tinted Cabin Glass -->
                <path d="${shape.cabin}" fill="url(#glass-${safeId})" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>

                <!-- Side Intake / Pillar Detail -->
                ${shape.intake ? `<path d="${shape.intake}" fill="rgba(7, 9, 14, 0.55)"/>` : ''}

                <!-- Beltline Highlight -->
                <path d="M 42 84 Q 165 76 286 84" stroke="rgba(255,255,255,0.26)" stroke-width="1.1" stroke-linecap="round"/>

                <!-- Headlight & Taillight -->
                <path d="${shape.headlight}" fill="#e0f2fe"/>
                <path d="${shape.taillight}" fill="#f43f5e"/>
            </g>

            <!-- Alloy Wheels -->
            ${renderWheelSVG(shape.w1x, shape.wy, shape.wr)}
            ${renderWheelSVG(shape.w2x, shape.wy, shape.wr)}
        </svg>
    `;
}

/* =========================================================
   App State & DOM References
   ========================================================= */
const state = {
    search: '',
    region: 'All',
    category: 'All',
    viewMode: 'carousel', // 'carousel' | 'grid'
    activeBrandId: CATALOG[0]?.id || '',
    compareIds: [],
    modalCarId: null,
    modalColorIdx: 0,
    reducedMotion: false
};

const getEl = (id) => (typeof document !== 'undefined' ? document.getElementById(id) : null);

const dom = {
    scrollProgress: getEl('scroll-progress'),
    searchInput: getEl('search-input'),
    searchClear: getEl('search-clear'),
    viewCarouselBtn: getEl('view-carousel'),
    viewGridBtn: getEl('view-grid'),
    compareTrigger: getEl('compare-trigger'),
    compareCount: getEl('compare-count'),
    heroSurpriseBtn: getEl('hero-surprise-btn'),
    statBrands: getEl('stat-brands'),
    statModels: getEl('stat-models'),
    statMaxHp: getEl('stat-max-hp'),
    brandRail: getEl('brand-rail'),
    railPrev: getEl('rail-prev'),
    railNext: getEl('rail-next'),
    regionFilters: getEl('region-filters'),
    categoryFilters: getEl('category-filters'),
    resultsCount: getEl('results-count'),
    resetInlineBtn: getEl('reset-filters-inline'),
    brandsContainer: getEl('brands-container'),
    emptyState: getEl('empty-state'),
    resetFiltersBtn: getEl('reset-filters-btn'),
    carModal: getEl('car-modal'),
    modalClose: getEl('modal-close'),
    modalBrandPill: getEl('modal-brand-pill'),
    modalCategoryPill: getEl('modal-category-pill'),
    modalCarPreview: getEl('modal-car-preview'),
    modalPaintName: getEl('modal-paint-name'),
    modalSwatches: getEl('modal-swatches'),
    modalPrevCar: getEl('modal-prev-car'),
    modalNextCar: getEl('modal-next-car'),
    modalYear: getEl('modal-year'),
    modalTitle: getEl('modal-title'),
    modalPrice: getEl('modal-price'),
    modalDescription: getEl('modal-description'),
    barHpVal: getEl('bar-hp-val'),
    barHpFill: getEl('bar-hp-fill'),
    barAccelVal: getEl('bar-accel-val'),
    barAccelFill: getEl('bar-accel-fill'),
    barSpeedVal: getEl('bar-speed-val'),
    barSpeedFill: getEl('bar-speed-fill'),
    barTorqueVal: getEl('bar-torque-val'),
    barTorqueFill: getEl('bar-torque-fill'),
    modalSpecsGrid: getEl('modal-specs-grid'),
    modalCompareBtn: getEl('modal-compare-btn'),
    compareDock: getEl('compare-dock'),
    compareDockSlots: getEl('compare-dock-slots'),
    compareClearBtn: getEl('compare-clear-btn'),
    compareOpenBtn: getEl('compare-open-btn'),
    compareModal: getEl('compare-modal'),
    compareModalClose: getEl('compare-modal-close'),
    compareModalBody: getEl('compare-modal-body'),
    backToTop: getEl('back-to-top')
};

let revealObserver = null;
let spyObserver = null;

function findModelById(id) {
    return ALL_MODELS.find((m) => m.id === id) || null;
}

function getFilteredCatalog() {
    const query = state.search.trim().toLowerCase();

    return CATALOG.map((brand) => {
        if (state.region !== 'All' && brand.region !== state.region) {
            return null;
        }

        const matchedModels = brand.models.filter((model) => {
            if (state.category !== 'All' && model.category !== state.category) {
                return false;
            }
            if (!query) return true;
            const haystack = `${brand.name} ${brand.country} ${model.name} ${model.category} ${model.engine} ${model.drivetrain}`.toLowerCase();
            return haystack.includes(query);
        });

        if (matchedModels.length === 0) return null;
        return { ...brand, models: matchedModels };
    }).filter(Boolean);
}

/* =========================================================
   Rendering: Brand Rail & Main Catalog
   ========================================================= */
function renderBrandRail(filteredCatalog) {
    if (!dom.brandRail) return;

    dom.brandRail.innerHTML = filteredCatalog
        .map((brand) => {
            const isActive = brand.id === state.activeBrandId;
            return `
                <button
                    class="brand-pill ${isActive ? 'is-active' : ''}"
                    type="button"
                    data-brand-jump="${brand.id}"
                    style="--pill-accent: ${brand.accent}"
                >
                    <span class="brand-pill-dot" aria-hidden="true"></span>
                    <span>${brand.name}</span>
                    <span class="brand-pill-count">${brand.models.length}</span>
                </button>
            `;
        })
        .join('');
}

function renderCarCard(model, idx) {
    const primaryColor = model.colors[0];
    const isCompared = state.compareIds.includes(model.id);
    const delay = Math.min(idx * 55, 280);

    const swatchDots = model.colors
        .map((c) => `<span class="mini-dot" style="background:${c.hex}" title="${c.name}"></span>`)
        .join('');

    return `
        <article
            class="car-card reveal"
            data-car-id="${model.id}"
            style="--brand-accent: ${model.brandAccent}; --reveal-delay: ${delay}ms"
            tabindex="0"
            role="button"
            aria-label="Inspect ${model.brandName} ${model.name}"
        >
            <div class="car-card-top">
                <span class="car-cat-pill">${model.category}</span>
                <span class="car-year">${model.year}</span>
            </div>

            <div class="car-stage">
                ${renderCarSVG(model.bodyStyle, primaryColor, `card-${model.id}`)}
            </div>

            <div class="car-title-row">
                <h3 class="car-name">${model.name}</h3>
                <span class="car-price">${model.price}</span>
            </div>
            <p class="car-engine" title="${model.engine}">${model.engine}</p>

            <div class="car-specs-mini">
                <div class="spec-mini-item">
                    <span class="spec-mini-val">${model.hp} hp</span>
                    <span class="spec-mini-lbl">Power</span>
                </div>
                <div class="spec-mini-item">
                    <span class="spec-mini-val">${model.zeroToHundred}s</span>
                    <span class="spec-mini-lbl">0–100 km/h</span>
                </div>
                <div class="spec-mini-item">
                    <span class="spec-mini-val">${model.topSpeed}</span>
                    <span class="spec-mini-lbl">km/h Top</span>
                </div>
            </div>

            <div class="car-card-actions">
                <div class="car-swatches-mini" aria-hidden="true">${swatchDots}</div>
                <div class="card-btn-group">
                    <button
                        class="card-action-btn ${isCompared ? 'is-compared' : ''}"
                        type="button"
                        data-compare-toggle="${model.id}"
                    >${isCompared ? '✓ Added' : '+ Compare'}</button>
                    <button
                        class="card-action-btn is-inspect"
                        type="button"
                        data-inspect-car="${model.id}"
                    >Inspect</button>
                </div>
            </div>
        </article>
    `;
}

function renderCatalog() {
    const filtered = getFilteredCatalog();
    const totalModels = filtered.reduce((acc, b) => acc + b.models.length, 0);
    const hasFilters = Boolean(state.search.trim() || state.region !== 'All' || state.category !== 'All');

    if (dom.resultsCount) {
        dom.resultsCount.textContent = `Showing ${totalModels} model${totalModels === 1 ? '' : 's'} across ${filtered.length} brand${filtered.length === 1 ? '' : 's'}`;
    }
    if (dom.resetInlineBtn) {
        dom.resetInlineBtn.hidden = !hasFilters;
    }

    if (filtered.length === 0) {
        dom.brandsContainer.innerHTML = '';
        dom.brandRail.innerHTML = '';
        dom.emptyState.hidden = false;
        return;
    }

    dom.emptyState.hidden = true;
    if (!filtered.some((b) => b.id === state.activeBrandId)) {
        state.activeBrandId = filtered[0].id;
    }

    renderBrandRail(filtered);

    const isGrid = state.viewMode === 'grid';
    dom.brandsContainer.classList.toggle('is-grid-mode', isGrid);

    dom.brandsContainer.innerHTML = filtered
        .map((brand) => {
            const cardsHtml = brand.models.map((m, i) => renderCarCard(m, i)).join('');
            return `
                <section
                    id="brand-${brand.id}"
                    class="brand-section reveal"
                    data-brand-section="${brand.id}"
                    style="--brand-accent: ${brand.accent}"
                >
                    <header class="brand-header">
                        <div class="brand-identity">
                            <div class="brand-monogram" aria-hidden="true">${brand.monogram}</div>
                            <div class="brand-title-wrap">
                                <div class="brand-meta-row">
                                    <span class="brand-country-tag">${brand.country}</span>
                                    <span>Est. ${brand.founded}</span>
                                    <span>•</span>
                                    <span>${brand.hq}</span>
                                </div>
                                <h2 class="brand-name">${brand.name}</h2>
                                <p class="brand-tagline">${brand.tagline}</p>
                            </div>
                        </div>

                        <div class="brand-controls">
                            <span class="brand-model-badge">${brand.models.length} Model${brand.models.length === 1 ? '' : 's'}</span>
                            <div class="shelf-arrows">
                                <button class="shelf-btn" type="button" data-shelf-scroll="prev" data-shelf-target="track-${brand.id}" aria-label="Scroll ${brand.name} models left">&#8249;</button>
                                <button class="shelf-btn" type="button" data-shelf-scroll="next" data-shelf-target="track-${brand.id}" aria-label="Scroll ${brand.name} models right">&#8250;</button>
                            </div>
                        </div>
                    </header>

                    <div id="track-${brand.id}" class="models-track ${isGrid ? 'is-grid' : ''}">
                        ${cardsHtml}
                    </div>
                </section>
            `;
        })
        .join('');

    setupObservers();
}

/* =========================================================
   Scroll-Reveal & Scroll-Spy Observers
   ========================================================= */
function setActiveBrandPill(brandId) {
    if (!brandId || state.activeBrandId === brandId) return;
    state.activeBrandId = brandId;
    const pills = dom.brandRail.querySelectorAll('.brand-pill');
    pills.forEach((pill) => {
        const active = pill.dataset.brandJump === brandId;
        pill.classList.toggle('is-active', active);
        if (active) {
            pill.scrollIntoView({ behavior: state.reducedMotion ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
        }
    });
}

function setupObservers() {
    if (revealObserver) revealObserver.disconnect();
    if (spyObserver) spyObserver.disconnect();

    const revealEls = dom.brandsContainer.querySelectorAll('.reveal');
    if (state.reducedMotion || !('IntersectionObserver' in window)) {
        revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
        revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
        );
        revealEls.forEach((el) => revealObserver.observe(el));
    }

    const sections = dom.brandsContainer.querySelectorAll('.brand-section');
    if ('IntersectionObserver' in window) {
        spyObserver = new IntersectionObserver(
            (entries) => {
                let best = null;
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        if (!best || entry.intersectionRatio > best.intersectionRatio) {
                            best = entry;
                        }
                    }
                });
                if (best) {
                    setActiveBrandPill(best.target.dataset.brandSection);
                }
            },
            { rootMargin: '-185px 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
        );
        sections.forEach((sec) => spyObserver.observe(sec));
    }
}

/* =========================================================
   Showroom Detail Modal
   ========================================================= */
function openCarModal(carId, colorIdx = 0) {
    const model = findModelById(carId);
    if (!model) return;

    state.modalCarId = carId;
    state.modalColorIdx = colorIdx;

    const activeColor = model.colors[colorIdx] || model.colors[0];

    dom.carModal.style.setProperty('--brand-accent', model.brandAccent);
    dom.modalBrandPill.textContent = `${model.brandName} • ${model.country}`;
    dom.modalCategoryPill.textContent = model.category;
    dom.modalYear.textContent = `${model.year} MODEL YEAR`;
    dom.modalTitle.textContent = `${model.brandName} ${model.name}`;
    dom.modalPrice.textContent = `Starting at ${model.price}`;
    dom.modalDescription.textContent = model.description;

    // Car studio preview & paint swatches
    renderModalPreview(model, activeColor);
    renderModalSwatches(model, colorIdx);

    // Spec bars (reset then animate width on next frame)
    dom.barHpVal.textContent = `${model.hp.toLocaleString()} hp`;
    dom.barAccelVal.textContent = `${model.zeroToHundred} s`;
    dom.barSpeedVal.textContent = `${model.topSpeed} km/h`;
    dom.barTorqueVal.textContent = `${model.torque.toLocaleString()} Nm`;

    const hpPct = Math.round((model.hp / MAX_SPECS.hp) * 100);
    const accelPct = Math.max(
        18,
        Math.round(((MAX_SPECS.maxAccel - model.zeroToHundred) / (MAX_SPECS.maxAccel - MAX_SPECS.minAccel)) * 82 + 18)
    );
    const speedPct = Math.round((model.topSpeed / MAX_SPECS.topSpeed) * 100);
    const torquePct = Math.round((model.torque / MAX_SPECS.torque) * 100);

    [dom.barHpFill, dom.barAccelFill, dom.barSpeedFill, dom.barTorqueFill].forEach((el) => {
        el.style.width = '0%';
    });
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            dom.barHpFill.style.width = `${hpPct}%`;
            dom.barAccelFill.style.width = `${accelPct}%`;
            dom.barSpeedFill.style.width = `${speedPct}%`;
            dom.barTorqueFill.style.width = `${torquePct}%`;
        });
    });

    // Detailed specs grid
    const specs = [
        ['Powertrain', model.engine],
        ['Transmission', model.transmission],
        ['Drivetrain', model.drivetrain],
        ['Curb Weight', model.weight],
        ['Body Style', model.bodyStyle.charAt(0).toUpperCase() + model.bodyStyle.slice(1)],
        ['Origin', model.country]
    ];
    dom.modalSpecsGrid.innerHTML = specs
        .map(
            ([label, value]) => `
            <div class="spec-box">
                <span class="spec-box-label">${label}</span>
                <span class="spec-box-value">${value}</span>
            </div>
        `
        )
        .join('');

    updateModalCompareButton();

    dom.carModal.hidden = false;
    requestAnimationFrame(() => dom.carModal.classList.add('is-open'));
    document.body.classList.add('modal-open');
}

function renderModalPreview(model, colorObj) {
    dom.modalCarPreview.innerHTML = renderCarSVG(model.bodyStyle, colorObj, `modal-${model.id}`);
    dom.modalPaintName.textContent = colorObj.name;
}

function renderModalSwatches(model, activeIdx) {
    dom.modalSwatches.innerHTML = model.colors
        .map(
            (color, idx) => `
            <button
                class="paint-swatch ${idx === activeIdx ? 'is-active' : ''}"
                type="button"
                style="background: ${color.hex}"
                data-swatch-idx="${idx}"
                title="${color.name}"
                aria-label="Select ${color.name} paint"
                aria-checked="${idx === activeIdx}"
                role="radio"
            ></button>
        `
        )
        .join('');
}

function updateModalCompareButton() {
    if (!state.modalCarId) return;
    const isAdded = state.compareIds.includes(state.modalCarId);
    dom.modalCompareBtn.textContent = isAdded ? '✓ In Compare Garage (Click to Remove)' : '+ Add to Compare';
}

function closeCarModal() {
    dom.carModal.classList.remove('is-open');
    setTimeout(() => {
        if (!dom.carModal.classList.contains('is-open')) {
            dom.carModal.hidden = true;
            state.modalCarId = null;
            if (!dom.compareModal.classList.contains('is-open')) {
                document.body.classList.remove('modal-open');
            }
        }
    }, 260);
}

function stepModalCar(direction) {
    if (!state.modalCarId) return;
    const current = findModelById(state.modalCarId);
    if (!current) return;
    const brand = CATALOG.find((b) => b.id === current.brandId);
    const list = brand ? brand.models : ALL_MODELS;
    const idx = list.findIndex((m) => m.id === current.id);
    const nextIdx = (idx + direction + list.length) % list.length;
    openCarModal(list[nextIdx].id, 0);
}

/* =========================================================
   Compare Garage & Side-by-Side Modal
   ========================================================= */
function toggleCompareCar(carId) {
    const existingIdx = state.compareIds.indexOf(carId);
    if (existingIdx !== -1) {
        state.compareIds.splice(existingIdx, 1);
    } else {
        if (state.compareIds.length >= 2) {
            state.compareIds.shift();
        }
        state.compareIds.push(carId);
    }

    syncCompareUI();
}

function syncCompareUI() {
    const count = state.compareIds.length;
    dom.compareCount.textContent = String(count);

    // Update card buttons in place without re-rendering whole DOM
    document.querySelectorAll('[data-compare-toggle]').forEach((btn) => {
        const id = btn.dataset.compareToggle;
        const added = state.compareIds.includes(id);
        btn.classList.toggle('is-compared', added);
        btn.textContent = added ? '✓ Added' : '+ Compare';
    });

    updateModalCompareButton();

    if (count === 0) {
        dom.compareDock.hidden = true;
        return;
    }

    dom.compareDock.hidden = false;
    const slotsHtml = [0, 1]
        .map((slotIdx) => {
            const id = state.compareIds[slotIdx];
            const model = id ? findModelById(id) : null;
            if (!model) {
                return `<div class="compare-slot is-empty">Select vehicle ${slotIdx + 1}</div>`;
            }
            return `
                <div class="compare-slot">
                    <span class="brand-pill-dot" style="background:${model.brandAccent}"></span>
                    <span>${model.brandName} ${model.name}</span>
                    <button class="compare-slot-remove" type="button" data-compare-remove="${model.id}" aria-label="Remove ${model.name} from compare">&times;</button>
                </div>
            `;
        })
        .join('');

    dom.compareDockSlots.innerHTML = slotsHtml;
    dom.compareOpenBtn.textContent = `Compare (${count}/2)`;
    dom.compareOpenBtn.disabled = count < 2;
}

function openCompareModal() {
    if (state.compareIds.length < 2) return;
    const carA = findModelById(state.compareIds[0]);
    const carB = findModelById(state.compareIds[1]);
    if (!carA || !carB) return;

    const metrics = [
        { label: 'Horsepower', valA: `${carA.hp} hp`, valB: `${carB.hp} hp`, winA: carA.hp > carB.hp, winB: carB.hp > carA.hp },
        { label: '0–100 km/h', valA: `${carA.zeroToHundred} s`, valB: `${carB.zeroToHundred} s`, winA: carA.zeroToHundred < carB.zeroToHundred, winB: carB.zeroToHundred < carA.zeroToHundred },
        { label: 'Top Speed', valA: `${carA.topSpeed} km/h`, valB: `${carB.topSpeed} km/h`, winA: carA.topSpeed > carB.topSpeed, winB: carB.topSpeed > carA.topSpeed },
        { label: 'Peak Torque', valA: `${carA.torque} Nm`, valB: `${carB.torque} Nm`, winA: carA.torque > carB.torque, winB: carB.torque > carA.torque },
        { label: 'Engine', valA: carA.engine, valB: carB.engine, winA: false, winB: false },
        { label: 'Drivetrain', valA: carA.drivetrain, valB: carB.drivetrain, winA: false, winB: false },
        { label: 'Curb Weight', valA: carA.weight, valB: carB.weight, winA: false, winB: false },
        { label: 'Starting Price', valA: carA.price, valB: carB.price, winA: false, winB: false }
    ];

    const renderColumn = (car, isA) => `
        <div class="compare-car-col" style="--brand-accent: ${car.brandAccent}">
            <div class="compare-car-preview">
                ${renderCarSVG(car.bodyStyle, car.colors[0], `cmp-${isA ? 'a' : 'b'}-${car.id}`)}
            </div>
            <div class="compare-car-brand">${car.brandName} • ${car.year}</div>
            <h3 class="compare-car-name">${car.name}</h3>
            <div class="compare-rows">
                ${metrics
                    .map((m) => {
                        const win = isA ? m.winA : m.winB;
                        const val = isA ? m.valA : m.valB;
                        return `
                            <div class="compare-row ${win ? 'is-winner' : ''}">
                                <span>${m.label}</span>
                                <strong>${val}</strong>
                            </div>
                        `;
                    })
                    .join('')}
            </div>
        </div>
    `;

    dom.compareModalBody.innerHTML = `
        <div class="compare-grid">
            ${renderColumn(carA, true)}
            ${renderColumn(carB, false)}
        </div>
    `;

    dom.compareModal.hidden = false;
    requestAnimationFrame(() => dom.compareModal.classList.add('is-open'));
    document.body.classList.add('modal-open');
}

function closeCompareModal() {
    dom.compareModal.classList.remove('is-open');
    setTimeout(() => {
        if (!dom.compareModal.classList.contains('is-open')) {
            dom.compareModal.hidden = true;
            if (!dom.carModal.classList.contains('is-open')) {
                document.body.classList.remove('modal-open');
            }
        }
    }, 260);
}

/* =========================================================
   Hero Counters & Scroll / Tilt Animations
   ========================================================= */
function animateCounter(el, target, duration = 1100) {
    if (!el) return;
    if (state.reducedMotion) {
        el.textContent = target.toLocaleString();
        return;
    }

    const start = performance.now();
    function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased).toLocaleString();
        if (progress < 1) {
            requestAnimationFrame(tick);
        }
    }
    requestAnimationFrame(tick);
}

function initScrollEffects() {
    let ticking = false;

    function updateOnScroll() {
        ticking = false;
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const pct = maxScroll > 0 ? Math.min((scrollTop / maxScroll) * 100, 100) : 0;
        if (dom.scrollProgress) {
            dom.scrollProgress.style.width = `${pct.toFixed(2)}%`;
        }
        if (dom.backToTop) {
            dom.backToTop.classList.toggle('is-visible', scrollTop > 520);
        }
    }

    window.addEventListener(
        'scroll',
        () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(updateOnScroll);
            }
        },
        { passive: true }
    );
    updateOnScroll();
}

function initCardTilt() {
    const isCoarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (isCoarse || state.reducedMotion) return;

    dom.brandsContainer.addEventListener('pointermove', (e) => {
        const card = e.target.closest('.car-card');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = ((0.5 - py) * 7).toFixed(2);
        const ry = ((px - 0.5) * 9).toFixed(2);
        card.style.setProperty('--rx', `${rx}deg`);
        card.style.setProperty('--ry', `${ry}deg`);
        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    });

    dom.brandsContainer.addEventListener('pointerout', (e) => {
        const card = e.target.closest('.car-card');
        if (!card) return;
        if (e.relatedTarget && card.contains(e.relatedTarget)) return;
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
    });
}

/* =========================================================
   Event Wiring & Initialization
   ========================================================= */
function resetAllFilters() {
    state.search = '';
    state.region = 'All';
    state.category = 'All';
    dom.searchInput.value = '';
    dom.searchClear.hidden = true;

    dom.regionFilters.querySelectorAll('.filter-chip').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.region === 'All');
    });
    dom.categoryFilters.querySelectorAll('.filter-chip').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.category === 'All');
    });

    renderCatalog();
}

function bindEvents() {
    // Debounced live search
    let searchTimer = null;
    dom.searchInput.addEventListener('input', (e) => {
        const val = e.target.value;
        dom.searchClear.hidden = val.length === 0;
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
            state.search = val;
            renderCatalog();
        }, 120);
    });

    dom.searchClear.addEventListener('click', () => {
        state.search = '';
        dom.searchInput.value = '';
        dom.searchClear.hidden = true;
        renderCatalog();
        dom.searchInput.focus();
    });

    // View mode toggle
    [dom.viewCarouselBtn, dom.viewGridBtn].forEach((btn) => {
        btn.addEventListener('click', () => {
            const nextView = btn.dataset.view;
            if (state.viewMode === nextView) return;
            state.viewMode = nextView;
            dom.viewCarouselBtn.classList.toggle('is-active', nextView === 'carousel');
            dom.viewGridBtn.classList.toggle('is-active', nextView === 'grid');
            renderCatalog();
        });
    });

    // Region filter chips
    dom.regionFilters.addEventListener('click', (e) => {
        const chip = e.target.closest('[data-region]');
        if (!chip) return;
        state.region = chip.dataset.region;
        dom.regionFilters.querySelectorAll('.filter-chip').forEach((b) => b.classList.toggle('is-active', b === chip));
        renderCatalog();
    });

    // Category filter chips
    dom.categoryFilters.addEventListener('click', (e) => {
        const chip = e.target.closest('[data-category]');
        if (!chip) return;
        state.category = chip.dataset.category;
        dom.categoryFilters.querySelectorAll('.filter-chip').forEach((b) => b.classList.toggle('is-active', b === chip));
        renderCatalog();
    });

    // Reset buttons
    dom.resetFiltersBtn.addEventListener('click', resetAllFilters);
    dom.resetInlineBtn.addEventListener('click', resetAllFilters);

    // Brand rail jump & arrows
    dom.brandRail.addEventListener('click', (e) => {
        const pill = e.target.closest('[data-brand-jump]');
        if (!pill) return;
        const brandId = pill.dataset.brandJump;
        const target = document.getElementById(`brand-${brandId}`);
        if (target) {
            setActiveBrandPill(brandId);
            target.scrollIntoView({ behavior: state.reducedMotion ? 'auto' : 'smooth', block: 'start' });
        }
    });

    dom.railPrev.addEventListener('click', () => dom.brandRail.scrollBy({ left: -280, behavior: 'smooth' }));
    dom.railNext.addEventListener('click', () => dom.brandRail.scrollBy({ left: 280, behavior: 'smooth' }));

    // Delegated clicks in main atlas container (shelf scroll, compare toggle, inspect modal)
    dom.brandsContainer.addEventListener('click', (e) => {
        const shelfBtn = e.target.closest('[data-shelf-scroll]');
        if (shelfBtn) {
            const track = document.getElementById(shelfBtn.dataset.shelfTarget);
            if (track) {
                const dir = shelfBtn.dataset.shelfScroll === 'next' ? 1 : -1;
                track.scrollBy({ left: dir * 640, behavior: 'smooth' });
            }
            return;
        }

        const compareBtn = e.target.closest('[data-compare-toggle]');
        if (compareBtn) {
            e.stopPropagation();
            toggleCompareCar(compareBtn.dataset.compareToggle);
            return;
        }

        const inspectBtn = e.target.closest('[data-inspect-car]');
        if (inspectBtn) {
            e.stopPropagation();
            openCarModal(inspectBtn.dataset.inspectCar, 0);
            return;
        }

        const card = e.target.closest('.car-card');
        if (card) {
            openCarModal(card.dataset.carId, 0);
        }
    });

    // Keyboard open on focused card
    dom.brandsContainer.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            const card = e.target.closest('.car-card');
            if (card && document.activeElement === card) {
                e.preventDefault();
                openCarModal(card.dataset.carId, 0);
            }
        }
    });

    // Hero random flagship button
    dom.heroSurpriseBtn.addEventListener('click', () => {
        const pick = ALL_MODELS[Math.floor(Math.random() * ALL_MODELS.length)];
        if (pick) openCarModal(pick.id, 0);
    });

    // Showroom modal interactions
    dom.modalSwatches.addEventListener('click', (e) => {
        const swatch = e.target.closest('[data-swatch-idx]');
        if (!swatch || !state.modalCarId) return;
        const model = findModelById(state.modalCarId);
        if (!model) return;
        const idx = Number(swatch.dataset.swatchIdx);
        state.modalColorIdx = idx;
        renderModalPreview(model, model.colors[idx]);
        renderModalSwatches(model, idx);
    });

    dom.modalPrevCar.addEventListener('click', () => stepModalCar(-1));
    dom.modalNextCar.addEventListener('click', () => stepModalCar(1));
    dom.modalCompareBtn.addEventListener('click', () => {
        if (state.modalCarId) toggleCompareCar(state.modalCarId);
    });
    dom.modalClose.addEventListener('click', closeCarModal);

    // Compare dock & modal
    dom.compareTrigger.addEventListener('click', () => {
        if (state.compareIds.length === 2) {
            openCompareModal();
        } else {
            document.getElementById('atlas-controls')?.scrollIntoView({ behavior: 'smooth' });
        }
    });

    dom.compareDockSlots.addEventListener('click', (e) => {
        const removeBtn = e.target.closest('[data-compare-remove]');
        if (removeBtn) {
            toggleCompareCar(removeBtn.dataset.compareRemove);
        }
    });

    dom.compareClearBtn.addEventListener('click', () => {
        state.compareIds = [];
        syncCompareUI();
    });

    dom.compareOpenBtn.addEventListener('click', openCompareModal);
    dom.compareModalClose.addEventListener('click', closeCompareModal);

    // Backdrop clicks
    document.querySelectorAll('[data-close-modal]').forEach((el) => {
        el.addEventListener('click', () => {
            if (el.dataset.closeModal === 'car') closeCarModal();
            if (el.dataset.closeModal === 'compare') closeCompareModal();
        });
    });

    // Global keyboard shortcuts
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (dom.compareModal.classList.contains('is-open')) closeCompareModal();
            else if (dom.carModal.classList.contains('is-open')) closeCarModal();
        } else if (dom.carModal.classList.contains('is-open')) {
            if (e.key === 'ArrowLeft') stepModalCar(-1);
            if (e.key === 'ArrowRight') stepModalCar(1);
        }
    });

    // Back to top
    dom.backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: state.reducedMotion ? 'auto' : 'smooth' });
    });
}

function init() {
    state.reducedMotion = Boolean(
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );

    // Populate dynamic hero stat targets
    animateCounter(dom.statBrands, CATALOG.length, 800);
    animateCounter(dom.statModels, ALL_MODELS.length, 1050);
    animateCounter(dom.statMaxHp, MAX_SPECS.hp, 1250);

    renderCatalog();
    syncCompareUI();
    bindEvents();
    initScrollEffects();
    initCardTilt();
}

if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', init);
}

// Export for Node sanity verification when required directly
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CATALOG, ALL_MODELS, BODY_SHAPES, renderCarSVG };
}
