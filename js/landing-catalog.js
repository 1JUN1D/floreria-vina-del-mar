const products = [
    {
        id: 1,
        name: "Rosas Rojas y Tulipanes",
        price: 40000,
        image: "assets/foto1.webp",
        description: "Encantador ramo que combina rosas rojas y tulipanes rosados entre gypsophila, en envoltura color crema con lazo. Un detalle romántico y delicado para sorprender.",
        categories: ["rosas-rojas", "tulipanes", "precio-bajo"]
    },
    {
        id: 2,
        name: "Gerberas Amarillas y Rosas",
        price: 22500,
        image: "assets/foto2.webp",
        description: "Alegre ramo de gerberas amarillas y rosas rojas rodeadas de gypsophila, en envoltura negra con filo dorado. Color y frescura para iluminar el día.",
        categories: ["mix", "precio-bajo"]
    },
    {
        id: 3,
        name: "Tulipanes Rosados",
        price: 30000,
        image: "assets/foto3.webp",
        description: "Ramo de tulipanes rosados con follaje fresco, en suave envoltura rosada. Elegancia y ternura en una de las flores más queridas de la temporada.",
        categories: ["tulipanes", "precio-bajo"]
    },
    {
        id: 4,
        name: "Rosas Rojas y Ferrero Rocher",
        price: 60000,
        image: "assets/foto4.webp",
        description: "Media docena de rosas rojas con gypsophila en envoltura negra y dorada, acompañadas de una caja de chocolates Ferrero Rocher. El clásico romántico infalible.",
        categories: ["rosas-rojas", "chocolates", "precio-medio"]
    },
    {
        id: 5,
        name: "Ramo Mix de Lirios y Gerberas",
        price: 25000,
        image: "assets/foto5.webp",
        description: "Colorida mezcla de lirios, claveles, gerberas y astromelias en tonos rosa y fucsia, con envoltura suave. Una explosión de frescura para cualquier ocasión.",
        categories: ["mix", "precio-bajo"]
    },
    {
        id: 6,
        name: "Rosas Azules",
        price: 49375,
        image: "assets/foto6.webp",
        description: "Espectacular ramo de rosas azules con una rosa blanca al centro y gypsophila, en envoltura negra con filo dorado. Un regalo original y sofisticado que no pasa desapercibido.",
        categories: ["mix", "precio-medio"]
    },
    {
        id: 7,
        name: "Rosas Rosadas y Pompones",
        price: 60000,
        image: "assets/foto7.webp",
        description: "Tierno ramo redondo de rosas rosadas y pompones blancos, con envoltura rosa y detalle de perlas. Delicadeza y romanticismo en cada detalle.",
        categories: ["rosas-rosadas", "precio-medio"]
    },
    {
        id: 8,
        name: "Ramo Mix Primaveral",
        price: 60000,
        image: "assets/foto8.webp",
        description: "Vibrante ramo con rosas, girasoles, gerberas y flores de temporada en múltiples colores, con envoltura blanca y dorada. Alegría pura en una composición generosa.",
        categories: ["mix", "girasoles", "precio-medio"]
    },
    {
        id: 9,
        name: "Rosas y Claveles en Tonos Rosa",
        price: 58750,
        image: "assets/foto9.webp",
        description: "Suave ramo de rosas y claveles en tonos rosa y crema, con envoltura rosada y tarjeta. Una combinación romántica y elegante para expresar cariño.",
        categories: ["rosas-rosadas", "mix", "precio-medio"]
    },
    {
        id: 10,
        name: "Girasoles y Margaritas",
        price: 20000,
        image: "assets/foto10.webp",
        description: "Fresco ramo de girasoles con margaritas blancas, eucalipto y gypsophila. Luz y energía campestre para alegrar cualquier espacio.",
        categories: ["girasoles", "precio-bajo"]
    },
    {
        id: 11,
        name: "Rosas Rojas con Inicial Personalizada",
        price: 81250,
        image: "assets/foto11.webp",
        description: "Ramo de rosas rojas con una inicial elaborada en gypsophila blanca, en envoltura negra y dorada. Un detalle personalizado y muy especial para sorprender.",
        categories: ["rosas-rojas", "precio-medio"]
    },
    {
        id: 12,
        name: "Girasoles, Rosas y Gerberas",
        price: 47500,
        image: "assets/foto12.webp",
        description: "Radiante ramo de girasoles, rosas rosadas y gerberas con botones amarillos y solidago, en envoltura blanca. Una mezcla llena de color y buena energía.",
        categories: ["girasoles", "rosas-rosadas", "mix", "precio-medio"]
    },
    {
        id: 13,
        name: "Rosas Rojas y Gypsophila",
        price: 33750,
        image: "assets/foto13.webp",
        description: "Elegante ramo de rosas rojas rodeadas de una nube de gypsophila, en envoltura negra. Romanticismo clásico con una presentación impecable.",
        categories: ["rosas-rojas", "precio-bajo"]
    },
    {
        id: 14,
        name: "Ramo de Tulipanes Rosados",
        price: 62500,
        image: "assets/foto14.webp",
        description: "Generoso ramo de tulipanes rosados en envoltura color crema y rosa. La delicadeza y distinción de los tulipanes para un regalo memorable.",
        categories: ["tulipanes", "precio-medio"]
    },
    {
        id: 15,
        name: "Arreglo de Rosas y Fresas con Chocolate",
        price: 58750,
        image: "assets/foto15.webp",
        description: "Exquisito arreglo que combina rosas blancas y rojas con fresas y frutos bañados en chocolate y detalles dorados. Un regalo delicioso y sofisticado para consentir.",
        categories: ["chocolates", "cajas", "precio-medio"]
    },
    {
        id: 16,
        name: "Ramo de Girasoles",
        price: 47500,
        image: "assets/foto16.webp",
        description: "Ramo de girasoles frescos con follaje, en envoltura blanca y dorada. Un clásico luminoso que transmite alegría y buenos deseos.",
        categories: ["girasoles", "precio-medio"]
    },
    {
        id: 17,
        name: "Rosas y Claveles Pastel",
        price: 65000,
        image: "assets/foto17.webp",
        description: "Romántico ramo de rosas y claveles en delicados tonos pastel, con envoltura rosada y tarjeta. Suavidad y elegancia para una ocasión especial.",
        categories: ["rosas-rosadas", "mix", "precio-medio"]
    },
    {
        id: 18,
        name: "Corona de Rosas y Fresas con Chocolate",
        price: 93750,
        image: "assets/foto18.webp",
        description: "Imponente arreglo de rosas rojas que enmarcan una cúpula de fresas cubiertas de chocolate. La combinación perfecta entre flores y dulzura para sorprender en grande.",
        categories: ["rosas-rojas", "chocolates", "precio-alto"]
    },
    {
        id: 19,
        name: "Girasoles y Rosas Rojas",
        price: 27500,
        image: "assets/foto19.webp",
        description: "Ramo que une girasoles y rosas rojas con gypsophila, en envoltura negra y dorada. El equilibrio ideal entre fuerza, alegría y romanticismo.",
        categories: ["girasoles", "rosas-rojas", "precio-bajo"]
    },
    {
        id: 20,
        name: "Docena de Rosas Rosadas",
        price: 60000,
        image: "assets/foto20.webp",
        description: "Hermoso ramo de rosas rosadas con gypsophila, en envoltura kraft y rosa con lazo. Ternura y elegancia en un detalle siempre acertado.",
        categories: ["rosas-rosadas", "precio-medio"]
    },
    {
        id: 21,
        name: "Rosas Durazno y Eucalipto",
        price: 52500,
        image: "assets/foto21.webp",
        description: "Delicado ramo de rosas en tono durazno con eucalipto y gypsophila, en envoltura cálida. Una propuesta natural y elegante para enamorar.",
        categories: ["rosas-rosadas", "mix", "precio-medio"]
    },
    {
        id: 22,
        name: "Ramo San Valentín con Rosas y Fresas",
        price: 47500,
        image: "assets/foto22.webp",
        description: "Ramo de rosas rojas y astromelias blancas con cinta de 'Feliz San Valentín', acompañado de fresas con chocolate. El regalo perfecto para el día del amor.",
        categories: ["rosas-rojas", "chocolates", "precio-medio"]
    },
    {
        id: 23,
        name: "Rosas Rojas y Caja de Regalo",
        price: 40000,
        image: "assets/foto23.webp",
        description: "Estilizado ramo de rosas rojas dispuestas en cascada con gypsophila, en envoltura negra, acompañado de una caja de regalo. Elegancia y romanticismo en un solo detalle.",
        categories: ["rosas-rojas", "precio-bajo"]
    },
    {
        id: 24,
        name: "Rosas Rojas con Rosa de Cristal",
        price: 43750,
        image: "assets/foto24.webp",
        description: "Ramo de rosas rojas con gypsophila acompañado de una rosa de cristal en caja de regalo. Un obsequio romántico que combina lo natural con un recuerdo para siempre.",
        categories: ["rosas-rojas", "cajas", "precio-bajo"]
    },
    {
        id: 25,
        name: "Caja Corazón de Rosas y Peluche",
        price: 150000,
        image: "assets/foto25.webp",
        description: "Espectacular caja en forma de corazón colmada de rosas rojas, acompañada de un tierno peluche. Una declaración de amor a lo grande.",
        categories: ["cajas", "rosas-rojas", "precio-alto"]
    },
    {
        id: 26,
        name: "Corazón de Rosas con Globo, Peluche y Chocolates",
        price: 200000,
        image: "assets/foto26.webp",
        description: "Impresionante corazón de rosas rojas con globo 'love', peluche y una caja de chocolates. El regalo más completo para sorprender con todo el amor.",
        categories: ["cajas", "rosas-rojas", "chocolates", "precio-alto"]
    },
    {
        id: 27,
        name: "Caja Corazón con Rosas, Vino y Ferrero",
        price: 68750,
        image: "assets/foto27.webp",
        description: "Elegante caja corazón con rosas rojas, una botella de vino y chocolates Ferrero Rocher, decorada con mariposas. Un regalo sofisticado para celebrar por lo alto.",
        categories: ["cajas", "rosas-rojas", "chocolates", "precio-medio"]
    },
    {
        id: 28,
        name: "Caja de Rosas Rojas",
        price: 71250,
        image: "assets/foto28.webp",
        description: "Refinada caja cilíndrica con rosas rojas, gypsophila y detalles dorados. Una presentación moderna y elegante para un regalo inolvidable.",
        categories: ["cajas", "rosas-rojas", "precio-medio"]
    },
    {
        id: 29,
        name: "Ramo Mix de Lirios y Gerberas",
        price: 25000,
        image: "assets/foto29.webp",
        description: "Vistoso ramo con lirios, gerberas y claveles en tonos naranja, fucsia y blanco, con envoltura clara. Frescura y color para alegrar cualquier momento.",
        categories: ["mix", "precio-bajo"]
    },
    {
        id: 30,
        name: "Arreglo Fúnebre en Pedestal",
        price: 93750,
        image: "assets/foto30.webp",
        description: "Sobrio arreglo fúnebre en pedestal con flores blancas y cinta conmemorativa. Una forma respetuosa y elegante de expresar condolencias y acompañar en el adiós.",
        categories: ["mix", "precio-alto"]
    },
    {
        id: 31,
        name: "Caja de Pompones Rosados",
        price: 60000,
        image: "assets/foto31.webp",
        description: "Encantadora caja con pompones rosados y blancos y detalle de perlas. Un arreglo tierno y luminoso para regalar sin necesidad de un motivo especial.",
        categories: ["cajas", "precio-medio"]
    },
    {
        id: 32,
        name: "Ramo de 50 Rosas Rojas",
        price: 137500,
        image: "assets/foto32.webp",
        description: "Imponente ramo con medio centenar de rosas rojas en envoltura kraft con lazo. La máxima expresión del amor para una ocasión que merece lo mejor.",
        categories: ["rosas-rojas", "precio-alto"]
    },
    {
        id: 33,
        name: "Ramo de Rosas Variadas",
        price: 65000,
        image: "assets/foto33.webp",
        description: "Romántico ramo de rosas en tonos rosa, rojo y crema con claveles, en envoltura rosada. Perfecto para decir 'te quiero' a quien más amas.",
        categories: ["rosas-rosadas", "rosas-rojas", "mix", "precio-medio"]
    },
    {
        id: 34,
        name: "Rosas Rojas con Gypsophila",
        price: 45000,
        image: "assets/foto34.webp",
        description: "Clásico ramo de rosas rojas con gypsophila, en envoltura negra con lazo dorado. Elegancia y pasión para un detalle siempre acertado.",
        categories: ["rosas-rojas", "precio-medio"]
    },
    {
        id: 35,
        name: "Rosas Rojas y Girasol",
        price: 37500,
        image: "assets/foto35.webp",
        description: "Ramo de rosas rojas coronado por un girasol y gypsophila, en envoltura rosada. La mezcla ideal entre pasión y alegría.",
        categories: ["rosas-rojas", "girasoles", "precio-bajo"]
    },
    {
        id: 36,
        name: "Caja de Rosas y Ferrero",
        price: 97500,
        image: "assets/foto36.webp",
        description: "Lujosa caja con rosas rojas y chocolates Ferrero Rocher, rematada con una mariposa dorada. Un regalo abundante y elegante para sorprender.",
        categories: ["cajas", "rosas-rojas", "chocolates", "precio-alto"]
    },
    {
        id: 37,
        name: "Ramo de Graduación con Fresas y Peluche",
        price: 30000,
        image: "assets/foto37.webp",
        description: "Ramo de astromelias con fresas cubiertas de chocolate y un peluche graduado, en envoltura rosada. El regalo ideal para celebrar ese gran logro.",
        categories: ["mix", "chocolates", "precio-bajo"]
    },
    {
        id: 38,
        name: "Girasoles y Margaritas Silvestres",
        price: 30000,
        image: "assets/foto38.webp",
        description: "Ramo campestre de girasoles, margaritas blancas y eucalipto, en envoltura estilo periódico. Frescura natural para transmitir buena energía.",
        categories: ["girasoles", "precio-bajo"]
    },
    {
        id: 39,
        name: "Rosas Azules y Fresas con Chocolate",
        price: 32500,
        image: "assets/foto39.webp",
        description: "Original ramo de rosas azules con fresas bañadas en chocolate y gypsophila, en envoltura lila. Un detalle distinto, dulce y muy llamativo.",
        categories: ["mix", "chocolates", "precio-bajo"]
    },
    {
        id: 40,
        name: "Caja Corazón de Ferrero y Rosas",
        price: 42500,
        image: "assets/foto40.webp",
        description: "Caja en forma de corazón que combina chocolates Ferrero Rocher con rosas rojas y blancas. Dulzura y romance en un regalo irresistible.",
        categories: ["cajas", "rosas-rojas", "chocolates", "precio-bajo"]
    },
    {
        id: 41,
        name: "Ramo Mix Rojo con Lirios y Gerberas",
        price: 56250,
        image: "assets/foto41.webp",
        description: "Exuberante ramo en tonos rojos con lirios, gerberas, gladiolos y rosas, en envoltura neutra con lazo. Una composición intensa y llena de vida.",
        categories: ["mix", "rosas-rojas", "precio-medio"]
    },
    {
        id: 42,
        name: "Rosas Rojas y Bombones",
        price: 57500,
        image: "assets/foto42.webp",
        description: "Ramo de rosas rojas acompañado de una caja de bombones. El dúo perfecto entre romanticismo y dulzura para conquistar.",
        categories: ["rosas-rojas", "chocolates", "precio-medio"]
    },
    {
        id: 43,
        name: "Ramo de Tulipanes y Rosas",
        price: 32500,
        image: "assets/foto43.webp",
        description: "Ramo primaveral con tulipanes amarillos y rosados, una rosa roja y gypsophila, en envoltura rosada. Color y frescura en una mezcla encantadora.",
        categories: ["tulipanes", "mix", "precio-bajo"]
    },
    {
        id: 44,
        name: "Rosas Rosadas y Rojas",
        price: 25000,
        image: "assets/foto44.webp",
        description: "Sencillo y elegante ramo de rosas rosadas y rojas en envoltura color crema con lazo natural. Un clásico romántico para cualquier ocasión.",
        categories: ["rosas-rosadas", "rosas-rojas", "precio-bajo"]
    },
    {
        id: 45,
        name: "Ramo Mix de Gerberas y Lirios",
        price: 25000,
        image: "assets/foto45.webp",
        description: "Alegre ramo con gerberas, lirios y claveles en tonos fucsia, blanco y naranja, con envoltura suave. Frescura y color para regalar una sonrisa.",
        categories: ["mix", "precio-bajo"]
    },
    {
        id: 46,
        name: "Rosas Rojas y Rosadas",
        price: 73750,
        image: "assets/foto46.webp",
        description: "Romántico ramo que reúne rosas rojas y rosadas en envoltura color crema. La combinación perfecta entre pasión y ternura para una sorpresa inolvidable.",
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
