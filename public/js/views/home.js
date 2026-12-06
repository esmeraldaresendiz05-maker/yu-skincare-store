import { api } from '../api.js';
import { attachProductCardEvents, renderProductCard } from '../components.js';
import { getBrandLogoPath } from '../logo-handler.js';
import { store } from '../store.js';

export async function renderHomeView(container) {
  const { products } = await api.getProducts({ featured: '1' });
  const productsMap = new Map(products.map((p) => [p.id, p]));

  const macroSteps = [
    { num: '01', name: 'Limpieza', desc: 'Geles espumosos, aguas micelares y tónicos preparadores' },
    { num: '02', name: 'Hidratación', desc: 'Esencias ligeras y cremas en gel de uso diario' },
    { num: '03', name: 'Tratamientos', desc: 'Sérums concentrados y mascarillas faciales' },
    { num: '04', name: 'Protección solar', desc: 'Protectores solares fluidos de textura cómoda' }
  ];

  const brands = [
    'SKIN1004', 'COSRX', 'Beauty of Joseon', 'La Roche-Posay',
    'CeraVe', 'Bioderma', 'The Ordinary', 'Eucerin',
    'Neutrogena', 'Clinique', 'Avène', 'NIVEA'
  ];

  container.innerHTML = `
    <!-- Editorial Hero Showcase -->
    <section class="hero-section">
      <div class="container">
        <div class="hero-showcase">
          <div class="hero-content">
            <span class="eyebrow">YU SKIN · TU PIEL, TU ESENCIA</span>
            <h1 class="hero-title">Tu rutina,<br><em>tu esencia.</em></h1>
            <p class="hero-subtitle">
              Descubre una selección curada de marcas coreanas y dermatológicas para el cuidado facial.
              Información transparente, precios visibles y todo lo que necesitas en un solo lugar.
            </p>
            <div class="hero-cta-row">
              <a href="#/catalogo" class="btn btn-primary">Explorar catálogo</a>
              <a href="#/categorias" class="btn btn-secondary">Ver categorías</a>
            </div>

            <div class="hero-metrics">
              <div class="hero-metric-item">
                <strong>20</strong>
                <span>Fórmulas seleccionadas</span>
              </div>
              <div class="hero-metric-item">
                <strong>12</strong>
                <span>Marcas reconocidas</span>
              </div>
              <div class="hero-metric-item">
                <strong>4 pasos</strong>
                <span>Rutina organizada</span>
              </div>
            </div>
          </div>

          <div class="hero-visual">
            <div class="hero-arch-frame">
              <img src="/images/hero-skincare.jpg" alt="Selección minimalista de cuidado facial YU Skin">
            </div>
            <div class="hero-floating-tag">
              <strong>Cuidado facial multimarca</strong>
              <span>Coreano y dermatológico con fichas claras antes de comprar.</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Infinite Brand Marquee -->
    <div class="brand-ribbon" aria-label="Marcas en catálogo">
      <div class="brand-ribbon-track">
        ${[...brands, ...brands].map((b) => `<span class="brand-ribbon-item">${b}</span>`).join('')}
      </div>
    </div>

    <!-- Sección de Marcas Interactiva -->
    <section class="brands-section" style="padding: 60px 28px; background: linear-gradient(135deg, #FFF8F3 0%, #FCEEE7 100%);">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">NUESTROS COLABORADORES</span>
            <h2 class="section-title">Marcas <em>asociadas</em></h2>
            <p class="section-subtitle">Colaboramos con las mejores marcas de cuidado facial del mundo. Haz clic en cualquiera para filtrar productos.</p>
          </div>
        </div>

        <div class="brands-grid" id="brands-filter-grid" style="
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
          gap: 16px;
          margin-top: 40px;
        ">
          ${['CeraVe', 'COSRX', 'Beauty of Joseon', 'SKIN1004', 'La Roche-Posay', 'Cetaphil', 'Neutrogena', 'Anua', 'Round Lab', 'Haruharu Wonder', 'The Ordinary', 'Eucerin', 'AXIS-Y', 'EltaMD', 'Clinique', 'Purito', 'Biodance'].map(brand => {
            const logoPath = getBrandLogoPath(brand);
            return `
              <button class="brand-filter-card" data-brand="${brand}" style="
                background: white;
                border: 2px solid transparent;
                border-radius: 12px;
                padding: 16px;
                display: flex;
                align-items: center;
                justify-content: center;
                min-height: 100px;
                cursor: pointer;
                transition: all 0.3s ease;
                box-shadow: 0 4px 15px rgba(201, 123, 95, 0.1);
              " onmouseover="
                this.style.boxShadow = '0 8px 25px rgba(201, 123, 95, 0.2)';
                this.style.transform = 'translateY(-4px)';
              " onmouseout="
                this.style.boxShadow = '0 4px 15px rgba(201, 123, 95, 0.1)';
                this.style.transform = 'translateY(0)';
              ">
                ${logoPath ? `<img src="${logoPath}" alt="${brand}" style="max-width: 90%; max-height: 70px; object-fit: contain;" onerror="this.style.display='none'; this.parentElement.classList.add('no-logo');"/>` : ''}
                <span class="brand-name-fallback" style="font-size: 12px; font-weight: 600; color: #9C6857; text-align: center; ${logoPath ? 'display: none;' : ''}">${brand}</span>
              </button>
            `;
          }).join('')}
        </div>

        <div style="text-align: center; margin-top: 40px;">
          <button id="clear-brand-filter" class="btn btn-secondary btn-sm" style="display: none;">Limpiar filtro</button>
        </div>
      </div>
    </section>

    <!-- Compra por rutina (Bento Steps) -->
    <section class="section-block">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">RUTINA DIARIA</span>
            <h2 class="section-title">Compra por <em>categoría</em></h2>
            <p class="section-subtitle">Organizamos nuestro catálogo en cuatro pasos esenciales para localizar fácilmente cada producto.</p>
          </div>
          <a href="#/categorias" class="btn btn-secondary btn-sm">Ver las 7 categorías</a>
        </div>

        <div class="step-grid">
          ${macroSteps.map((s) => `
            <button class="step-card" data-step="${s.name}" data-num="${s.num}">
              <div>
                <span class="step-badge">Paso ${s.num}</span>
                <div class="step-name">${s.name}</div>
                <p class="step-desc">${s.desc}</p>
              </div>
              <span class="step-cta">Explorar paso &rarr;</span>
            </button>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Favoritos de YU Skin -->
    <section class="section-block" style="padding-top:16px;">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">SELECCIÓN DESTACADA</span>
            <h2 class="section-title">Favoritos de <em>YU Skin</em></h2>
            <p class="section-subtitle">Artículos destacados de marcas coreanas y dermatológicas disponibles en tienda.</p>
          </div>
          <a href="#/catalogo" class="btn btn-primary btn-sm">Ver los 20 productos</a>
        </div>

        <div class="product-grid" id="home-featured-grid">
          ${products.slice(0, 4).map(renderProductCard).join('')}
        </div>
      </div>
    </section>

    <!-- Editorial Split Showcase -->
    <section class="section-block">
      <div class="container">
        <div class="editorial-split">
          <div class="editorial-split-img">
            <img src="/images/prod-essence.jpg" alt="Esencia e hidratación facial en estudio YU Skin">
          </div>
          <div class="editorial-split-body">
            <span class="eyebrow">NUESTRA PROPUESTA</span>
            <h2 class="section-title" style="margin:12px 0 10px;">Claridad y <em>elegancia</em> en cada ficha</h2>
            <p style="font-size:0.92rem;color:var(--text-secondary);">
              YU Skin reúne diferentes marcas y presupuestos para que compares ingredientes, presentaciones y precios sin navegar entre múltiples sitios.
            </p>
            <div class="pillar-list">
              <div class="pillar-item">
                <div class="pillar-icon">I</div>
                <div>
                  <strong style="font-size:0.9rem;">Información comprensible</strong>
                  <p style="font-size:0.82rem;color:var(--text-secondary);">Explicamos qué tipo de artículo estás consultando, su presentación y características oficiales sin tecnicismos confusos.</p>
                </div>
              </div>
              <div class="pillar-item">
                <div class="pillar-icon">II</div>
                <div>
                  <strong style="font-size:0.9rem;">Cuidado para todas las personas</strong>
                  <p style="font-size:0.82rem;color:var(--text-secondary);">Propuestas para mujeres y hombres que comienzan su rutina o buscan complementar la que ya utilizan.</p>
                </div>
              </div>
              <div class="pillar-item">
                <div class="pillar-icon">III</div>
                <div>
                  <strong style="font-size:0.9rem;">Comunicación responsable</strong>
                  <p style="font-size:0.82rem;color:var(--text-secondary);">No realizamos diagnósticos médicos ni prometemos resultados dermatológicos no verificados.</p>
                </div>
              </div>
            </div>
            <div>
              <a href="#/nosotros" class="btn btn-secondary btn-sm">Conocer Misión y Visión</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Preguntas frecuentes -->
    <section class="section-block" style="padding-top:16px;">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">AYUDA AL COMPRADOR</span>
            <h2 class="section-title">Preguntas <em>frecuentes</em></h2>
          </div>
        </div>
        <div class="faq-list">
          <details class="faq-item" open>
            <summary>¿Cómo funciona el módulo de pagos actualmente?</summary>
            <p>
              El flujo de compra de YU Skin calcula importes, valida existencias y registra tu pedido con estado
              <strong>"Preparado para integración"</strong>. La activación de cobros con tarjeta dependerá de conectar y probar
              una pasarela de pagos externa en una etapa posterior.
            </p>
          </details>
          <details class="faq-item">
            <summary>¿Cuál es la cobertura y costo de envío?</summary>
            <p>
              Atendemos pedidos en Ciudad de México, Estado de México y envíos nacionales. El envío estándar es de
              $99.00 MXN y es gratuito en pedidos iguales o mayores a $899.00 MXN.
            </p>
          </details>
          <details class="faq-item">
            <summary>¿YU Skin realiza diagnósticos dermatológicos o prescribe rutinas?</summary>
            <p>
              No. El alcance de YU Skin es la presentación y venta de productos para el cuidado facial con descripciones claras.
              Si tienes dudas sobre alguna condición específica de la piel, te recomendamos acudir con orientación dermatológica profesional.
            </p>
          </details>
        </div>
      </div>
    </section>
  `;

  container.querySelectorAll('.step-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.catalogFilters.step = btn.dataset.step;
      store.catalogFilters.category = '';
      window.location.hash = '#/catalogo';
    });
  });

  // Event listeners para filtro de marcas
  const brandCards = container.querySelectorAll('.brand-filter-card');
  const clearBtn = document.getElementById('clear-brand-filter');

  brandCards.forEach((card) => {
    card.addEventListener('click', () => {
      const brand = card.dataset.brand;
      
      // Toggle selección
      if (card.dataset.selected === 'true') {
        card.dataset.selected = 'false';
        card.style.borderColor = 'transparent';
        card.style.backgroundColor = 'white';
        store.catalogFilters.brand = '';
        clearBtn.style.display = 'none';
      } else {
        // Deseleccionar otros
        brandCards.forEach(c => {
          c.dataset.selected = 'false';
          c.style.borderColor = 'transparent';
          c.style.backgroundColor = 'white';
        });
        
        // Seleccionar este
        card.dataset.selected = 'true';
        card.style.borderColor = '#9C6857';
        card.style.backgroundColor = 'rgba(201, 123, 95, 0.05)';
        store.catalogFilters.brand = brand;
        clearBtn.style.display = 'inline-block';
      }
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      brandCards.forEach(c => {
        c.data.selected = 'false';
        c.style.borderColor = 'transparent';
        c.style.backgroundColor = 'white';
      });
      store.catalogFilters.brand = '';
      clearBtn.style.display = 'none';
    });
  }

  const grid = document.getElementById('home-featured-grid');
  if (grid) {
    attachProductCardEvents(grid, productsMap);
  }
}
