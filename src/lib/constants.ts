export const WHATSAPP_NUMBER = "5491100000000"; // Reemplazar con número real

export const buildWhatsAppUrl = (message: string): string => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export const NAV_LINKS = [
  { label: "Inicio", href: "#hero" },
  { label: "Servicios", href: "#services" },
  { label: "Análisis IA", href: "#ia-simulator" },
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
  cameras: number;
  resolution: string;
  features: string[];
  priceWithInstall: number;
  priceWithoutInstall: number;
  image: string;
  popular?: boolean;
};

export const KITS: Kit[] = [
  {
    id: "kit-4-domo",
    name: "Kit Domo 4K",
    cameras: 4,
    resolution: "4K Ultra HD",
    features: ["Cableado de 14m", "Grabación 24/7", "App móvil", "Garantía 1 año"],
    priceWithInstall: 389000,
    priceWithoutInstall: 295000,
    image: "https://images.pexels.com/photos/3197606/pexels-photo-3197606.jpeg?auto=compress&cs=tinysrgb&w=800",
    popular: true,
  },
  {
    id: "kit-2-bullet",
    name: "Kit Bullet HD",
    cameras: 2,
    resolution: "1080p Full HD",
    features: ["Cableado de 10m", "Visión nocturna", "App móvil", "Garantía 6 meses"],
    priceWithInstall: 219000,
    priceWithoutInstall: 165000,
    image: "https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "kit-8-mixto",
    name: "Kit Mixto Pro",
    cameras: 8,
    resolution: "4K + 1080p",
    features: ["Cableado de 20m", "Domo + Bullet", "Grabación 24/7", "Garantía 2 años"],
    priceWithInstall: 749000,
    priceWithoutInstall: 599000,
    image: "https://images.pexels.com/photos/259924/pexels-photo-259924.jpeg?auto=compress&cs=tinysrgb&w=800",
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
    id: "instalacion-kits",
    title: "Instalación de Kits",
    description: "Instalación profesional de kits de cámaras de seguridad para hogares, comercios y empresas.",
    icon: "Camera",
    features: ["Configuración completa", "Cableado estructurado", "Pruebas en sitio"],
  },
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
