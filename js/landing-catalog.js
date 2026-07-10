const products = [
    {
        id: 1,
        name: "Margaritas y Lirios",
        price: 40000,
        image: "assets/foto1.webp",
        description: "Ramo fresco de lirios amarillos y margaritas blancas con follaje verde en envoltura delicada. Un detalle luminoso y alegre, perfecto para iluminar el día de alguien especial.",
        categories: ["mix", "precio-bajo"]
    },
    {
        id: 19,
        name: "Girasoles y Rosas",
        price: 27500,
        image: "assets/foto19.webp",
        description: "Alegre combinación de girasoles y rosas con envoltura llamativa. El equilibrio perfecto entre fuerza y ternura.",
        categories: ["girasoles", "precio-bajo"]
    },
    {
        id: 14,
        name: "Girasoles, Lirios y Chocolates",
        price: 62500,
        image: "assets/foto14.webp",
        description: "Bouquet de girasoles y lirios amarillos acompañado de deliciosos chocolates. Un regalo completo que combina dulzura y esplendor.",
        categories: ["girasoles", "chocolates", "precio-medio"]
    },
    {
        id: 5,
        name: "Margaritas y Lirios Rosa",
        price: 25000,
        image: "assets/foto5.webp",
        description: "Tierno ramo de lirios rosados y margaritas blancas con envoltura suave. Delicado y romántico, ideal para cualquier ocasión especial.",
        categories: ["mix", "precio-bajo"]
    },
    {
        id: 28,
        name: "Ramo Mix",
        price: 71250,
        image: "assets/foto28.webp",
        description: "Colorida mezcla de flores frescas de temporada con follaje variado. Una composición versátil que encanta a primera vista.",
        categories: ["mix", "precio-medio"]
    },
    {
        id: 41,
        name: "18 Rosas y 3 Girasoles",
        price: 56250,
        image: "assets/foto41.webp",
        description: "Dieciocho rosas rojas con tres girasoles en envoltura elegante. Una combinación vibrante que enamora al instante.",
        categories: ["rosas-rojas", "girasoles", "precio-medio"]
    },
    {
        id: 6,
        name: "4 Girasoles",
        price: 49375,
        image: "assets/foto6.webp",
        description: "Bouquet de cuatro girasoles frescos con follaje y envoltura rosa. Un detalle sencillo que transmite luz y buenos deseos.",
        categories: ["girasoles", "precio-medio"]
    },
    {
        id: 35,
        name: "12 Rosas y 2 Girasoles",
        price: 37500,
        image: "assets/foto35.webp",
        description: "Doce rosas rojas con dos girasoles centrales y follaje fresco. Pasión y alegría en perfecta armonía.",
        categories: ["rosas-rojas", "girasoles", "precio-bajo"]
    },
    {
        id: 32,
        name: "Ramo Mix Premium",
        price: 137500,
        image: "assets/foto32.webp",
        description: "Sofisticada mezcla de rosas y flores selectas en envoltura premium. Un regalo de categoría para sorprender con estilo.",
        categories: ["mix", "rosas-rojas", "precio-alto"]
    },
    {
        id: 26,
        name: "Margaritas y Astromelias",
        price: 200000,
        image: "assets/foto26.webp",
        description: "Tierno ramo de margaritas blancas y astromelias en tonos cálidos. Sencillo, fresco y perfecto para alegrar el día.",
        categories: ["mix", "precio-alto"]
    },
    {
        id: 24,
        name: "12 Rosas y Astromelias",
        price: 43750,
        image: "assets/foto24.webp",
        description: "Docena de rosas acompañadas de astromelias y follaje en envoltura vistosa. Un detalle abundante y lleno de vida.",
        categories: ["rosas-rojas", "mix", "precio-bajo"]
    },
    {
        id: 11,
        name: "20 Rosas y Lirios",
        price: 81250,
        image: "assets/foto11.webp",
        description: "Espectacular ramo de 20 rosas con lirios en envoltura azul de lujo. Una combinación abundante que impresiona a primera vista.",
        categories: ["rosas-rosadas", "mix", "precio-medio"]
    },
    {
        id: 36,
        name: "Margaritas x2",
        price: 97500,
        image: "assets/foto36.webp",
        description: "Ramo doble de margaritas en tonos lila y blanco con envoltura suave. Frescura silvestre para un detalle espontáneo.",
        categories: ["mix", "precio-alto"]
    },
    {
        id: 38,
        name: "10 Rosas y 8 Chocolates",
        price: 30000,
        image: "assets/foto38.webp",
        description: "Diez rosas frescas acompañadas de ocho chocolates en presentación elegante. El dúo perfecto entre romance y dulzura.",
        categories: ["rosas-rojas", "chocolates", "precio-bajo"]
    },
    {
        id: 12,
        name: "9 Girasoles y 10 Rosas",
        price: 47500,
        image: "assets/foto12.webp",
        description: "Vistoso arreglo de nueve girasoles y diez rosas con follaje y envoltura clara. Color y alegría en una composición generosa.",
        categories: ["girasoles", "precio-medio"]
    },
    {
        id: 40,
        name: "Girasoles y Margaritas",
        price: 42500,
        image: "assets/foto40.webp",
        description: "Fresco ramo de girasoles con margaritas moradas y blancas. Una mezcla campestre llena de color y buena energía.",
        categories: ["girasoles", "mix", "precio-bajo"]
    },
    {
        id: 3,
        name: "8 Girasoles y Pompón",
        price: 30000,
        image: "assets/foto3.webp",
        description: "Generoso bouquet de ocho girasoles con pompones en envoltura elegante con moño. Pura energía y alegría en un solo ramo.",
        categories: ["girasoles", "precio-bajo"]
    },
    {
        id: 25,
        name: "14 Girasoles",
        price: 150000,
        image: "assets/foto25.webp",
        description: "Majestuoso bouquet de 14 girasoles en envoltura oscura de contraste. Energía pura para quien ilumina tus días.",
        categories: ["girasoles", "precio-alto"]
    },
    {
        id: 8,
        name: "1 Girasol y 10 Rosas",
        price: 60000,
        image: "assets/foto8.webp",
        description: "Diez rosas rojas coronadas por un girasol central en envoltura elegante. La mezcla perfecta entre pasión y alegría.",
        categories: ["girasoles", "rosas-rojas", "precio-medio"]
    },
    {
        id: 10,
        name: "Lirios y Claveles",
        price: 20000,
        image: "assets/foto10.webp",
        description: "Ramo clásico de lirios y claveles blancos con follaje fresco. Elegancia pura que transmite serenidad y cariño.",
        categories: ["mix", "precio-bajo"]
    },
    {
        id: 37,
        name: "24 Rosas Envoltura Especial",
        price: 30000,
        image: "assets/foto37.webp",
        description: "Veinticuatro rosas en una envoltura diferente y llamativa que realza cada flor. Para quienes buscan un regalo clásico con presentación única.",
        categories: ["rosas-rojas", "precio-bajo"]
    },
    {
        id: 22,
        name: "Ramo Azul Celeste",
        price: 47500,
        image: "assets/foto22.webp",
        description: "Fresco ramo de rosas blancas con margaritas azules y solidago. Una combinación original que evoca cielo y tranquilidad.",
        categories: ["mix", "precio-medio"]
    },
    {
        id: 13,
        name: "Lirios y Claveles Amarillos",
        price: 33750,
        image: "assets/foto13.webp",
        description: "Ramo radiante de lirios amarillos y claveles con envoltura rosa. Frescura y luz para alegrar cualquier espacio.",
        categories: ["mix", "precio-bajo"]
    },
    {
        id: 4,
        name: "24 Rosas y Mensaje Secreto",
        price: 60000,
        image: "assets/foto4.webp",
        description: "Corazón de 24 rosas rojas y blancas con un mensaje secreto oculto en su interior. Una declaración de amor inolvidable para esa persona única.",
        categories: ["rosas-rojas", "cajas", "precio-medio"]
    },
    {
        id: 2,
        name: "Rosas, Astromelias y Ferrero x3",
        price: 22500,
        image: "assets/foto2.webp",
        description: "Ramo de rosas rosadas y astromelias acompañado de tres chocolates Ferrero Rocher. La combinación ideal entre flores y dulzura para sorprender.",
        categories: ["rosas-rosadas", "chocolates", "precio-bajo"]
    },
    {
        id: 7,
        name: "18 Rosas Rojas",
        price: 60000,
        image: "assets/foto7.webp",
        description: "Arreglo de 18 rosas rojas frescas con tarjeta personalizada. Un clásico romántico que nunca pasa de moda.",
        categories: ["rosas-rojas", "precio-medio"]
    },
    {
        id: 30,
        name: "Cofre Floral de Cumpleaños",
        price: 93750,
        image: "assets/foto30.webp",
        description: "Elegante cofre lila de 'Feliz Cumpleaños' con rosas, claveles y mariposas decorativas, con espacio para el regalo que desees incluir. Una manera espectacular de entregar ese obsequio especial.",
        categories: ["cajas", "rosas-rojas", "precio-alto"]
    },
    {
        id: 43,
        name: "12 Rosas",
        price: 32500,
        image: "assets/foto43.webp",
        description: "Docena de rosas rojas en envoltura negra con detalles delicados. El gesto romántico por excelencia.",
        categories: ["rosas-rojas", "precio-bajo"]
    },
    {
        id: 42,
        name: "18 Rosas",
        price: 57500,
        image: "assets/foto42.webp",
        description: "Ramo de 18 rosas rojas con flores blancas de acompañamiento. Romántico, clásico y siempre acertado.",
        categories: ["rosas-rojas", "precio-medio"]
    },
    {
        id: 9,
        name: "Caja Mix Especial",
        price: 58750,
        image: "assets/foto9.webp",
        description: "Elegante caja de madera con rosas rojas, girasoles y espacio para el obsequio que elijas (el artículo adicional lo trae o envía el cliente). Una presentación sofisticada para sorprender en grande.",
        categories: ["cajas", "girasoles", "rosas-rojas", "precio-medio"]
    },
    {
        id: 34,
        name: "6 Girasoles",
        price: 45000,
        image: "assets/foto34.webp",
        description: "Bouquet de seis girasoles radiantes con envoltura clara y moño. Un clásico alegre que nunca falla.",
        categories: ["girasoles", "precio-medio"]
    },
    {
        id: 20,
        name: "Caja Globo Rosa",
        price: 60000,
        image: "assets/foto20.webp",
        description: "Encantadora caja redonda con flores en tonos rosa y crema, coronada con un globo decorativo. Una sorpresa tierna que eleva cualquier celebración.",
        categories: ["cajas", "rosas-rosadas", "precio-medio"]
    },
    {
        id: 16,
        name: "50 Rosas Rojas",
        price: 47500,
        image: "assets/foto16.webp",
        description: "Impresionante bouquet de 50 rosas rojas en envoltura premium. Una declaración de amor en su máxima expresión.",
        categories: ["rosas-rojas", "precio-medio"]
    },
    {
        id: 17,
        name: "Rosas, Margaritas y Astromelias",
        price: 65000,
        image: "assets/foto17.webp",
        description: "Ramo silvestre de rosas, margaritas y astromelias en tonos suaves. Una mezcla fresca y encantadora para cualquier ocasión.",
        categories: ["rosas-rosadas", "mix", "precio-medio"]
    },
    {
        id: 23,
        name: "Arreglo Girasoles y Rosas Fucsia",
        price: 40000,
        image: "assets/foto23.webp",
        description: "Arreglo en base con girasoles, rosas fucsia, lirios y flores silvestres. Una explosión de color lista para decorar cualquier rincón.",
        categories: ["girasoles", "rosas-rosadas", "precio-bajo"]
    },
    {
        id: 39,
        name: "45 Rosas y 10 Lirios",
        price: 32500,
        image: "assets/foto39.webp",
        description: "Majestuoso arreglo de 45 rosas y diez lirios en composición de gala. Abundancia y elegancia para celebrar a lo grande.",
        categories: ["rosas-rosadas", "precio-bajo"]
    },
    {
        id: 44,
        name: "10 Rosas y 4 Fotos",
        price: 25000,
        image: "assets/foto44.webp",
        description: "Diez rosas suaves acompañadas de cuatro fotografías personalizadas en varillas decorativas. Un regalo emotivo que convierte recuerdos en flores.",
        categories: ["rosas-rosadas", "cajas", "precio-bajo"]
    },
    {
        id: 15,
        name: "18 Rosas con Corona",
        price: 58750,
        image: "assets/foto15.webp",
        description: "Ramo de 18 rosas rojas coronado con un detalle de corona elegante. Para tratar a esa persona como la realeza que es.",
        categories: ["rosas-rojas", "precio-medio"]
    },
    {
        id: 33,
        name: "10 Rosas y 10 Tulipanes",
        price: 65000,
        image: "assets/foto33.webp",
        description: "Exclusiva combinación de diez rosas y diez tulipanes importados. Lujo y delicadeza unidos en un ramo inolvidable.",
        categories: ["tulipanes", "rosas-rosadas", "precio-medio"]
    },
    {
        id: 27,
        name: "12 Rosas y 3 Ferrero",
        price: 68750,
        image: "assets/foto27.webp",
        description: "Doce rosas rojas con tres chocolates Ferrero Rocher en presentación romántica. La fórmula infalible para conquistar.",
        categories: ["rosas-rojas", "chocolates", "precio-medio"]
    },
    {
        id: 29,
        name: "Mix Rosado",
        price: 25000,
        image: "assets/foto29.webp",
        description: "Delicada combinación de flores en tonos rosados con lirios y follaje. Romanticismo y frescura en una sola pieza.",
        categories: ["rosas-rosadas", "mix", "precio-bajo"]
    },
    {
        id: 18,
        name: "Ramo 20 Tulipanes",
        price: 93750,
        image: "assets/foto18.webp",
        description: "Exclusivo ramo de 20 tulipanes importados en envoltura de lujo. Distinción y elegancia para un regalo verdaderamente memorable.",
        categories: ["tulipanes", "precio-alto"]
    },
    {
        id: 21,
        name: "12 Rosas y 4 Chocolates",
        price: 52500,
        image: "assets/foto21.webp",
        description: "Docena de rosas rojas en envoltura negra elegante con cuatro chocolates. Romanticismo clásico con un toque dulce.",
        categories: ["rosas-rojas", "chocolates", "precio-medio"]
    },
    {
        id: 45,
        name: "24 Rosas Fucsia",
        price: 25000,
        image: "assets/foto45.webp",
        description: "Veinticuatro rosas fucsia en envoltura elegante con detalles dorados. Color intenso y sofisticación para una sorpresa inolvidable.",
        categories: ["rosas-rosadas", "precio-bajo"]
    },
    {
        id: 31,
        name: "30 Girasoles y 25 Rosas",
        price: 60000,
        image: "assets/foto31.webp",
        description: "Monumental arreglo de 30 girasoles y 25 rosas en presentación de lujo. Nuestra pieza más imponente para ocasiones que merecen lo mejor.",
        categories: ["girasoles", "rosas-rojas", "precio-medio"]
    },
    {
        id: 46,
        name: "Rosas Rojas y Rosadas",
        price: 73750,
        image: "assets/foto46.webp",
        description: "Romántico ramo que reúne rosas rojas y rosadas envueltas en papel kraft. La combinación perfecta entre pasión y ternura para una sorpresa inolvidable.",
        categories: ["rosas-rojas", "rosas-rosadas", "precio-medio"]
    }
];

// ===== Estado =====
let currentFilter = document.body && document.body.dataset.initialFilter ? document.body.dataset.initialFilter : 'todos';
let searchTerm = '';

function productCode(p){ return String(p.id).padStart(3,'0'); }
function productPhotoUrl(p){ return 'http://floreriavinadelmar.dondeseria.com/' + p.image.replace(/^\//,''); }
function normalizeText(t){ return t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,''); }
function formatPrice(price){ return '$' + price.toLocaleString('es-CL'); }

function renderProducts(){
    const filter = currentFilter;
    const grid = document.getElementById('products-grid');
    const emptyState = document.getElementById('empty-state');
    const resultsCount = document.getElementById('results-count');
    if(!grid) return;
    let filtered = products;
    if(filter !== 'todos'){ filtered = products.filter(p => p.categories.includes(filter)); }
    if(searchTerm.trim()){
        const q = normalizeText(searchTerm.trim());
        filtered = filtered.filter(p => normalizeText(p.name).includes(q) || productCode(p).includes(q));
    }
    if(filtered.length === 0){
        grid.style.display='none';
        if(emptyState) emptyState.classList.add('active');
        if(resultsCount) resultsCount.textContent='0';
        return;
    }
    grid.style.display='grid';
    if(emptyState) emptyState.classList.remove('active');
    if(resultsCount) resultsCount.textContent = filtered.length;
    grid.innerHTML = filtered.map(product => `
        <div class="product-card" data-categories="${product.categories.join(' ')}">
            <div class="product-image-container" onclick="openLightbox('${product.image}', '${product.name}', '${formatPrice(product.price)}')">
                <img src="/${product.image}" alt="${product.name}" class="product-image" loading="lazy">
                <div class="zoom-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                        <line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
                    </svg>
                </div>
            </div>
            <div class="product-info">
                <div class="product-ref">Ref. ${productCode(product)}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-description">${product.description}</div>
                <div class="product-footer">
                    <div>
                        <span class="price-label">Desde</span>
                        <div class="product-price">${formatPrice(product.price)}</div>
                    </div>
                    <a href="https://wa.me/56986911410?text=${encodeURIComponent('Hola, me interesa el producto: ' + product.name + ' (Ref. ' + productCode(product) + ') - ' + formatPrice(product.price) + ' | Foto: ' + productPhotoUrl(product))}" class="btn-order" target="_blank">
                        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                        Pedir Ahora
                    </a>
                </div>
            </div>
        </div>`).join('');
}

function openLightbox(image, name, price){
    document.getElementById('lightbox-image').src = '/' + image.replace(/^\//,'');
    document.getElementById('lightbox-image').alt = name;
    document.getElementById('lightbox-title').textContent = name;
    document.getElementById('lightbox-price').textContent = price;
    document.getElementById('lightbox').classList.add('active');
}
function closeLightbox(){ document.getElementById('lightbox').classList.remove('active'); }

async function loadComponent(id, path){
    try{
        const r = await fetch(path);
        if(!r.ok) throw new Error(path);
        document.getElementById(id).innerHTML = await r.text();
    }catch(e){ console.error('Error loading', path, e); }
}
function toggleMobileMenu(){
    const menu = document.getElementById('navbarMenu');
    const ham = document.querySelector('.hamburger');
    if(menu && ham){ menu.classList.toggle('active'); ham.classList.toggle('active'); }
}
function trackWhatsAppClick(src){ /* noop */ }

document.addEventListener('DOMContentLoaded', function(){
    loadComponent('navbar-container', '/components/navbar.html');
    loadComponent('service-areas-container', '/components/service-areas.html');
    loadComponent('contact-info-container', '/components/contact-info.html');
    loadComponent('footer-container', '/components/footer.html');
    loadComponent('whatsapp-button-container', '/components/whatsapp-button.html');

    // Filtros
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function(){
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.filter;
            renderProducts();
            window.scrollTo({ top: 400, behavior: 'smooth' });
        });
    });
    // sincronizar botón activo con filtro inicial
    const initBtn = document.querySelector('.filter-btn[data-filter="'+currentFilter+'"]');
    if(initBtn){ document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active')); initBtn.classList.add('active'); }

    const search = document.getElementById('product-search');
    if(search){ search.addEventListener('input', function(){ searchTerm = this.value; renderProducts(); }); }

    const lbClose = document.getElementById('lightbox-close');
    if(lbClose) lbClose.addEventListener('click', closeLightbox);
    const lb = document.getElementById('lightbox');
    if(lb) lb.addEventListener('click', function(e){ if(e.target===this) closeLightbox(); });
    document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeLightbox(); });

    const scrollTopBtn = document.getElementById('scroll-top');
    if(scrollTopBtn){
        window.addEventListener('scroll', function(){
            if(window.pageYOffset > 600) scrollTopBtn.classList.add('visible');
            else scrollTopBtn.classList.remove('visible');
        });
        scrollTopBtn.addEventListener('click', function(){ window.scrollTo({ top:0, behavior:'smooth' }); });
    }

    window.addEventListener('scroll', function(){
        const navbar = document.querySelector('.navbar');
        if(!navbar) return;
        if(window.pageYOffset > 100) navbar.classList.add('navbar-scrolled');
        else navbar.classList.remove('navbar-scrolled');
    });

    renderProducts();
});
