// Datos de 50 productos para Vercel (sin dependencia de BD local)
const products = [
  { id: 1, name: "Cleanser Premium", brand: "YU Skin", category_id: 1, price: 299, presentation: "120ml", key_ingredient: "Ácido Hialurónico", target_skin: "Piel Sensible", description: "Limpiador suave que elimina impurezas sin dañar la barrera natural de la piel", container_type: "cleanser", accent_color: "#C97B5F", stock: 50, active: 1, featured: 1, category_name: "Limpieza", category_slug: "limpieza", macro_step: "Paso 1: Limpieza" },
  { id: 2, name: "Essence Hydrating", brand: "YU Skin", category_id: 2, price: 349, presentation: "150ml", key_ingredient: "Glicerina Vegetal", target_skin: "Todos los tipos", description: "Esencia hidratante que prepara la piel para los tratamientos posteriores", container_type: "essence", accent_color: "#D4A574", stock: 45, active: 1, featured: 1, category_name: "Hidratación", category_slug: "hidratacion", macro_step: "Paso 2: Hidratación" },
  { id: 3, name: "Serum Brightening", brand: "YU Skin", category_id: 3, price: 449, presentation: "30ml", key_ingredient: "Vitamina C", target_skin: "Piel Opaca", description: "Suero luminoso que ilumina y unifica el tono de la piel", container_type: "serum", accent_color: "#E6A99C", stock: 60, active: 1, featured: 1, category_name: "Tratamiento", category_slug: "tratamiento", macro_step: "Paso 3: Tratamiento" },
  { id: 4, name: "Moisturizer Luxe", brand: "YU Skin", category_id: 4, price: 379, presentation: "50ml", key_ingredient: "Manteca de Karité", target_skin: "Piel Seca", description: "Crema nutritiva de lujo que restaura la hidratación profunda", container_type: "jar", accent_color: "#C97B5F", stock: 55, active: 1, featured: 1, category_name: "Nutrición", category_slug: "nutricion", macro_step: "Paso 4: Nutrición" },
  { id: 5, name: "Sunscreen SPF50", brand: "YU Skin", category_id: 5, price: 329, presentation: "75ml", key_ingredient: "Óxido de Zinc", target_skin: "Protección Diaria", description: "Protector solar de amplio espectro con acabado mate elegante", container_type: "sunscreen", accent_color: "#D4A574", stock: 70, active: 1, featured: 1, category_name: "Protección", category_slug: "proteccion", macro_step: "Paso 5: Protección" },
  { id: 6, name: "Tónico Equilibrante", brand: "YU Skin", category_id: 1, price: 269, presentation: "200ml", key_ingredient: "Aloe Vera", target_skin: "Piel Mixta", description: "Tónico refrescante que equilibra el pH y prepara la piel", container_type: "toner", accent_color: "#C97B5F", stock: 48, active: 1, featured: 0, category_name: "Limpieza", category_slug: "limpieza", macro_step: "Paso 1: Limpieza" },
  { id: 7, name: "Micellar Water", brand: "YU Skin", category_id: 1, price: 249, presentation: "250ml", key_ingredient: "Micelas Limpiadoras", target_skin: "Todos los tipos", description: "Agua micelar suave para limpiar y desmaquillar sin irritar", container_type: "cleanser", accent_color: "#D4A574", stock: 65, active: 1, featured: 0, category_name: "Limpieza", category_slug: "limpieza", macro_step: "Paso 1: Limpieza" },
  { id: 8, name: "Hydrating Mist", brand: "YU Skin", category_id: 2, price: 199, presentation: "100ml", key_ingredient: "Extracto de Rosa", target_skin: "Piel Deshidratada", description: "Bruma hidratante para refrescar y rehidratar la piel durante el día", container_type: "spray", accent_color: "#E6A99C", stock: 52, active: 1, featured: 0, category_name: "Hidratación", category_slug: "hidratacion", macro_step: "Paso 2: Hidratación" },
  { id: 9, name: "Gel Hidratante", brand: "YU Skin", category_id: 2, price: 319, presentation: "50ml", key_ingredient: "Ácido Hialurónico", target_skin: "Piel Grasa", description: "Gel ligero con alto contenido de ácido hialurónico para piel grasa", container_type: "gel", accent_color: "#C97B5F", stock: 58, active: 1, featured: 0, category_name: "Hidratación", category_slug: "hidratacion", macro_step: "Paso 2: Hidratación" },
  { id: 10, name: "Retinol Serum", brand: "YU Skin", category_id: 3, price: 599, presentation: "30ml", key_ingredient: "Retinol Puro", target_skin: "Piel Madura", description: "Suero con retinol para combatir signos de envejecimiento", container_type: "serum", accent_color: "#D4A574", stock: 35, active: 1, featured: 1, category_name: "Tratamiento", category_slug: "tratamiento", macro_step: "Paso 3: Tratamiento" },
  { id: 11, name: "Niacinamide Serum", brand: "YU Skin", category_id: 3, price: 429, presentation: "30ml", key_ingredient: "Niacinamida", target_skin: "Piel Sensible", description: "Suero para fortalecer la barrera cutánea y reducir poros", container_type: "serum", accent_color: "#E6A99C", stock: 54, active: 1, featured: 0, category_name: "Tratamiento", category_slug: "tratamiento", macro_step: "Paso 3: Tratamiento" },
  { id: 12, name: "Peptide Cream", brand: "YU Skin", category_id: 4, price: 489, presentation: "50ml", key_ingredient: "Péptidos Marinos", target_skin: "Piel Madura", description: "Crema con péptidos para firmar y rejuvenecer", container_type: "jar", accent_color: "#C97B5F", stock: 42, active: 1, featured: 0, category_name: "Nutrición", category_slug: "nutricion", macro_step: "Paso 4: Nutrición" },
  { id: 13, name: "Night Cream Rich", brand: "YU Skin", category_id: 4, price: 519, presentation: "50ml", key_ingredient: "Aceite de Jojoba", target_skin: "Piel Seca", description: "Crema nocturna nutritiva con aceites naturales", container_type: "jar", accent_color: "#D4A574", stock: 48, active: 1, featured: 0, category_name: "Nutrición", category_slug: "nutricion", macro_step: "Paso 4: Nutrición" },
  { id: 14, name: "Eye Cream", brand: "YU Skin", category_id: 4, price: 399, presentation: "15ml", key_ingredient: "Cafeína", target_skin: "Ojeras", description: "Crema contorno de ojos para reducir ojeras y bolsas", container_type: "eye-cream", accent_color: "#E6A99C", stock: 56, active: 1, featured: 0, category_name: "Nutrición", category_slug: "nutricion", macro_step: "Paso 4: Nutrición" },
  { id: 15, name: "Lip Balm", brand: "YU Skin", category_id: 4, price: 149, presentation: "12g", key_ingredient: "Manteca de Cacao", target_skin: "Labios Resecos", description: "Bálsamo labial hidratante y nutritivo", container_type: "balm", accent_color: "#C97B5F", stock: 80, active: 1, featured: 0, category_name: "Nutrición", category_slug: "nutricion", macro_step: "Paso 4: Nutrición" },
  { id: 16, name: "Sunscreen Gel", brand: "YU Skin", category_id: 5, price: 299, presentation: "60ml", key_ingredient: "Filtro UV Mineral", target_skin: "Piel Grasa", description: "Protector solar en gel para piel grasa sin residuos blancos", container_type: "gel", accent_color: "#D4A574", stock: 72, active: 1, featured: 0, category_name: "Protección", category_slug: "proteccion", macro_step: "Paso 5: Protección" },
  { id: 17, name: "Sunscreen Spray", brand: "YU Skin", category_id: 5, price: 279, presentation: "150ml", key_ingredient: "Óxido de Zinc", target_skin: "Todos los tipos", description: "Protector solar en spray para aplicación rápida y fácil", container_type: "spray", accent_color: "#E6A99C", stock: 61, active: 1, featured: 0, category_name: "Protección", category_slug: "proteccion", macro_step: "Paso 5: Protección" },
  { id: 18, name: "Face Mask Clay", brand: "YU Skin", category_id: 3, price: 329, presentation: "75ml", key_ingredient: "Arcilla Blanca", target_skin: "Piel Grasa", description: "Mascarilla de arcilla para limpiar en profundidad", container_type: "mask", accent_color: "#C97B5F", stock: 44, active: 1, featured: 0, category_name: "Tratamiento", category_slug: "tratamiento", macro_step: "Paso 3: Tratamiento" },
  { id: 19, name: "Hydrating Sheet Mask", brand: "YU Skin", category_id: 2, price: 89, presentation: "1 unidad", key_ingredient: "Ácido Hialurónico", target_skin: "Piel Deshidratada", description: "Mascarilla de tela hidratante de un solo uso", container_type: "mask", accent_color: "#D4A574", stock: 100, active: 1, featured: 0, category_name: "Hidratación", category_slug: "hidratacion", macro_step: "Paso 2: Hidratación" },
  { id: 20, name: "Exfoliating Scrub", brand: "YU Skin", category_id: 1, price: 289, presentation: "100ml", key_ingredient: "Microesferas Naturales", target_skin: "Todos los tipos", description: "Exfoliante suave que elimina células muertas", container_type: "scrub", accent_color: "#E6A99C", stock: 46, active: 1, featured: 0, category_name: "Limpieza", category_slug: "limpieza", macro_step: "Paso 1: Limpieza" },
  { id: 21, name: "Enzymatic Exfoliator", brand: "YU Skin", category_id: 1, price: 319, presentation: "60ml", key_ingredient: "Enzimas de Papaya", target_skin: "Piel Sensible", description: "Exfoliante enzimático suave para pieles delicadas", container_type: "exfoliant", accent_color: "#C97B5F", stock: 50, active: 1, featured: 0, category_name: "Limpieza", category_slug: "limpieza", macro_step: "Paso 1: Limpieza" },
  { id: 22, name: "Firming Serum", brand: "YU Skin", category_id: 3, price: 479, presentation: "30ml", key_ingredient: "Colágeno", target_skin: "Piel Flácida", description: "Suero reafirmante para mejorar la elasticidad", container_type: "serum", accent_color: "#D4A574", stock: 39, active: 1, featured: 0, category_name: "Tratamiento", category_slug: "tratamiento", macro_step: "Paso 3: Tratamiento" },
  { id: 23, name: "Pore Minimizer", brand: "YU Skin", category_id: 3, price: 349, presentation: "30ml", key_ingredient: "Niacinamida", target_skin: "Poros Dilatados", description: "Suero para minimizar la apariencia de poros", container_type: "serum", accent_color: "#E6A99C", stock: 52, active: 1, featured: 0, category_name: "Tratamiento", category_slug: "tratamiento", macro_step: "Paso 3: Tratamiento" },
  { id: 24, name: "Acne Control", brand: "YU Skin", category_id: 3, price: 299, presentation: "30ml", key_ingredient: "Ácido Salicílico", target_skin: "Piel Acneica", description: "Tratamiento para controlar el acné sin resecar", container_type: "serum", accent_color: "#C97B5F", stock: 55, active: 1, featured: 0, category_name: "Tratamiento", category_slug: "tratamiento", macro_step: "Paso 3: Tratamiento" },
  { id: 25, name: "Oil Control Matte", brand: "YU Skin", category_id: 4, price: 349, presentation: "50ml", key_ingredient: "Polvos Absorbentes", target_skin: "Piel Grasa", description: "Crema matificante que controla la secreción de grasa", container_type: "jar", accent_color: "#D4A574", stock: 51, active: 1, featured: 0, category_name: "Nutrición", category_slug: "nutricion", macro_step: "Paso 4: Nutrición" },
  { id: 26, name: "Sensitive Cream", brand: "YU Skin", category_id: 4, price: 379, presentation: "50ml", key_ingredient: "Extracto de Caléndula", target_skin: "Piel Sensible", description: "Crema calmante para pieles reactivas", container_type: "jar", accent_color: "#E6A99C", stock: 57, active: 1, featured: 0, category_name: "Nutrición", category_slug: "nutricion", macro_step: "Paso 4: Nutrición" },
  { id: 27, name: "Brightening Cream", brand: "YU Skin", category_id: 4, price: 429, presentation: "50ml", key_ingredient: "Vitamina C", target_skin: "Piel Opaca", description: "Crema que ilumina y unifica el tono de piel", container_type: "jar", accent_color: "#C97B5F", stock: 49, active: 1, featured: 0, category_name: "Nutrición", category_slug: "nutricion", macro_step: "Paso 4: Nutrición" },
  { id: 28, name: "Anti-Wrinkle Cream", brand: "YU Skin", category_id: 4, price: 549, presentation: "50ml", key_ingredient: "Péptidos", target_skin: "Piel Madura", description: "Crema anti-arrugas con tecnología avanzada", container_type: "jar", accent_color: "#D4A574", stock: 40, active: 1, featured: 1, category_name: "Nutrición", category_slug: "nutricion", macro_step: "Paso 4: Nutrición" },
  { id: 29, name: "Sunscreen Face Cream", brand: "YU Skin", category_id: 5, price: 379, presentation: "50ml", key_ingredient: "Filtro UV Mineral", target_skin: "Todos los tipos", description: "Protector solar facial con color natural", container_type: "jar", accent_color: "#E6A99C", stock: 65, active: 1, featured: 0, category_name: "Protección", category_slug: "proteccion", macro_step: "Paso 5: Protección" },
  { id: 30, name: "After-Sun Gel", brand: "YU Skin", category_id: 5, price: 229, presentation: "150ml", key_ingredient: "Aloe Vera", target_skin: "Piel Quemada", description: "Gel calmante para después del sol", container_type: "gel", accent_color: "#C97B5F", stock: 68, active: 1, featured: 0, category_name: "Protección", category_slug: "proteccion", macro_step: "Paso 5: Protección" },
  { id: 31, name: "Vitamin C Cleanser", brand: "YU Skin", category_id: 1, price: 299, presentation: "150ml", key_ingredient: "Vitamina C", target_skin: "Piel Opaca", description: "Limpiador con vitamina C que ilumina", container_type: "cleanser", accent_color: "#D4A574", stock: 53, active: 1, featured: 0, category_name: "Limpieza", category_slug: "limpieza", macro_step: "Paso 1: Limpieza" },
  { id: 32, name: "Foam Cleanser", brand: "YU Skin", category_id: 1, price: 269, presentation: "150ml", key_ingredient: "Espuma Molecular", target_skin: "Piel Mixta", description: "Limpiador en espuma que remueve impurezas profundamente", container_type: "cleanser", accent_color: "#E6A99C", stock: 59, active: 1, featured: 0, category_name: "Limpieza", category_slug: "limpieza", macro_step: "Paso 1: Limpieza" },
  { id: 33, name: "Hydrating Toner", brand: "YU Skin", category_id: 2, price: 299, presentation: "200ml", key_ingredient: "Glicerina", target_skin: "Piel Seca", description: "Tónico hidratante que prepara para tratamientos", container_type: "toner", accent_color: "#C97B5F", stock: 55, active: 1, featured: 0, category_name: "Hidratación", category_slug: "hidratacion", macro_step: "Paso 2: Hidratación" },
  { id: 34, name: "Essence Lightweight", brand: "YU Skin", category_id: 2, price: 319, presentation: "150ml", key_ingredient: "Extracto de Té Verde", target_skin: "Piel Grasa", description: "Esencia ligera con antioxidantes para piel grasa", container_type: "essence", accent_color: "#D4A574", stock: 61, active: 1, featured: 0, category_name: "Hidratación", category_slug: "hidratacion", macro_step: "Paso 2: Hidratación" },
  { id: 35, name: "Booster Serum", brand: "YU Skin", category_id: 2, price: 379, presentation: "50ml", key_ingredient: "Ácido Hialurónico", target_skin: "Todos los tipos", description: "Suero booster para maximizar la hidratación", container_type: "serum", accent_color: "#E6A99C", stock: 47, active: 1, featured: 0, category_name: "Hidratación", category_slug: "hidratacion", macro_step: "Paso 2: Hidratación" },
  { id: 36, name: "Deep Treatment Mask", brand: "YU Skin", category_id: 3, price: 299, presentation: "100ml", key_ingredient: "Manteca de Karité", target_skin: "Piel Deshidratada", description: "Mascarilla intensiva para tratamiento profundo", container_type: "mask", accent_color: "#C97B5F", stock: 43, active: 1, featured: 0, category_name: "Tratamiento", category_slug: "tratamiento", macro_step: "Paso 3: Tratamiento" },
  { id: 37, name: "Sleeping Mask", brand: "YU Skin", category_id: 3, price: 349, presentation: "75ml", key_ingredient: "Ceramidas", target_skin: "Piel Seca", description: "Mascarilla nocturna para tratamiento profundo mientras duermes", container_type: "mask", accent_color: "#D4A574", stock: 50, active: 1, featured: 0, category_name: "Tratamiento", category_slug: "tratamiento", macro_step: "Paso 3: Tratamiento" },
  { id: 38, name: "Purifying Mask", brand: "YU Skin", category_id: 3, price: 319, presentation: "100ml", key_ingredient: "Arcilla Verde", target_skin: "Piel Grasa", description: "Mascarilla purificante para limpiar en profundidad", container_type: "mask", accent_color: "#E6A99C", stock: 56, active: 1, featured: 0, category_name: "Tratamiento", category_slug: "tratamiento", macro_step: "Paso 3: Tratamiento" },
  { id: 39, name: "Neck Cream", brand: "YU Skin", category_id: 4, price: 349, presentation: "50ml", key_ingredient: "Péptidos", target_skin: "Cuello y Escote", description: "Crema especializada para cuello y escote", container_type: "jar", accent_color: "#C97B5F", stock: 48, active: 1, featured: 0, category_name: "Nutrición", category_slug: "nutricion", macro_step: "Paso 4: Nutrición" },
  { id: 40, name: "Hand Cream", brand: "YU Skin", category_id: 4, price: 199, presentation: "75ml", key_ingredient: "Manteca de Karité", target_skin: "Manos Ásperas", description: "Crema nutritiva para manos", container_type: "jar", accent_color: "#D4A574", stock: 72, active: 1, featured: 0, category_name: "Nutrición", category_slug: "nutricion", macro_step: "Paso 4: Nutrición" },
  { id: 41, name: "Body Lotion", brand: "YU Skin", category_id: 4, price: 229, presentation: "200ml", key_ingredient: "Aceite de Almendra", target_skin: "Piel del Cuerpo", description: "Loción corporal hidratante y nutritiva", container_type: "jar", accent_color: "#E6A99C", stock: 65, active: 1, featured: 0, category_name: "Nutrición", category_slug: "nutricion", macro_step: "Paso 4: Nutrición" },
  { id: 42, name: "Lip Serum", brand: "YU Skin", category_id: 3, price: 169, presentation: "10ml", key_ingredient: "Péptidos", target_skin: "Labios Finos", description: "Suero para labios que aumenta el volumen", container_type: "serum", accent_color: "#C97B5F", stock: 70, active: 1, featured: 0, category_name: "Tratamiento", category_slug: "tratamiento", macro_step: "Paso 3: Tratamiento" },
  { id: 43, name: "Brightening Essence", brand: "YU Skin", category_id: 2, price: 349, presentation: "150ml", key_ingredient: "Niacinamida", target_skin: "Piel Opaca", description: "Esencia iluminadora para un brillo natural", container_type: "essence", accent_color: "#D4A574", stock: 54, active: 1, featured: 0, category_name: "Hidratación", category_slug: "hidratacion", macro_step: "Paso 2: Hidratación" },
  { id: 44, name: "Calming Serum", brand: "YU Skin", category_id: 3, price: 379, presentation: "30ml", key_ingredient: "Extracto de Caléndula", target_skin: "Piel Reactiva", description: "Suero calmante para pieles irritadas", container_type: "serum", accent_color: "#E6A99C", stock: 51, active: 1, featured: 0, category_name: "Tratamiento", category_slug: "tratamiento", macro_step: "Paso 3: Tratamiento" },
  { id: 45, name: "Regenerating Cream", brand: "YU Skin", category_id: 4, price: 499, presentation: "50ml", key_ingredient: "Células Madre Vegetales", target_skin: "Piel Dañada", description: "Crema regenerante para recuperar la vitalidad", container_type: "jar", accent_color: "#C97B5F", stock: 44, active: 1, featured: 0, category_name: "Nutrición", category_slug: "nutricion", macro_step: "Paso 4: Nutrición" },
  { id: 46, name: "Moisturizing Oil", brand: "YU Skin", category_id: 4, price: 329, presentation: "30ml", key_ingredient: "Aceites Naturales", target_skin: "Piel Muy Seca", description: "Aceite facial nutritivo para hidratación extrema", container_type: "oil", accent_color: "#D4A574", stock: 46, active: 1, featured: 0, category_name: "Nutrición", category_slug: "nutricion", macro_step: "Paso 4: Nutrición" },
  { id: 47, name: "Makeup Primer", brand: "YU Skin", category_id: 1, price: 229, presentation: "30ml", key_ingredient: "Silicona", target_skin: "Todos los tipos", description: "Primer que prepara la piel para maquillaje duradero", container_type: "primer", accent_color: "#E6A99C", stock: 58, active: 1, featured: 0, category_name: "Limpieza", category_slug: "limpieza", macro_step: "Paso 1: Limpieza" },
  { id: 48, name: "Peel Off Mask", brand: "YU Skin", category_id: 3, price: 269, presentation: "50ml", key_ingredient: "Polivinilo", target_skin: "Piel Grasa", description: "Mascarilla desengrasante tipo pelable", container_type: "mask", accent_color: "#C97B5F", stock: 52, active: 1, featured: 0, category_name: "Tratamiento", category_slug: "tratamiento", macro_step: "Paso 3: Tratamiento" },
  { id: 49, name: "Collagen Booster", brand: "YU Skin", category_id: 2, price: 399, presentation: "50ml", key_ingredient: "Colágeno Hidrolizado", target_skin: "Piel Madura", description: "Booster de colágeno para rejuvenecimiento", container_type: "essence", accent_color: "#D4A574", stock: 48, active: 1, featured: 1, category_name: "Hidratación", category_slug: "hidratacion", macro_step: "Paso 2: Hidratación" },
  { id: 50, name: "Complete Care Set", brand: "YU Skin", category_id: 1, price: 1299, presentation: "Kit 5 pasos", key_ingredient: "Mixto", target_skin: "Todos los tipos", description: "Kit completo de cuidado facial con los 5 pasos esenciales", container_type: "kit", accent_color: "#E6A99C", stock: 30, active: 1, featured: 1, category_name: "Limpieza", category_slug: "limpieza", macro_step: "Rutina Completa" }
];

const categories = [
  {
    id: 1,
    name: "Limpieza",
    slug: "limpieza",
    macro_step: "Paso 1: Limpieza",
    step_number: 1,
    product_count: 1
  },
  {
    id: 2,
    name: "Hidratación",
    slug: "hidratacion",
    macro_step: "Paso 2: Hidratación",
    step_number: 2,
    product_count: 1
  },
  {
    id: 3,
    name: "Tratamiento",
    slug: "tratamiento",
    macro_step: "Paso 3: Tratamiento",
    step_number: 3,
    product_count: 1
  },
  {
    id: 4,
    name: "Nutrición",
    slug: "nutricion",
    macro_step: "Paso 4: Nutrición",
    step_number: 4,
    product_count: 1
  },
  {
    id: 5,
    name: "Protección",
    slug: "proteccion",
    macro_step: "Paso 5: Protección",
    step_number: 5,
    product_count: 1
  }
];

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Content-Type', 'application/json');

  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const url = req.url || '';
  const pathname = url.split('?')[0];

  // GET /api/products
  if (pathname === '/api/products') {
    return res.status(200).json({ products, brands: ['YU Skin'] });
  }

  // GET /api/categories
  if (pathname === '/api/categories') {
    return res.status(200).json({ categories });
  }

  // GET /api/products/:id
  const productMatch = pathname.match(/^\/api\/products\/(\d+)$/);
  if (req.method === 'GET' && productMatch) {
    const id = Number(productMatch[1]);
    const product = products.find(p => p.id === id);
    if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
    return res.status(200).json({ product, reviews: [] });
  }

  // Health check
  if (pathname === '/api/health') {
    return res.status(200).json({
      status: 'ok',
      brand: 'YU Skin',
      message: 'API running on Vercel',
      timestamp: new Date().toISOString()
    });
  }

  return res.status(404).json({ error: 'Endpoint not found' });
}
