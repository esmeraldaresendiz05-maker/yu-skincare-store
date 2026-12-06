// Manejo de logotipos de marcas
export const BRAND_LOGOS = {
  'CeraVe': 'cerave',
  'COSRX': 'cosrx',
  'Beauty of Joseon': 'beauty-of-joseon',
  'SKIN1004': 'skin1004',
  'La Roche-Posay': 'la-roche-posay',
  'Cetaphil': 'cetaphil',
  'Neutrogena': 'neutrogena',
  'Anua': 'anua',
  'Round Lab': 'round-lab',
  'Haruharu Wonder': 'haruharu-wonder',
  'The Ordinary': 'the-ordinary',
  'Eucerin': 'eucerin',
  'AXIS-Y': 'axis-y',
  'EltaMD': 'eltamd',
  'Clinique': 'clinique',
  'Purito': 'purito',
  'Biodance': 'biodance'
};

export function getBrandLogoPath(brandName) {
  const logoId = BRAND_LOGOS[brandName];
  if (!logoId) return null;
  return `/marcas/${logoId}.svg`;
}

export function renderBrandLogo(brandName, size = 'small') {
  const logoPath = getBrandLogoPath(brandName);
  
  if (!logoPath) {
    // Fallback: mostrar nombre de marca
    return `<div class="brand-logo-fallback" style="font-size: 12px; font-weight: 600; color: #9C6857; text-align: center; padding: 4px;">${brandName}</div>`;
  }
  
  const sizeStyles = {
    small: 'width: 60px; height: 30px;',
    medium: 'width: 100px; height: 50px;',
    large: 'width: 150px; height: 75px;'
  };
  
  return `<img src="${logoPath}" alt="${brandName}" class="brand-logo" style="${sizeStyles[size]} object-fit: contain;" onerror="this.style.display='none'; this.parentElement.innerHTML='<div class=\"brand-logo-fallback\" style=\"font-size: 12px; font-weight: 600; color: #9C6857; text-align: center; padding: 4px;\">${brandName}</div>'"/>`;
}

export function renderBrandsSection() {
  const brands = Object.keys(BRAND_LOGOS);
  
  let html = `
    <section class="brands-section" style="padding: 60px 28px; background: linear-gradient(135deg, #FFF8F3 0%, #FCEEE7 100%);">
      <div class="container">
        <h2 style="text-align: center; font-family: 'Cormorant Garamond', serif; font-size: 2.2rem; color: #9C6857; margin-bottom: 10px; font-weight: 600;">Marcas Asociadas</h2>
        <p style="text-align: center; color: #8C746B; font-size: 0.95rem; margin-bottom: 40px;">Colaboramos con las mejores marcas de cuidado facial del mundo</p>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 20px; justify-items: center; align-items: center;">
  `;
  
  for (const brand of brands) {
    const logoPath = getBrandLogoPath(brand);
    html += `
      <div style="
        background: white;
        border-radius: 12px;
        padding: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 80px;
        box-shadow: 0 4px 15px rgba(201, 123, 95, 0.1);
        transition: all 0.3s ease;
        cursor: pointer;
      " class="brand-card" onmouseover="this.style.boxShadow='0 8px 25px rgba(201, 123, 95, 0.2)'; this.style.transform='translateY(-4px)'" onmouseout="this.style.boxShadow='0 4px 15px rgba(201, 123, 95, 0.1)'; this.style.transform='translateY(0)'">
    `;
    
    if (logoPath) {
      html += `<img src="${logoPath}" alt="${brand}" style="max-width: 90%; max-height: 60px; object-fit: contain;" onerror="this.style.display='none'; this.parentElement.innerHTML='<div style=\"font-size: 11px; font-weight: 600; color: #9C6857; text-align: center; padding: 4px;\">${brand}</div>'"/>`;
    } else {
      html += `<div style="font-size: 12px; font-weight: 600; color: #9C6857; text-align: center;">${brand}</div>`;
    }
    
    html += `</div>`;
  }
  
  html += `
        </div>
      </div>
    </section>
  `;
  
  return html;
}
