// ─── PAGES ────────────────────────────────────────────────

// ══ HOME PAGE ════════════════════════════════════════════
function renderHome() {
  const slides = [
    { label:'New Collection 2025', title:'Draped in\nTimeless Grace', sub:'Discover our exclusive bridal and festive collections, crafted with centuries of artisanal heritage.', cta:'Explore Women\'s', link:'/women', bg:'assets/images/hero-women.png', gradient:'linear-gradient(110deg,rgba(44,44,44,.65) 0%,rgba(44,44,44,.15) 60%,transparent 100%)' },
    { label:'Men\'s Heritage Line', title:'Regal\nElegance Redefined', sub:'Premium sherwanis, kurtas and Bandhgala suits for the discerning gentleman.', cta:'Shop Men\'s', link:'/men', bg:'assets/images/hero-men.png', gradient:'linear-gradient(110deg,rgba(44,44,44,.6) 0%,rgba(44,44,44,.1) 60%,transparent 100%)' },
    { label:'Artisan Craftsmanship', title:'The Art of\nIndian Textiles', sub:'Every thread tells a story. From Banarasi silk to Kanjeevaram — experience luxury woven by hand.', cta:'View Catalogue', link:'/women', bg:'assets/images/hero-collection.png', gradient:'linear-gradient(110deg,rgba(20,10,5,.7) 0%,rgba(20,10,5,.2) 60%,transparent 100%)' },
    { label:'Bridal Collection', title:'Your Perfect\nBridal Story', sub:'Bespoke lehengas, sarees and gowns to make your most special day unforgettable.', cta:'Bridal Wear', link:'/women', bg:'assets/images/hero-women.png', gradient:'linear-gradient(135deg,rgba(100,20,20,.65) 0%,rgba(44,44,44,.1) 60%,transparent 100%)' },
    { label:'Limited Edition', title:'Exclusive\nDesigner Pieces', sub:'Handpicked curations from master craftsmen across India — available only at Raaha.', cta:'Shop Now', link:'/women', bg:'assets/images/hero-men.png', gradient:'linear-gradient(110deg,rgba(10,20,44,.65) 0%,rgba(10,20,44,.1) 60%,transparent 100%)' },
  ];

  const newArrivals = PRODUCTS.filter(p => p.badge === 'New' || p.badge === 'Trending').slice(0,8);
  const bestsellers  = PRODUCTS.filter(p => p.badge === 'Bestseller').slice(0,4);
  const womenCats = CATEGORIES.women;
  const menCats   = CATEGORIES.men;

  // Auto-Scroll Showcase
  const showcaseProds = [...PRODUCTS].filter(p => p.badge === 'Trending' || p.badge === 'New');
  const showcaseTrackHtml = [...showcaseProds, ...showcaseProds].map(p => {
    const catImgMap = { 'sarees':'cat-saree.png', 'anarkalis':'cat-saree.png', 'kurta-sets':'cat-saree.png', 'lehengas':'cat-lehenga.png', 'gowns':'cat-lehenga.png', 'sherwanis':'cat-sherwani.png', 'indo-western':'cat-sherwani.png', 'suits':'cat-suit.png', 'kurta-pajama':'cat-suit.png' };
    const imgUrl = `assets/images/${catImgMap[p.category] || 'cat-saree.png'}`;
    return `
    <div class="showcase-card" onclick="navigate('/product/${p.id}')">
      <div class="showcase-card__img">
        <div style="width:100%; height:100%; background-image:url('${imgUrl}'); background-size:cover; background-position:center top;"></div>
      </div>
      <div class="showcase-card__body">
        <div class="showcase-card__cat">${p.category.replace('-',' ')}</div>
        <div class="showcase-card__name">${p.name}</div>
        <div class="showcase-card__price">${formatPrice(p.price)}</div>
      </div>
    </div>`;
  }).join('');

  const showcaseHtml = `
  <section class="showcase-strip" aria-label="Trending Products Showcase">
    <div class="showcase-strip__header">
      <h3>TRENDING NOW</h3>
    </div>
    <div class="showcase-track">
      ${showcaseTrackHtml}
    </div>
  </section>`;

  // Editorial Highlights
  const highlightProds = [...PRODUCTS].filter(p => p.badge === 'Trending' || p.badge === 'New').slice(0,3);
  const highlightsHtml = `
  <section class="section" style="background:var(--ivory); padding-top:6rem; padding-bottom:2rem">
    <div class="container">
      <div class="section-header reveal" style="text-align:center; margin-bottom:4rem">
        <span class="label-caps" style="color:var(--gold)">Curated Highlights</span>
        <h2 class="display-md" style="margin-top:.5rem">Trending Now</h2>
        <div class="divider-gold" style="margin: 1.5rem auto"></div>
      </div>
      <div class="editorial-grid reveal">
        ${highlightProds.map((p,i) => {
          const catImgMap = { 'sarees':'cat-saree.png', 'anarkalis':'cat-saree.png', 'kurta-sets':'cat-saree.png', 'lehengas':'cat-lehenga.png', 'gowns':'cat-lehenga.png', 'sherwanis':'cat-sherwani.png', 'indo-western':'cat-sherwani.png', 'suits':'cat-suit.png', 'kurta-pajama':'cat-suit.png' };
          const imgUrl = `assets/images/${catImgMap[p.category] || 'cat-saree.png'}`;
          return `
          <div class="editorial-card editorial-card--${i}" onclick="navigate('/product/${p.id}')">
            <div class="editorial-card__img-wrap">
              <div class="editorial-card__img" style="background-image:url('${imgUrl}')"></div>
            </div>
            <div class="editorial-card__info">
              <div class="editorial-card__cat">${p.category}</div>
              <h3 class="editorial-card__name">${p.name}</h3>
              <div class="editorial-card__price">${formatPrice(p.price)}</div>
              <span class="editorial-card__link">View Details →</span>
            </div>
          </div>`;
        }).join('')}
      </div>
    </div>
  </section>`;

  return `
  <!-- HERO CAROUSEL -->
  <section class="hero" aria-label="Featured Collections">
    ${slides.map((s,i)=>`
    <div class="hero-slide ${i===0?'active':''}" data-index="${i}" role="tabpanel" ${i===0?'':'aria-hidden="true"'}>
      <div class="hero-slide__text-pane">
        <div class="hero-slide__content">
          <span class="label-caps hero-slide__label">${s.label}</span>
          <h1 class="hero-slide__title">${s.title.replace('\n','<br>')}</h1>
          <p class="hero-slide__sub">${s.sub}</p>
          <div class="hero-slide__cta">
            <button class="btn btn-gold btn-lg" onclick="navigate('${s.link}')">${s.cta}</button>
            <button class="btn btn-outline btn-lg" style="border-color:var(--charcoal);color:var(--charcoal)" onclick="navigate('/about')">Our Story</button>
          </div>
        </div>
      </div>
      <div class="hero-slide__image-pane">
        <div class="hero-slide__bg" style="background-image:url('${s.bg}')"></div>
      </div>
    </div>`).join('')}
    <button class="hero-arrow hero-arrow-prev" onclick="heroSlide(-1)" aria-label="Previous Slide">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
    </button>
    <button class="hero-arrow hero-arrow-next" onclick="heroSlide(1)"  aria-label="Next Slide">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
    </button>
    <div class="hero-controls" role="tablist">
      ${slides.map((_,i)=>`<div class="hero-dot ${i===0?'active':''}" onclick="goToSlide(${i})" role="tab" aria-label="Go to slide ${i+1}"></div>`).join('')}
    </div>
  </section>

  <!-- SHOWCASE STRIP -->
  ${showcaseHtml}

  <!-- EDITORIAL HIGHLIGHTS -->
  ${highlightsHtml}

  <!-- CATEGORY STRIP -->
  <nav class="category-strip" aria-label="Category Navigation">
    <div class="container">
      <div class="category-strip-inner">
        <div class="cat-pill" onclick="navigate('/women')" role="button"><span class="cat-pill__icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"/></svg></span>Women's Collection</div>
        <div class="cat-pill" onclick="navigate('/men')" role="button"><span class="cat-pill__icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"/></svg></span>Men's Collection</div>
        ${womenCats.map(c=>`<div class="cat-pill" onclick="navigate('/women?cat=${c.id}')" role="button"><span class="cat-pill__icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"/></svg></span>${c.name}</div>`).join('')}
        ${menCats.map(c=>`<div class="cat-pill" onclick="navigate('/men?cat=${c.id}')" role="button"><span class="cat-pill__icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"/></svg></span>${c.name}</div>`).join('')}
      </div>
    </div>
  </nav>

  <!-- FEATURED COLLECTIONS -->
  <section class="section" style="background:var(--white)">
    <div class="container">
      <div class="section-header reveal">
        <span class="label-caps">Curated For You</span>
        <h2 class="display-md">Our Collections</h2>
        <div class="divider-gold"></div>
        <p>Every piece at Raaha is handpicked for its craftsmanship, quality, and timeless appeal.</p>
      </div>
      <div class="collections-grid reveal">
        <div class="collection-card" onclick="navigate('/women?cat=sarees')">
          <div class="collection-card__bg" style="background-image:url('assets/images/cat-saree.png');background-size:cover;background-position:center"></div>
          <div class="collection-card__overlay"></div>
          <div class="collection-card__info">
            <div class="collection-card__label">Women's</div>
            <div class="collection-card__name">Silk Sarees</div>
            <div class="collection-card__link">Explore Collection →</div>
          </div>
        </div>
        <div class="collection-card" onclick="navigate('/women?cat=lehengas')">
          <div class="collection-card__bg" style="background-image:url('assets/images/cat-lehenga.png');background-size:cover;background-position:center top"></div>
          <div class="collection-card__overlay"></div>
          <div class="collection-card__info">
            <div class="collection-card__label">Women's</div>
            <div class="collection-card__name">Bridal Lehengas</div>
            <div class="collection-card__link">Explore →</div>
          </div>
        </div>
        <div class="collection-card" onclick="navigate('/men?cat=sherwanis')">
          <div class="collection-card__bg" style="background-image:url('assets/images/cat-sherwani.png');background-size:cover;background-position:center top"></div>
          <div class="collection-card__overlay"></div>
          <div class="collection-card__info">
            <div class="collection-card__label">Men's</div>
            <div class="collection-card__name">Wedding Sherwanis</div>
            <div class="collection-card__link">Explore →</div>
          </div>
        </div>
        <div class="collection-card" onclick="navigate('/women?cat=gowns')">
          <div class="collection-card__bg" style="background-image:url('assets/images/cat-lehenga.png');background-size:cover;background-position:center top"></div>
          <div class="collection-card__overlay"></div>
          <div class="collection-card__info">
            <div class="collection-card__label">Women's</div>
            <div class="collection-card__name">Designer Gowns</div>
            <div class="collection-card__link">Explore →</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- STATS BAR -->
  <section class="stats-bar" aria-label="Our Impact">
    <div class="container">
      <div class="stats-inner">
        <div class="stat-item"><div class="stat-number">500+</div><div class="stat-label">Unique Designs</div></div>
        <div class="stat-item"><div class="stat-number">15+</div><div class="stat-label">Years of Heritage</div></div>
        <div class="stat-item"><div class="stat-number">12K+</div><div class="stat-label">Happy Customers</div></div>
        <div class="stat-item"><div class="stat-number">25+</div><div class="stat-label">Artisan Partners</div></div>
      </div>
    </div>
  </section>

  <!-- NEW ARRIVALS -->
  <section class="section">
    <div class="container">
      <div class="section-header reveal">
        <span class="label-caps">Just In</span>
        <h2 class="display-md">New Arrivals</h2>
        <div class="divider-gold"></div>
      </div>
      <div class="h-scroll new-arrivals-scroll" role="list">
        ${newArrivals.map(p=>`<div role="listitem">${buildProductCard(p)}</div>`).join('')}
      </div>
      <div style="display:flex; justify-content:center; gap:1rem; flex-wrap:wrap; margin-top:2.5rem">
        <button class="btn btn-outline-gold btn-lg" onclick="navigate('/women')">View All Women's →</button>
        <button class="btn btn-outline btn-lg" onclick="navigate('/men')">View All Men's →</button>
      </div>
    </div>
  </section>

  <!-- BRAND STORY -->
  <section class="section" style="background:var(--white)">
    <div class="container">
      <div class="brand-story reveal">
        <div class="brand-story__image">
          <img src="assets/images/brand-story.png" alt="Artisan weaving Banarasi silk" class="brand-story__img" style="width:100%;height:100%;object-fit:cover">
        </div>
        <div>
          <p class="brand-story__kicker">Our Heritage</p>
          <h2 class="brand-story__title display-md">Craftsmanship That Tells a Story</h2>
          <div class="divider-gold" style="margin:0 0 1.5rem"></div>
          <p class="brand-story__text">Raaha Boutique was born from a deep reverence for India's extraordinary textile heritage. We believe that every weave, every thread, and every embellishment carries the soul of the artisan who crafted it.</p>
          <p class="brand-story__text">We work directly with master craftsmen across Varanasi, Kanchipuram, Surat, and Lucknow — ensuring that every piece in our collection is authentic, fairly traded, and crafted to last lifetimes.</p>
          <button class="btn btn-outline-gold" onclick="navigate('/about')">Read Our Story →</button>
          <div class="brand-story__sign">— Raaha</div>
        </div>
      </div>
    </div>
  </section>

  <!-- BESTSELLERS -->
  <section class="section">
    <div class="container">
      <div class="section-header reveal">
        <span class="label-caps">Most Loved</span>
        <h2 class="display-md">Bestsellers</h2>
        <div class="divider-gold"></div>
      </div>
      <div class="grid-4">
        ${bestsellers.map(p=>`<div class="reveal">${buildProductCard(p)}</div>`).join('')}
      </div>
    </div>
  </section>`;
}

// Hero carousel logic
let currentSlide = 0, slideTimer;
function heroSlide(dir) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;
  slides[currentSlide].classList.remove('active');
  slides[currentSlide].setAttribute('aria-hidden', 'true');
  dots[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + dir + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  slides[currentSlide].setAttribute('aria-hidden', 'false');
  dots[currentSlide].classList.add('active');
  resetSlideTimer();
}
function goToSlide(i) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;
  slides[currentSlide].classList.remove('active');
  slides[currentSlide].setAttribute('aria-hidden', 'true');
  dots[currentSlide].classList.remove('active');
  currentSlide = i;
  slides[currentSlide].classList.add('active');
  slides[currentSlide].setAttribute('aria-hidden', 'false');
  dots[currentSlide].classList.add('active');
  resetSlideTimer();
}
function resetSlideTimer() { clearInterval(slideTimer); slideTimer = setInterval(()=>heroSlide(1), 5000); }
function startCarousel()   { slideTimer = setInterval(()=>heroSlide(1), 5000); }

// ══ CATALOGUE PAGE ════════════════════════════════════════
let _gridCols = 3;

function renderCatalogue(gender, urlParams) {
  const genderLabel = gender === 'women' ? "Women's" : "Men's";
  const cats        = CATEGORIES[gender];
  const activeCat   = urlParams?.get('cat') || 'all';
  const allProds    = getProductsByGender(gender);
  let   products    = activeCat !== 'all' ? allProds.filter(p => p.category === activeCat) : allProds;
  const allCats     = [{ id:'all', name:'All' }, ...cats];
  const occasions   = [...new Set(allProds.map(p => p.occasion))].sort();

  return `
  <header class="catalogue-hero" style="position:relative; overflow:hidden" onmousemove="const r=this.getBoundingClientRect();const g=this.querySelector('.hero-glow');g.style.transform=\`translate(\${event.clientX-r.left}px,\${event.clientY-r.top}px)\`;g.style.opacity=1" onmouseleave="this.querySelector('.hero-glow').style.opacity=0">
    <div class="hero-glow" style="position:absolute; top:0; left:0; width:600px; height:600px; background:radial-gradient(circle, rgba(201,169,110,0.2) 0%, transparent 60%); border-radius:50%; pointer-events:none; transform:translate(-50%, -50%); transition: opacity 0.3s ease; opacity: 0; z-index:0; margin-left:-300px; margin-top:-300px"></div>
    <div class="container reveal" style="position:relative; z-index:1; background:rgba(255,255,255,0.08); backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px); padding:2.5rem 4rem; border-radius:16px; border:1px solid rgba(255,255,255,0.15); box-shadow:0 8px 32px rgba(0,0,0,0.2); display:inline-block">
      <nav style="margin-bottom:.5rem;font-size:.8rem;color:rgba(255,255,255,.6)">
        <a href="#" onclick="navigate('/')" style="color:inherit;text-decoration:none">Home</a> / <span style="color:var(--white)">${genderLabel}</span>
      </nav>
      <h1 class="display-md" style="margin:0;color:var(--white)">${genderLabel} Collection</h1>
      <p style="margin-top:.5rem;color:rgba(255,255,255,.8)">${allProds.length} handpicked designs</p>
    </div>
  </header>
  <div class="section" style="padding-top:2rem">
    <div class="container">
      <div class="catalogue-toolbar">
        <div style="display:flex;align-items:center;gap:.75rem;flex-wrap:wrap">
          <button class="mobile-filter-btn" onclick="document.querySelector('.filters-sidebar').classList.toggle('mobile-open')">⊟ Filters</button>
          <span class="results-count" id="results-count">${products.length} results</span>
        </div>
        <div style="display:flex;gap:.75rem;align-items:center;flex-wrap:wrap">
          <input class="form-control" id="catalogue-search" placeholder="Search ${genderLabel.toLowerCase()}..." style="width:200px;padding:.5rem 1rem" oninput="applyCatalogueFilters('${gender}')">
          <select class="sort-select" id="sort-select" onchange="applyCatalogueFilters('${gender}')">
            <option value="default">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name">Name A–Z</option>
          </select>
          <div class="grid-toggle" style="display:flex;align-items:center;gap:.25rem">
            <button class="grid-toggle-btn" title="4 columns" onclick="setGridCols(4,this)" style="display:flex;align-items:center;justify-content:center;padding:6px">
              <svg width="18" height="18" viewBox="0 0 24 24"><rect x="3" y="3" width="3" height="18" fill="currentColor"/><rect x="8" y="3" width="3" height="18" fill="currentColor"/><rect x="13" y="3" width="3" height="18" fill="currentColor"/><rect x="18" y="3" width="3" height="18" fill="currentColor"/></svg>
            </button>
            <button class="grid-toggle-btn active" title="3 columns" onclick="setGridCols(3,this)" style="display:flex;align-items:center;justify-content:center;padding:6px">
              <svg width="18" height="18" viewBox="0 0 24 24"><rect x="4" y="3" width="4" height="18" fill="currentColor"/><rect x="10" y="3" width="4" height="18" fill="currentColor"/><rect x="16" y="3" width="4" height="18" fill="currentColor"/></svg>
            </button>
            <button class="grid-toggle-btn" title="2 columns" onclick="setGridCols(2,this)" style="display:flex;align-items:center;justify-content:center;padding:6px">
              <svg width="18" height="18" viewBox="0 0 24 24"><rect x="5" y="3" width="6" height="18" fill="currentColor"/><rect x="13" y="3" width="6" height="18" fill="currentColor"/></svg>
            </button>
            <button class="grid-toggle-btn" title="List view" onclick="setGridCols('list',this)" style="display:flex;align-items:center;justify-content:center;padding:6px">
              <svg width="18" height="18" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="3" fill="currentColor"/><rect x="3" y="10.5" width="18" height="3" fill="currentColor"/><rect x="3" y="17" width="18" height="3" fill="currentColor"/></svg>
            </button>
          </div>
        </div>
      </div>
      <div class="catalogue-layout">
        <aside class="filters-sidebar">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1.25rem">
            <h3 style="font-family:var(--serif);font-size:1.1rem;font-weight:600">Filters</h3>
            <button style="font-size:.75rem;color:var(--gold);font-weight:500;cursor:pointer" onclick="clearAllFilters('${gender}')">Clear All</button>
          </div>
          <div class="filter-group">
            <h4>Category</h4>
            ${allCats.map(c=>`<label class="filter-option"><input type="radio" name="cat-filter" value="${c.id}" ${activeCat===c.id?'checked':''} onchange="applyCatalogueFilters('${gender}')"><span>${c.name}</span><span class="count">${c.id==='all'?allProds.length:allProds.filter(p=>p.category===c.id).length}</span></label>`).join('')}
          </div>
          <div class="filter-group">
            <h4>Price Range</h4>
            ${[['all-price','All Prices'],['0-4999','Under ₹5,000'],['5000-14999','₹5,000 – ₹15,000'],['15000-29999','₹15,000 – ₹30,000'],['30000-9999999','Above ₹30,000']].map(([v,l],i)=>`<label class="filter-option"><input type="radio" name="price-filter" value="${v}" ${i===0?'checked':''} onchange="applyCatalogueFilters('${gender}')"><span>${l}</span></label>`).join('')}
          </div>
          <div class="filter-group">
            <h4>Occasion</h4>
            ${occasions.map(o=>`<label class="filter-option"><input type="checkbox" class="occ-filter" value="${o}" onchange="applyCatalogueFilters('${gender}')"><span>${o}</span><span class="count">${allProds.filter(p=>p.occasion===o).length}</span></label>`).join('')}
          </div>
          <div class="filter-group">
            <h4>Availability</h4>
            <label class="filter-option"><input type="checkbox" id="instock-filter" onchange="applyCatalogueFilters('${gender}')"><span>In Stock Only</span></label>
          </div>
        </aside>
        <div>
          <div class="products-grid grid-cols-${_gridCols}" id="products-grid">
            ${products.map(p=>buildProductCard(p)).join('')}
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

function setGridCols(cols, btn) {
  _gridCols = cols;
  document.querySelectorAll('.grid-toggle-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  grid.style.gridTemplateColumns = ''; // Prevent inline styles from overriding mobile
  if (cols === 'list') { grid.className = 'products-list'; }
  else { grid.className = `products-grid grid-cols-${cols}`; }
}

function applyCatalogueFilters(gender) {
  let prods = getProductsByGender(gender);
  const catVal = document.querySelector('input[name="cat-filter"]:checked')?.value || 'all';
  if (catVal !== 'all') prods = prods.filter(p => p.category === catVal);
  const priceVal = document.querySelector('input[name="price-filter"]:checked')?.value || 'all-price';
  if (priceVal !== 'all-price') { const [mn,mx] = priceVal.split('-').map(Number); prods = prods.filter(p => p.price >= mn && p.price <= mx); }
  const occVals = [...document.querySelectorAll('.occ-filter:checked')].map(c => c.value);
  if (occVals.length) prods = prods.filter(p => occVals.includes(p.occasion));
  if (document.getElementById('instock-filter')?.checked) prods = prods.filter(p => p.stock !== 'out-of-stock');
  const q = document.getElementById('catalogue-search')?.value || '';
  if (q) prods = prods.filter(p => p.name.toLowerCase().includes(q.toLowerCase()) || p.fabric.toLowerCase().includes(q.toLowerCase()));
  const sort = document.getElementById('sort-select')?.value || 'default';
  prods = sortProducts(prods, sort);
  const grid = document.getElementById('products-grid');
  const count = document.getElementById('results-count');
  if (grid) {
    grid.innerHTML = prods.length ? prods.map(p=>buildProductCard(p)).join('') : `<div class="no-results" style="grid-column:1/-1"><div class="no-results__icon">🔍</div><h3>No results</h3><p>Try adjusting your filters.</p></div>`;
    if (!grid.classList.contains('products-list') && _gridCols !== 'list') grid.style.gridTemplateColumns = `repeat(${_gridCols},1fr)`;
  }
  if (count) count.textContent = `${prods.length} results`;
}

function clearAllFilters(gender) {
  document.querySelectorAll('input[name="cat-filter"]').forEach((r,i) => r.checked = i===0);
  document.querySelectorAll('input[name="price-filter"]').forEach((r,i) => r.checked = i===0);
  document.querySelectorAll('.occ-filter').forEach(c => c.checked = false);
  const s = document.getElementById('instock-filter'); if (s) s.checked = false;
  const q = document.getElementById('catalogue-search'); if (q) q.value = '';
  applyCatalogueFilters(gender);
}

function filterCatalogue(gender, cat) { navigate(`/${gender}${cat!=='all'?'?cat='+cat:''}`); }
function searchCatalogue(gender) { applyCatalogueFilters(gender); }
function sortCatalogue(gender) {
  const q = document.getElementById('catalogue-search')?.value || '';
  searchCatalogue(gender);
}

function sortProducts(arr, mode) {
  const a = [...arr];
  if (mode==='price-asc')  return a.sort((x,y)=>x.price-y.price);
  if (mode==='price-desc') return a.sort((x,y)=>y.price-x.price);
  if (mode==='name')       return a.sort((x,y)=>x.name.localeCompare(y.name));
  return a;
}

// ══ PRODUCT DETAIL ════════════════════════════════════════
function renderProduct(id) {
  const p = getProductById(parseInt(id));
  if (!p) return `<div class="section" style="padding-top:calc(var(--nav-h)+4rem);text-align:center"><h2>Product not found</h2><button class="btn btn-gold" style="margin-top:1.5rem" onclick="navigate('/')">Go Home</button></div>`;

  const disc    = p.originalPrice ? Math.round((1-p.price/p.originalPrice)*100) : 0;
  const related = PRODUCTS.filter(x => x.category===p.category && x.id!==p.id).slice(0,4);

  const catImgMap = { 'sarees':'cat-saree.png', 'anarkalis':'cat-saree.png', 'kurta-sets':'cat-saree.png', 'lehengas':'cat-lehenga.png', 'gowns':'cat-lehenga.png', 'sherwanis':'cat-sherwani.png', 'indo-western':'cat-sherwani.png', 'suits':'cat-suit.png', 'kurta-pajama':'cat-suit.png' };
  const imgUrl = p.customImg ? (p.customImg.startsWith('http') ? p.customImg : `assets/images/${p.customImg}`) : `assets/images/${catImgMap[p.category] || 'cat-saree.png'}`;

  return `
  <div class="product-detail section">
    <div class="container">
      <div class="product-layout">
        <!-- Gallery -->
        <div class="product-gallery">
          <div class="product-main-img" style="aspect-ratio:3/4; overflow:hidden; border-radius:var(--radius-md); background-image:url('${imgUrl}'); background-size:cover; background-position:center top;">
          </div>
          <div class="product-thumbs">
            ${p.colors.slice(0,3).map((c,i)=>`<div class="product-thumb ${i===0?'active':''}" style="background-image:url('${imgUrl}'); background-size:cover; background-position:center top; opacity:${i===0?1:.65}" onclick="selectThumb(this)"></div>`).join('')}
          </div>
        </div>
        <!-- Info -->
        <div class="product-info">
          <div class="product-info__breadcrumb">
            <a href="#" onclick="navigate('/')">Home</a> / 
            <a href="#" onclick="navigate('/${p.gender}')">${p.gender==='women'?"Women's":"Men's"}</a> / 
            <span>${p.name}</span>
          </div>
          ${p.badge ? `<div class="product-info__badge"><span class="product-card__badge badge-${p.badge.toLowerCase().replace(/\s+/g,'-')}" style="position:static">${p.badge}</span></div>` : ''}
          <h1 class="product-info__name">${p.name}</h1>
          <div class="product-info__fabric">${p.fabric} · ${p.occasion}</div>
          <div class="product-info__prices price-tag">
            <span class="current">${formatPrice(p.price)}</span>
            ${p.originalPrice?`<span class="original">${formatPrice(p.originalPrice)}</span><span class="discount">${disc}% off</span>`:''}
          </div>
          <div class="product-info__stock ${getStockClass(p.stock)}" style="margin:.75rem 0 1.5rem;font-size:.85rem">${getStockLabel(p.stock)}</div>


          <div class="size-label">Select Size</div>
          <div class="size-options">
            ${p.sizes.map((s,i)=>`<button class="size-btn ${i===0?'active':''}" onclick="selectSize(this,'${s}')">${s}</button>`).join('')}
          </div>

          <div class="size-label">Select Colour</div>
          <div class="color-options">
            ${p.colors.map((c,i)=>`<div class="color-dot ${i===0?'active':''}" style="background:linear-gradient(135deg,${p.gradient[0]} 0%,${p.gradient[1]} 100%)" data-name="${c}" onclick="selectColor(this,'${c}')"></div>`).join('')}
          </div>
          <div style="font-size:.8rem;color:var(--charcoal-soft);margin-bottom:1.25rem" id="color-label">Colour: ${p.colors[0]}</div>

          <div class="qty-row">
            <span class="size-label" style="margin:0">Quantity</span>
            <div class="qty-wrap">
              <button class="qty-btn" onclick="changeQty(-1)">−</button>
              <span class="qty-val" id="detail-qty">1</span>
              <button class="qty-btn" onclick="changeQty(1)">+</button>
            </div>
          </div>

          <div class="product-cta">
            <button class="btn btn-gold btn-lg" onclick="addDetailToCart(${p.id})" ${p.stock==='out-of-stock'?'disabled style="opacity:.5;cursor:not-allowed"':''}>
              ${p.stock==='out-of-stock'?'Out of Stock':'Add to Cart'}
            </button>
            <button class="btn btn-primary btn-lg" onclick="addDetailToCart(${p.id},true)" ${p.stock==='out-of-stock'?'disabled style="opacity:.5"':''}>Buy Now</button>
          </div>
          <button class="btn btn-lg whatsapp-btn" style="width:100%; margin-bottom:2.5rem; background-color:#25D366; color:#fff; border:none; display:flex; align-items:center; justify-content:center; gap:.5rem; font-weight:600; letter-spacing:.05em;" onclick="window.open('https://wa.me/9063709844', '_blank')">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
            Enquire on WhatsApp
          </button>

          <dl class="product-meta">
            <div class="meta-row"><dt>Fabric</dt><dd>${p.fabric}</dd></div>
            <div class="meta-row"><dt>Occasion</dt><dd>${p.occasion}</dd></div>
            <div class="meta-row"><dt>Care</dt><dd>Dry Clean Only</dd></div>
            <div class="meta-row"><dt>SKU</dt><dd>AB-${String(p.id).padStart(4,'0')}</dd></div>
            <div class="meta-row"><dt>Delivery</dt><dd>3-7 Business Days</dd></div>
          </dl>
          
          <p class="product-info__desc" style="margin-top:2rem">${p.description}</p>
        </div>
      </div>

      ${related.length?`
      <div style="margin-top:5rem">
        <div class="section-header"><span class="label-caps">You May Also Like</span><h2 class="display-sm">Related Products</h2><div class="divider-gold"></div></div>
        <div class="grid-4">${related.map(r=>buildProductCard(r)).join('')}</div>
      </div>`:''}
    </div>
  </div>`;
}

let detailQty=1, detailSize='', detailColor='';
function selectSize(btn,size)   { document.querySelectorAll('.size-btn').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); detailSize=size; }
function selectColor(dot,color) { document.querySelectorAll('.color-dot').forEach(d=>d.classList.remove('active')); dot.classList.add('active'); detailColor=color; const lbl=document.getElementById('color-label'); if(lbl)lbl.textContent='Colour: '+color; }
function selectThumb(t)         { document.querySelectorAll('.product-thumb').forEach(x=>{x.classList.remove('active');x.style.opacity='.65';}); t.classList.add('active'); t.style.opacity='1'; }
function changeQty(d)           { const el=document.getElementById('detail-qty'); detailQty=Math.max(1,Math.min(10,(detailQty||1)+d)); if(el)el.textContent=detailQty; }
function addDetailToCart(id,buyNow=false) {
  const p=getProductById(id);
  if (!p||p.stock==='out-of-stock') return;
  const size  = detailSize  || p.sizes[0];
  const color = detailColor || p.colors[0];
  const qty   = detailQty  || 1;
  Cart.add(p, qty, size, color);
  if (buyNow) { closeCart(); navigate('/checkout'); }
}

// ══ ADMIN PORTAL ══════════════════════════════════════════
window.uploadedBase64Image = null;

function renderAdminPortal() {
  const role = localStorage.getItem('admin_role');
  if (!role) {
    return `
    <div class="container" style="padding-top:calc(var(--nav-h) + 4rem); padding-bottom:6rem; max-width:480px">
      <div style="background:rgba(255,255,255,0.8); backdrop-filter:blur(20px); border:1px solid rgba(255,255,255,0.6); padding:3rem; border-radius:24px; box-shadow:var(--shadow-lg);">
        <div style="text-align:center; margin-bottom:2.5rem;">
          <h2 style="font-family:var(--serif); font-size:2.5rem; color:var(--charcoal); margin-bottom:.5rem;">Portal Login</h2>
          <p style="color:var(--charcoal-soft); font-size:.9rem">Sign in with your administrative credentials.</p>
        </div>
        <form onsubmit="handleAdminLogin(event)" style="display:flex;flex-direction:column;gap:1.5rem">
          <div>
            <label style="display:block;font-size:.8rem;font-weight:600;margin-bottom:.5rem;text-transform:uppercase;letter-spacing:.05em">Username</label>
            <input type="text" id="admin_user" class="checkout-input admin-input" style="width:100%;background:var(--white)" placeholder="e.g. shopowner" required>
          </div>
          <div>
            <label style="display:block;font-size:.8rem;font-weight:600;margin-bottom:.5rem;text-transform:uppercase;letter-spacing:.05em">Password</label>
            <input type="password" id="admin_pass" class="checkout-input admin-input" style="width:100%;background:var(--white)" required>
          </div>
          <button type="submit" class="btn btn-gold btn-lg" style="width:100%;justify-content:center;margin-top:.5rem">Secure Sign In</button>
        </form>
      </div>
    </div>
    `;
  } else {
    const greeting = role === 'developer' ? 'Welcome back, Developer.' : 'Welcome back, Shop Owner.';
    return `
    <div style="background:var(--ivory-dark); min-height:100vh; padding-top:calc(var(--nav-h) + 2rem); padding-bottom:4rem;">
      <div class="container">
        <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:2rem; border-bottom:1px solid rgba(0,0,0,0.1); padding-bottom:1.5rem">
          <div>
            <h1 style="font-family:var(--serif);font-size:2.5rem;margin:0">Dashboard</h1>
            <p style="color:var(--charcoal-soft);margin-top:.25rem">${greeting}</p>
          </div>
          <button class="btn btn-outline" onclick="handleAdminLogout()">Sign Out</button>
        </div>
        
        <!-- Stats Overview -->
        <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:1.5rem; margin-bottom:3rem">
          <div style="background:var(--white); padding:2rem; border-radius:16px; box-shadow:var(--shadow-sm); border-left:4px solid var(--charcoal)">
            <p style="text-transform:uppercase; font-size:.8rem; font-weight:600; color:var(--charcoal-soft); letter-spacing:.05em">Total Products</p>
            <h2 style="font-family:var(--serif); font-size:2.5rem; margin-top:.5rem">${PRODUCTS.length}</h2>
          </div>
          <div style="background:var(--white); padding:2rem; border-radius:16px; box-shadow:var(--shadow-sm); border-left:4px solid var(--sage)">
            <p style="text-transform:uppercase; font-size:.8rem; font-weight:600; color:var(--charcoal-soft); letter-spacing:.05em">In Stock</p>
            <h2 style="font-family:var(--serif); font-size:2.5rem; margin-top:.5rem">${PRODUCTS.filter(p => p.stock === 'in-stock').length}</h2>
          </div>
          <div style="background:var(--white); padding:2rem; border-radius:16px; box-shadow:var(--shadow-sm); border-left:4px solid var(--rose)">
            <p style="text-transform:uppercase; font-size:.8rem; font-weight:600; color:var(--charcoal-soft); letter-spacing:.05em">Out of Stock</p>
            <h2 style="font-family:var(--serif); font-size:2.5rem; margin-top:.5rem">${PRODUCTS.filter(p => p.stock === 'out-of-stock').length}</h2>
          </div>
        </div>

        <div style="display:grid; grid-template-columns: 1fr 360px; gap:3rem; align-items:start; margin-bottom:3rem">
          
          <!-- Form Area -->
          <div style="background:var(--white); padding:3.5rem; border-radius:24px; box-shadow:var(--shadow-sm); border:1px solid rgba(0,0,0,0.04)">
            <h3 style="font-family:var(--serif);font-size:1.75rem;margin-bottom:2rem;display:flex;align-items:center;gap:.75rem">
              <span style="display:flex;align-items:center;justify-content:center;width:32px;height:32px;background:var(--gold-light);color:var(--gold-dark);border-radius:50%;font-size:1rem">✦</span>
              Add New Product
            </h3>
            <form id="adminProductForm" onsubmit="handleAddProduct(event)" oninput="updateLivePreview()" style="display:grid;grid-template-columns:1fr 1fr;gap:1.75rem">
              <div style="grid-column:1/-1">
                <label style="font-size:.85rem;font-weight:600;display:block;margin-bottom:.5rem">Product Name</label>
                <input type="text" id="new_prod_name" class="checkout-input admin-input" style="width:100%" required>
              </div>
              <div>
                <label style="font-size:.85rem;font-weight:600;display:block;margin-bottom:.5rem">Price (₹)</label>
                <input type="number" id="new_prod_price" class="checkout-input admin-input" style="width:100%" required>
              </div>
              <div>
                <label style="font-size:.85rem;font-weight:600;display:block;margin-bottom:.5rem">Category</label>
                <select id="new_prod_cat" class="checkout-input admin-input" style="width:100%" required onchange="updateLivePreview()">
                  <option value="sarees">Sarees</option>
                  <option value="lehengas">Lehengas</option>
                  <option value="anarkalis">Anarkalis</option>
                  <option value="kurta-sets">Kurta Sets</option>
                  <option value="sherwanis">Sherwanis</option>
                  <option value="kurta-pajama">Kurta Pajama</option>
                  <option value="suits">Suits & Bandhgala</option>
                  <option value="indo-western">Indo-Western</option>
                </select>
              </div>
              
              <div style="grid-column:1/-1">
                <label style="font-size:.85rem;font-weight:600;display:block;margin-bottom:.5rem">Product Image</label>
                <div style="border:2px dashed var(--gold-light); border-radius:12px; padding:2.5rem 1rem; text-align:center; background:var(--off-white); position:relative; cursor:pointer; overflow:hidden">
                  <input type="file" id="new_prod_file" accept="image/*" onchange="handleImageUpload(event)" style="position:absolute; inset:0; opacity:0; cursor:pointer; width:100%; height:100%" required>
                  <div id="upload_prompt">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="1.5" style="margin-bottom:1rem"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                    <p style="font-weight:600; margin-bottom:.25rem">Click or drop image here</p>
                    <p style="font-size:.8rem; color:var(--charcoal-soft)">JPG, PNG or WEBP</p>
                  </div>
                  <img id="upload_preview" src="" style="display:none; max-height:160px; margin:0 auto; border-radius:6px; box-shadow:var(--shadow-sm)" />
                </div>
              </div>
              <div style="grid-column:1/-1; padding-top:1rem">
                <button type="submit" class="btn btn-primary btn-lg" style="width:100%;justify-content:center">Publish Product</button>
              </div>
            </form>
          </div>

          <!-- Live Preview Area -->
          <div>
            <h4 style="font-size:.85rem;font-weight:600;text-transform:uppercase;letter-spacing:.05em;margin-bottom:1rem;color:var(--charcoal-soft)">Live Card Preview</h4>
            <div id="live_preview_container" style="pointer-events:none">
              <!-- Built via JS -->
              <div class="product-card" style="box-shadow:var(--shadow-md)">
                <div class="product-card__image-wrap">
                  <img src="assets/images/cat-saree.png" class="product-card__image" style="background:#f5f5f5">
                  <span class="product-card__badge badge-new">New</span>
                </div>
                <div class="product-card__info">
                  <span class="product-card__category">Sarees</span>
                  <h3 class="product-card__title">Product Name</h3>
                  <p class="product-card__price"><span style="font-family: var(--sans) !important; font-weight: 600 !important;">₹0</span></p>
                </div>
              </div>
            </div>
          </div>
          
        </div>

        <!-- Inventory Management Table -->
        <div style="background:var(--white); padding:3.5rem; border-radius:24px; box-shadow:var(--shadow-sm); border:1px solid rgba(0,0,0,0.04)">
          <h3 style="font-family:var(--serif);font-size:1.75rem;margin-bottom:2rem;display:flex;align-items:center;gap:.75rem">
            <span style="display:flex;align-items:center;justify-content:center;width:32px;height:32px;background:var(--gold-light);color:var(--gold-dark);border-radius:50%;font-size:1rem">✦</span>
            Manage Inventory
          </h3>
          <div style="display:grid; grid-template-columns: 60px 2.5fr 1fr 1fr 100px; gap:1.5rem; padding-bottom:1rem; border-bottom:2px solid var(--ivory-dark); color:var(--charcoal-soft); font-weight:600; font-size:.85rem; text-transform:uppercase; letter-spacing:.05em">
            <div>Image</div>
            <div>Product Name</div>
            <div>Price</div>
            <div>Status</div>
            <div>Actions</div>
          </div>
          <div style="display:flex; flex-direction:column">
            ${PRODUCTS.map(p => {
              const defaultImg = `assets/images/cat-${p.category === 'sarees' || p.category === 'anarkalis' || p.category === 'kurta-sets' ? 'saree' : p.category === 'sherwanis' || p.category === 'indo-western' ? 'sherwani' : p.category === 'suits' || p.category === 'kurta-pajama' ? 'suit' : 'lehenga'}.png`;
              const imgUrl = p.customImg || defaultImg;
              return `
                <div style="display:grid; grid-template-columns: 60px 2.5fr 1fr 1fr 100px; gap:1.5rem; align-items:center; padding:1.25rem 0; border-bottom:1px solid rgba(0,0,0,0.05)">
                  <img src="${imgUrl}" style="width:60px; height:60px; object-fit:cover; border-radius:8px; background:var(--ivory-dark)">
                  <input type="text" id="inv_name_${p.id}" value="${p.name.replace(/"/g, '&quot;')}" class="checkout-input admin-input" style="width:100%; padding:.75rem 1rem">
                  <div style="display:flex; align-items:center; gap:.5rem">
                    <span style="font-family:var(--sans); font-weight:600; color:var(--charcoal-soft)">₹</span>
                    <input type="number" id="inv_price_${p.id}" value="${p.price}" class="checkout-input admin-input" style="width:100%; padding:.75rem 1rem">
                  </div>
                  <select id="inv_stock_${p.id}" class="checkout-input admin-input" style="width:100%; padding:.75rem 1rem">
                    <option value="in-stock" ${p.stock === 'in-stock' ? 'selected' : ''}>In Stock</option>
                    <option value="low-stock" ${p.stock === 'low-stock' ? 'selected' : ''}>Low Stock</option>
                    <option value="out-of-stock" ${p.stock === 'out-of-stock' ? 'selected' : ''}>Out of Stock</option>
                  </select>
                  <div style="display:flex; gap:.5rem">
                    <button onclick="updateInventoryItem(${p.id})" style="background:var(--sage); color:white; border:none; width:40px; height:40px; border-radius:8px; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:0.2s" onmouseover="this.style.opacity=0.8" onmouseout="this.style.opacity=1" title="Save Changes"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg></button>
                    <button onclick="deleteInventoryItem(${p.id})" style="background:var(--rose); color:white; border:none; width:40px; height:40px; border-radius:8px; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:0.2s" onmouseover="this.style.opacity=0.8" onmouseout="this.style.opacity=1" title="Delete Product"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"></path></svg></button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
      
      <!-- Cropper Modal -->
      <div id="cropper_modal" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,0.8); z-index:9999; align-items:center; justify-content:center; padding:2rem">
        <div style="background:var(--white); padding:2rem; border-radius:16px; width:100%; max-width:600px; box-shadow:var(--shadow-lg)">
          <h3 style="font-family:var(--serif); font-size:1.5rem; margin-bottom:1rem">Edit Image Fit</h3>
          <div style="width:100%; height:400px; background:var(--ivory-dark); margin-bottom:1.5rem; border-radius:8px; overflow:hidden">
            <img id="cropper_image" src="" style="display:block; max-width:100%;">
          </div>
          <div style="display:flex; justify-content:flex-end; gap:1rem">
            <button type="button" class="btn btn-outline" onclick="closeCropperModal()">Cancel</button>
            <button type="button" class="btn btn-primary" onclick="applyCrop()">Apply Crop</button>
          </div>
        </div>
      </div>
      
    </div>
    `;
  }
}

let cropperInstance = null;

window.handleImageUpload = function(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(evt) {
    const modal = document.getElementById('cropper_modal');
    const image = document.getElementById('cropper_image');
    image.src = evt.target.result;
    modal.style.display = 'flex';
    
    if (cropperInstance) { cropperInstance.destroy(); }
    cropperInstance = new Cropper(image, {
      aspectRatio: 3 / 4,
      viewMode: 0,
      background: false,
      dragMode: 'move'
    });
  };
  reader.readAsDataURL(file);
};

window.closeCropperModal = function() {
  document.getElementById('cropper_modal').style.display = 'none';
  if(cropperInstance) {
    cropperInstance.destroy();
    cropperInstance = null;
  }
  document.getElementById('new_prod_file').value = '';
};

window.applyCrop = function() {
  if (!cropperInstance) return;
  const canvas = cropperInstance.getCroppedCanvas({
    fillColor: '#FAF7F2'
  });
  window.uploadedBase64Image = canvas.toDataURL('image/jpeg', 0.9);
  
  document.getElementById('upload_prompt').style.display = 'none';
  const preview = document.getElementById('upload_preview');
  preview.src = window.uploadedBase64Image;
  preview.style.display = 'block';
  
  updateLivePreview();
  closeCropperModal();
};

window.updateLivePreview = function() {
  const name = document.getElementById('new_prod_name')?.value || 'Product Name';
  const price = document.getElementById('new_prod_price')?.value || '0';
  const catObj = document.getElementById('new_prod_cat');
  const catText = catObj ? catObj.options[catObj.selectedIndex].text : 'Sarees';
  const catVal = catObj ? catObj.value : 'sarees';
  
  const catImgMap = { 'sarees':'cat-saree.png', 'anarkalis':'cat-saree.png', 'kurta-sets':'cat-saree.png', 'lehengas':'cat-lehenga.png', 'gowns':'cat-lehenga.png', 'sherwanis':'cat-sherwani.png', 'indo-western':'cat-sherwani.png', 'suits':'cat-suit.png', 'kurta-pajama':'cat-suit.png' };
  const imgUrl = window.uploadedBase64Image || `assets/images/${catImgMap[catVal] || 'cat-saree.png'}`;

  const container = document.getElementById('live_preview_container');
  if(container) {
    container.innerHTML = `
      <div class="product-card" style="box-shadow:var(--shadow-md); background:var(--white); border-radius:12px; overflow:hidden">
        <div class="product-card__image-wrap" style="aspect-ratio:3/4; overflow:hidden">
          <img src="${imgUrl}" class="product-card__image" style="object-fit:cover; width:100%; height:100%; display:block">
          <span class="product-card__badge badge-new">New</span>
        </div>
        <div class="product-card__info" style="padding:1.25rem">
          <span class="product-card__category" style="font-size:.75rem; color:var(--charcoal-soft); text-transform:uppercase; letter-spacing:.05em">${catText}</span>
          <h3 class="product-card__title" style="font-family:var(--serif); font-size:1.15rem; margin:.25rem 0 .5rem">${name}</h3>
          <p class="product-card__price"><span style="font-family: var(--sans) !important; font-weight: 600 !important; font-size:1.1rem; color:var(--charcoal)">₹${Number(price).toLocaleString('en-IN')}</span></p>
        </div>
      </div>
    `;
  }
};

window.handleAdminLogin = function(e) {
  e.preventDefault();
  const u = document.getElementById('admin_user').value;
  const p = document.getElementById('admin_pass').value;
  if((u === 'shopowner' && p === 'shopowner123') || (u === 'developer' && p === 'developer123')) {
    localStorage.setItem('admin_role', u);
    window.location.hash = '/admin';
    if(typeof router === 'function') router();
  } else {
    alert("Invalid credentials.");
  }
};

window.handleAdminLogout = function() {
  localStorage.removeItem('admin_role');
  window.uploadedBase64Image = null;
  window.location.hash = '/admin';
  if(typeof router === 'function') router();
};

window.handleAddProduct = function(e) {
  e.preventDefault();
  if(!window.uploadedBase64Image) {
    alert("Please upload a product image first!");
    return;
  }
  const name = document.getElementById('new_prod_name').value;
  const price = parseInt(document.getElementById('new_prod_price').value);
  const cat = document.getElementById('new_prod_cat').value;
  
  const menCats = ['sherwanis','kurta-pajama','suits','indo-western'];
  const gender = menCats.includes(cat) ? 'men' : 'women';

  const newId = PRODUCTS.length > 0 ? Math.max(...PRODUCTS.map(p=>p.id)) + 1 : 1;
  
  const newProduct = {
    id: newId,
    name: name,
    category: cat,
    gender: gender,
    price: price,
    originalPrice: null,
    description: "A newly added custom product.",
    sizes: ["Free Size"],
    colors: ["Default"],
    stock: "in-stock",
    badge: "New",
    gradient: ["#2C2C2C","#C9A96E"],
    fabric: "Boutique Fabric",
    occasion: "All Occasions",
    customImg: window.uploadedBase64Image
  };

  PRODUCTS.push(newProduct);
  
  localStorage.setItem('raaha_full_catalogue', JSON.stringify(PRODUCTS));

  alert("Product Successfully Added to Catalogue!");
  e.target.reset();
  window.uploadedBase64Image = null;
  document.getElementById('upload_preview').style.display = 'none';
  document.getElementById('upload_prompt').style.display = 'block';
  updateLivePreview();
  if(typeof router === 'function') router();
};

window.updateInventoryItem = function(id) {
  const nameInput = document.getElementById('inv_name_' + id);
  const priceInput = document.getElementById('inv_price_' + id);
  const stockSelect = document.getElementById('inv_stock_' + id);
  
  if(!nameInput || !priceInput || !stockSelect) return;
  
  const prodIndex = PRODUCTS.findIndex(p => p.id === id);
  if(prodIndex > -1) {
    PRODUCTS[prodIndex].name = nameInput.value;
    PRODUCTS[prodIndex].price = parseInt(priceInput.value);
    PRODUCTS[prodIndex].stock = stockSelect.value;
    
    localStorage.setItem('raaha_full_catalogue', JSON.stringify(PRODUCTS));
    alert("Product Successfully Updated!");
    if(typeof router === 'function') router();
  }
};

window.deleteInventoryItem = function(id) {
  if(confirm("Are you sure you want to permanently delete this product?")) {
    const prodIndex = PRODUCTS.findIndex(p => p.id === id);
    if(prodIndex > -1) {
      PRODUCTS.splice(prodIndex, 1);
      localStorage.setItem('raaha_full_catalogue', JSON.stringify(PRODUCTS));
      if(typeof router === 'function') router();
    }
  }
};
