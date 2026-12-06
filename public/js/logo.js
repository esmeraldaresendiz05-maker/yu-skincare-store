// Logotipo oficial de YU Skin (Propuesta 1: Rombo con la letra Y)
// y mapeo de fotografía editorial de estudio por tipo de producto

export function renderHeaderLogo() {
  return `
    <div style="display:flex;align-items:center;gap:11px;">
      <svg width="38" height="38" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M40 6 L74 40 L40 74 L6 40 Z" stroke="#9C6857" stroke-width="2.5" stroke-linejoin="miter"/>
        <line x1="27" y1="19" x2="27" y2="61" stroke="#9C6857" stroke-width="2.3"/>
        <line x1="53" y1="19" x2="53" y2="61" stroke="#9C6857" stroke-width="2.3"/>
        <path d="M31 28 L40 41 L49 28 M40 41 L40 57" stroke="#9C6857" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <div style="display:flex;flex-direction:column;line-height:1;">
        <span style="font-family:'Cormorant Garamond',serif;font-size:1.45rem;font-weight:600;letter-spacing:0.16em;color:#9C6857;">YU SKIN</span>
        <span style="display:block;width:28px;height:1.5px;background:#9C6857;margin-top:3px;"></span>
      </div>
    </div>
  `;
}

export function renderOfficialVerticalLogo(size = 86) {
  return `
    <div style="display:inline-flex;flex-direction:column;align-items:center;gap:6px;">
      <svg width="${size}" height="${size}" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Logotipo oficial YU Skin">
        <path d="M40 6 L74 40 L40 74 L6 40 Z" stroke="#9C6857" stroke-width="2.4"/>
        <line x1="27" y1="19" x2="27" y2="61" stroke="#9C6857" stroke-width="2.2"/>
        <line x1="53" y1="19" x2="53" y2="61" stroke="#9C6857" stroke-width="2.2"/>
        <path d="M31 28 L40 41 L49 28 M40 41 L40 57" stroke="#9C6857" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span style="font-family:'Montserrat',sans-serif;font-size:0.88rem;font-weight:500;letter-spacing:0.28em;color:#9C6857;">YU SKIN</span>
      <span style="display:block;width:24px;height:1.5px;background:#9C6857;"></span>
    </div>
  `;
}

export function renderProductIllustration(product) {
  // Sistema de imágenes: usar imágenes categoría-específicas existentes
  const type = product?.container_type || 'jar';
  
  let src;
  if (type === 'cleanser') src = '/images/prod-cleanser.jpg';
  else if (type === 'toner') src = '/images/prod-essence.jpg';
  else if (type === 'essence') src = '/images/prod-essence.jpg';
  else if (type === 'serum') src = '/images/prod-serum.jpg';
  else if (type === 'jar') src = '/images/prod-jar.jpg';
  else if (type === 'gel') src = '/images/prod-serum.jpg';
  else if (type === 'sunscreen') src = '/images/prod-sunscreen.jpg';
  else if (type === 'mask') src = '/images/prod-cleanser.jpg';
  else if (type === 'eye-cream') src = '/images/prod-jar.jpg';
  else src = '/images/prod-serum.jpg';
  
  const alt = `${product.brand || ''} ${product.name || 'Producto YU Skin'}`.trim();
  return `<img src="${src}" alt="${escapeAttr(alt)}" class="product-photo" loading="lazy">`;
}

function escapeAttr(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
