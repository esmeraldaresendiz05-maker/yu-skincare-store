// Mapeo de productos a imágenes placeholder por categoría
// Facilita la sustitución por imágenes reales posteriormente

export const CONTAINER_TYPE_IMAGES = {
  'cleanser': '/images/placeholder-cleanser.svg',
  'toner': '/images/placeholder-toner.svg',
  'essence': '/images/placeholder-toner.svg',
  'serum': '/images/placeholder-serum.svg',
  'gel': '/images/placeholder-cream.svg',
  'jar': '/images/placeholder-cream.svg',
  'sunscreen': '/images/placeholder-sunscreen.svg',
  'mask': '/images/placeholder-mask.svg',
  'eye-cream': '/images/placeholder-cream.svg',
  'spray': '/images/placeholder-toner.svg',
  'balm': '/images/placeholder-cream.svg',
  'oil': '/images/placeholder-serum.svg',
  'primer': '/images/placeholder-toner.svg',
  'exfoliant': '/images/placeholder-cleanser.svg',
  'kit': '/images/placeholder-cream.svg'
};

export function getProductImagePath(product) {
  // Primero intenta encontrar una imagen real con el nombre del producto
  const productImagePath = `/images/product-${product.id}.jpg`;
  
  // Si existe una imagen real, usarla
  // Si no, usar el placeholder según el tipo de contenedor
  const placeholderPath = CONTAINER_TYPE_IMAGES[product.container_type] || '/images/placeholder-cream.svg';
  
  return {
    real: productImagePath,
    placeholder: placeholderPath,
    fallback: placeholderPath
  };
}

export function getProductImageHTML(product) {
  const paths = getProductImagePath(product);
  const alt = `${product.brand || ''} ${product.name || 'Producto YU Skin'}`.trim();
  
  // Intenta cargar la imagen real, si no existe cae al placeholder
  return `
    <picture>
      <source srcset="${paths.real}" media="(min-width: 1px)">
      <img 
        src="${paths.placeholder}" 
        alt="${escapeHtml(alt)}"
        class="product-photo"
        loading="lazy"
        onerror="this.src='${paths.fallback}'"
      >
    </picture>
  `;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Referencia de producto a ID para cuando tengas las imágenes reales:
// Renombra tus imágenes como: product-1.jpg, product-2.jpg, ..., product-50.jpg
// Y colócalas en /public/images/
// El sistema cargará las reales automáticamente si existen

export const PRODUCT_CATEGORIES = {
  'cleanser': '1-8 (Limpieza facial)',
  'toner': '9, 11, 12, 13, 15 (Tónicos)',
  'essence': '10, 14, 16, 34, 43, 49 (Esencias)',
  'serum': '17-26 (Sueros y tratamientos)',
  'gel': '27, 33, 39 (Geles)',
  'jar': '28-32, 35-36, 38, 40-41, 45-46 (Cremas)',
  'sunscreen': '37, 39-44 (Protección solar)',
  'mask': '45-50 (Mascarillas)',
  'eye-cream': '49 (Contorno de ojos)'
};
