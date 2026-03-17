export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  icon: string;
  services: Service[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'corte-caballero',
    name: 'Corte Caballero',
    icon: '✂',
    services: [
      { id: 'corte-clasico', name: 'Corte Clásico', description: 'Corte tradicional con acabado profesional', price: 49, image: 'https://images.unsplash.com/photo-1663404375589-4e3960d88eb9?w=400' },
      { id: 'corte-fade', name: 'Corte Fade', description: 'Degradado perfecto con transición suave', price: 59, image: 'https://images.unsplash.com/photo-1663404375589-4e3960d88eb9?w=400' },
      { id: 'corte-barba', name: 'Corte + Barba', description: 'Servicio completo de corte y arreglo de barba', price: 79, image: 'https://images.unsplash.com/photo-1663404375589-4e3960d88eb9?w=400' }
    ]
  },
  {
    id: 'corte-dama',
    name: 'Corte Dama',
    icon: '✨',
    services: [
      { id: 'corte-mujer', name: 'Corte Dama', description: 'Corte personalizado según tu estilo', price: 69, image: 'https://images.unsplash.com/photo-1618803210491-008ee18f7bab?w=400' },
      { id: 'corte-peinado', name: 'Corte + Peinado', description: 'Corte con brushing y peinado profesional', price: 89, image: 'https://images.unsplash.com/photo-1618803210491-008ee18f7bab?w=400' },
      { id: 'corte-tratamiento', name: 'Corte + Tratamiento', description: 'Incluye nutrición profunda', price: 99, image: 'https://images.unsplash.com/photo-1618803210491-008ee18f7bab?w=400' }
    ]
  },
  {
    id: 'pestanas-cejas',
    name: 'Pestañas y Cejas',
    icon: '👁',
    services: [
      { id: 'efecto-gato', name: 'Efecto Gato', description: 'Extensiones con look felino', price: 49, image: 'https://images.unsplash.com/photo-1674049406467-824ea37c7184?w=400' },
      { id: 'efecto-muneca', name: 'Efecto Muñeca', description: 'Mirada abierta y dulce', price: 49, image: 'https://images.unsplash.com/photo-1674049406467-824ea37c7184?w=400' },
      { id: 'efecto-ardilla', name: 'Efecto Ardilla', description: 'Look natural y voluminoso', price: 49, image: 'https://images.unsplash.com/photo-1674049406467-824ea37c7184?w=400' }
    ]
  },
  {
    id: 'colorimetria',
    name: 'Colorimetría',
    icon: '🎨',
    services: [
      { id: 'tinte-completo', name: 'Tinte Completo', description: 'Cobertura total con color vibrante', price: 89, image: 'https://images.unsplash.com/photo-1712213396688-c6f2d536671f?w=400' },
      { id: 'mechas', name: 'Mechas', description: 'Iluminación personalizada', price: 99, image: 'https://images.unsplash.com/photo-1712213396688-c6f2d536671f?w=400' },
      { id: 'balayage', name: 'Balayage', description: 'Técnica francesa de iluminación', price: 129, image: 'https://images.unsplash.com/photo-1712213396688-c6f2d536671f?w=400' }
    ]
  },
  {
    id: 'ondulaciones',
    name: 'Ondulaciones',
    icon: '〰',
    services: [
      { id: 'ondulado-suave', name: 'Ondulado Suave', description: 'Ondas naturales y definidas', price: 79, image: 'https://images.unsplash.com/photo-1618803210491-008ee18f7bab?w=400' },
      { id: 'permanente', name: 'Permanente', description: 'Rizado duradero', price: 99, image: 'https://images.unsplash.com/photo-1618803210491-008ee18f7bab?w=400' }
    ]
  },
  {
    id: 'tratamientos-capilares',
    name: 'Tratamientos Capilares',
    icon: '💧',
    services: [
      { id: 'keratina', name: 'Keratina', description: 'Alisado y nutrición profunda', price: 149, image: 'https://images.unsplash.com/photo-1605980625982-b128a7e7fde2?w=400' },
      { id: 'botox-capilar', name: 'Botox Capilar', description: 'Reconstrucción total del cabello', price: 119, image: 'https://images.unsplash.com/photo-1605980625982-b128a7e7fde2?w=400' },
      { id: 'hidratacion', name: 'Hidratación Profunda', description: 'Nutrición intensiva', price: 69, image: 'https://images.unsplash.com/photo-1605980625982-b128a7e7fde2?w=400' }
    ]
  },
  {
    id: 'tratamientos-faciales',
    name: 'Tratamientos Faciales',
    icon: '🤍',
    services: [
      { id: 'limpieza-facial', name: 'Limpieza Facial', description: 'Profunda y revitalizante', price: 59, image: 'https://images.unsplash.com/photo-1664549761426-6a1cb1032854?w=400' },
      { id: 'hidratacion-facial', name: 'Hidratación Facial', description: 'Piel radiante y luminosa', price: 69, image: 'https://images.unsplash.com/photo-1664549761426-6a1cb1032854?w=400' },
      { id: 'anti-edad', name: 'Anti-edad', description: 'Rejuvenecimiento facial', price: 89, image: 'https://images.unsplash.com/photo-1664549761426-6a1cb1032854?w=400' }
    ]
  },
  {
    id: 'tatuajes',
    name: 'Tatuajes',
    icon: '🖊',
    services: [
      { id: 'tatuaje-pequeno', name: 'Tatuaje Pequeño', description: 'Diseño personalizado hasta 5cm', price: 99, image: 'https://images.unsplash.com/photo-1761276297688-bc67f27c2577?w=400' },
      { id: 'tatuaje-mediano', name: 'Tatuaje Mediano', description: 'Diseño personalizado hasta 10cm', price: 149, image: 'https://images.unsplash.com/photo-1761276297688-bc67f27c2577?w=400' },
      { id: 'tatuaje-grande', name: 'Tatuaje Grande', description: 'Consulta precio según diseño', price: 299, image: 'https://images.unsplash.com/photo-1761276297688-bc67f27c2577?w=400' }
    ]
  },
  {
    id: 'perforaciones',
    name: 'Perforaciones',
    icon: '⭕',
    services: [
      { id: 'perforacion-oreja', name: 'Perforación Oreja', description: 'Con joya incluida', price: 39, image: 'https://images.unsplash.com/photo-1765852549902-bd9c79d01afb?w=400' },
      { id: 'perforacion-nariz', name: 'Perforación Nariz', description: 'Proceso profesional y seguro', price: 49, image: 'https://images.unsplash.com/photo-1765852549902-bd9c79d01afb?w=400' }
    ]
  },
  {
    id: 'depilaciones',
    name: 'Depilaciones',
    icon: '🌟',
    services: [
      { id: 'depilacion-cejas', name: 'Depilación Cejas', description: 'Diseño perfecto', price: 29, image: 'https://images.unsplash.com/photo-1765852549902-bd9c79d01afb?w=400' },
      { id: 'depilacion-facial', name: 'Depilación Facial', description: 'Piel suave y limpia', price: 39, image: 'https://images.unsplash.com/photo-1664549761426-6a1cb1032854?w=400' }
    ]
  },
  {
    id: 'pies-seda',
    name: 'Pies de Seda',
    icon: '🌸',
    services: [
      { id: 'pedicure-spa', name: 'Pedicure Spa', description: 'Tratamiento completo para tus pies', price: 59, image: 'https://images.unsplash.com/photo-1605980625982-b128a7e7fde2?w=400' },
      { id: 'manicure-spa', name: 'Manicure Spa', description: 'Manos impecables', price: 49, image: 'https://images.unsplash.com/photo-1605980625982-b128a7e7fde2?w=400' }
    ]
  }
];