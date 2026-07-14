export const WHATSAPP_NUMBER = "3416281829"; // Reemplazar con número real

export const buildWhatsAppUrl = (message: string): string => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export const NAV_LINKS = [
  { label: "Inicio", href: "#hero" },
  { label: "Catálogo", href: "#catalog" },
  { label: "Servicios", href: "#services" },
  { label: "Agendar", href: "#schedule" },
  { label: "Opiniones", href: "#testimonials" },
] as const;

export const METRICS = [
  { value: "+10", label: "Años de experiencia", suffix: "años" },
  { value: "+850", label: "Proyectos completados", suffix: "proyectos" },
  { value: "0", label: "Abono mensual", suffix: "abono" },
  { value: "24/7", label: "Soporte técnico", suffix: "soporte" },
] as const;

export type Kit = {
  id: string;
  name: string;
  resolution: string;
  features: string[];
  priceWithInstall: number;
  priceWithoutInstall: number | string;
  image: string;
  priceLabel1: string; // ← Nueva propiedad para la etiqueta de la izquierda
  priceLabel2: string; // ← Nueva propiedad para la etiqueta de la derecha
  popular?: boolean;
};

export const KITS: Kit[] = [
  {
    id: "kit-4-domo",
    name: "Kit de cámaras COMPLETO", // Nombre directo
    resolution: "HD Excelente Calidad", // Definición
    features: [
      "Aptas Interior/Exterior",
      "Disco para grabar de regalo",
      "Hasta 14m cable por cámara",
      "Monitoreo en Celular/TV/Monitor",
      "Grabación continua 24hs",
      "Metro adicional aparte"
    ],
    priceWithInstall: 340000, // Tu precio con instalación
    priceWithoutInstall: 550000, // Precio estimado base (o el que quieras poner para consultar)
    image: "imagenes/kit4.jpg",
    priceLabel1: "4 Cámaras", // ← Su etiqueta personalizada
    priceLabel2: "x8 Cámaras, primera marca GRAN ANGULAR",
    popular: true,
  },
  {
    id: "kit-2-bullet",
    name: "Kit 4 Cámaras lente Gran Angular",
    resolution: "super hd",
    features: ["Aptas Interior/Exterior",
      "Primeras marcas: Hikvision, Dahua",
      "Disco para grabar de regalo",
      "Hasta 14m cable por cámara",
      "Monitoreo en Celular/TV/Monitor",
      "Grabación continua 24hs",
      "Metro adicional aparte"],
    priceWithInstall: 550000,
    priceWithoutInstall: "consultar",
    image: "imagenes/LenteAngular.png",
    priceLabel1: "4 Cámaras", // ← Su etiqueta personalizada
    priceLabel2: "8 Cámaras, primera marca GRAN ANGULAR",
  },
  {
    id: "kit-8-mixto",
    name: "Cámara WiFi interior",
    resolution: "full hd",
    features: ["inalámbrica",
      "con sonido y movimiento",
      "primeras marcas",
      "alertas de movimiento al celular",
      "detección de forma humana",
      "grabación las 24hs",
      "instalación incluida"],
    priceWithInstall: 125000,
    priceWithoutInstall: "consultar",
    image: "imagenes/WiFiInterior.jpeg",
    priceLabel1: "4 Cámaras", // ← Su etiqueta personalizada
    priceLabel2: "8 Cámaras, primera marca GRAN ANGULAR",
  },
  {
    id: "kit-8-mixto",
    name: "Cámara WiFi exterior",
    resolution: "full hd",
    features: ["inalámbrica",
      "con sonido y movimiento",
      "primeras marcas",
      "alertas de movimiento al celular",
      "detección de forma humana",
      "grabación las 24hs",
      "instalación incluida"],
    priceWithInstall: 175000,
    priceWithoutInstall: "consultar",
    image: "imagenes/WiFiExterior.jpeg",
    priceLabel1: "4 Cámaras", // ← Su etiqueta personalizada
    priceLabel2: "8 Cámaras, primera marca GRAN ANGULAR",
  },
  {
    id: "kit-2-domo-pro",
    name: "Camáras Solares Wifi/4G",
    resolution: "2K Quad HD",
    features: ["Cámaras autónomas aptas exterior",
      "ideales para donde no hay electricidad",
      "ideales para donde no hay internet",
       "movimiento sonido",
       "grabación 24hs",
       "alertas al celular"],
    priceWithInstall: 260000,
    priceWithoutInstall: "consultar",
    image: "imagenes/Solares.jpeg",
    priceLabel1: "4 Cámaras", // ← Su etiqueta personalizada
    priceLabel2: "8 Cámaras, primera marca GRAN ANGULAR",
  },
  {
    id: "kit-4-bullet-pro",
    name: "Kit Exterior Total",
    resolution: "2K Quad HD",
    features: ["Carbón anti-vándalo", "Disuasión activa", "App móvil 24/7", "Garantía 1 año"],
    priceWithInstall: 410000,
    priceWithoutInstall: "consultar",
    image: "imagenes/LenteAngular.png",
    priceLabel1: "4 Cámaras", // ← Su etiqueta personalizada
    priceLabel2: "8 Cámaras, primera marca GRAN ANGULAR",
  },
  {
    id: "kit-6-mixto-max",
    name: "Kit Comercio Plus",
    resolution: "4K Ultra HD",
    features: ["Monitoreo multi-sala", "Grabación extendida", "Alertas push", "Garantía 2 años"],
    priceWithInstall: 580000,
    priceWithoutInstall: "consultar",
    image: "imagenes/LenteAngular.png",
    priceLabel1: "4 Cámaras", // ← Su etiqueta personalizada
    priceLabel2: "8 Cámaras, primera marca GRAN ANGULAR",
  },
  {
    id: "kit-16-empresa",
    name: "Kit Corporativo X",
    resolution: "4K Profesional",
    features: ["NVR Industrial", "Respaldo en nube", "Análisis perimetral", "Garantía 3 años"],
    priceWithInstall: 1290000,
    priceWithoutInstall: "consultar",
    image: "imagenes/LenteAngular.png",
    priceLabel1: "4 Cámaras", // ← Su etiqueta personalizada
    priceLabel2: "8 Cámaras, primera marca GRAN ANGULAR",
  },
];

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
};

export const SERVICES: Service[] = [
  {
    id: "cableado-estructurado",
    title: "Cableado Estructurado",
    description: "Tendido de cableado profesional para garantizar la mejor calidad de señal y durabilidad.",
    icon: "Cable",
    features: ["Cable coaxial/CAT6", "Pasillos ocultos", "Certificación de red"],
  },
  {
    id: "reparaciones",
    title: "Reparaciones",
    description: "Diagnóstico y reparación de sistemas de cámaras y alarmas existentes.",
    icon: "Wrench",
    features: ["Diagnóstico gratuito", "Repuestos originales", "Garantía de reparación"],
  },
  {
    id: "configuraciones",
    title: "Configuraciones",
    description: "Configuración de DVR/NVR, acceso remoto y apps móviles para control total.",
    icon: "Settings",
    features: ["Acceso remoto", "App móvil", "Notificaciones push"],
  },
  {
    id: "soluciones-tecnicas",
    title: "Soluciones Técnicas",
    description: "Soluciones técnicas a medida según las necesidades específicas de tu propiedad.",
    icon: "ShieldCheck",
    features: ["Estudio de sitio", "Diseño a medida", "Implementación completa"],
  },
  {
    id: "asesoramiento",
    title: "Asesoramiento Personalizado",
    description: "Asesoramiento experto para casas, comercios y empresas. Nos adaptamos a tu presupuesto.",
    icon: "Users",
    features: ["Visita sin cargo", "Presupuesto detallado", "Sin compromiso"],
  },
];

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  avatar: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Martín Ríos",
    role: "Comercio - Mar del Plata",
    rating: 5,
    comment: "Instalaron 6 cámaras en mi local sin cobrarme abono mensual. La calidad de imagen es excelente y el soporte responde al instante.",
    avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    id: "t2",
    name: "Lucía Fernández",
    role: "Casa particular",
    rating: 5,
    comment: "El asesoramiento fue impecable. Me ayudaron a elegir el kit ideal para mi presupuesto y la instalación fue rápida y prolija.",
    avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    id: "t3",
    name: "Gustavo Pérez",
    role: "Empresa logística",
    rating: 5,
    comment: "Cubrimos un depósito de 800m² con 8 cámaras 4K. El cableado estructurado quedó impecable y el acceso remoto funciona perfecto.",
    avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    id: "t4",
    name: "Carolina Méndez",
    role: "Boutique - CABA",
    rating: 4,
    comment: "Muy profesionales. Me gustó que no me vendieron de más, me ofrecieron justo lo que necesitaba. Recomendables.",
    avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
];

export const formatPrice = (value: number): string => {
  return `$${value.toLocaleString("es-AR")}`;
};
