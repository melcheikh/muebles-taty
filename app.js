// ==========================================================================
// LÓGICA DE LA APLICACIÓN - MUEBLES TATY
// Catálogo Interactivo, Cotizador Dinámico e Integración con WhatsApp
// ==========================================================================

// Base de Datos de Productos
const PRODUCTOS = [
    {
        id: 1,
        title: "Sofá Oslo Moderno",
        category: "sillones",
        image: "./imagenes/WhatsApp Image 2026-06-29 at 10.38.49.webp",
        description: "El Sofá Oslo cuenta con un diseño de líneas nórdicas limpias y patas de madera maciza de lustre natural. Sus almohadones de asiento tienen placa soft de 28kg de alta densidad, garantizando que no se deforme con el tiempo y mantenga su confort inicial.",
        basePrice: 320000,
        badges: ["nuevo", "popular"],
        sizes: [
            { label: "1.60 metros", multiplier: 1.0 },
            { label: "1.80 metros", multiplier: 1.1 },
            { label: "2.00 metros", multiplier: 1.2 }
        ],
        fabrics: [
            { label: "Pana Antimanchas", extraPercent: 0 },
            { label: "Chenille Premium", extraPercent: 5 },
            { label: "Lino Rústico", extraPercent: 10 }
        ]
    },
    {
        id: 2,
        title: "Sillón Rinconero Esquinero Nord",
        category: "esquineros",
        image: "./imagenes/WhatsApp Image 2026-06-29 at 10.38.50.webp",
        description: "Ideal para maximizar el espacio de tu living. El Esquinero Nord combina un módulo de sofá de 2 cuerpos con un chaisse longue ultra cómodo. Estructura súper reforzada en madera saligna estacionada con costuras dobles reforzadas.",
        basePrice: 540000,
        badges: ["popular"],
        sizes: [
            { label: "2.00m x 1.60m", multiplier: 1.0 },
            { label: "2.20m x 1.80m", multiplier: 1.15 },
            { label: "2.50m x 2.00m", multiplier: 1.3 }
        ],
        fabrics: [
            { label: "Pana Antimanchas", extraPercent: 0 },
            { label: "Chenille Premium", extraPercent: 5 },
            { label: "Lino Rústico", extraPercent: 10 }
        ]
    },
    {
        id: 3,
        title: "Sillón Poltrona Nórdica",
        category: "sillones",
        image: "./imagenes/WhatsApp Image 2026-06-29 at 10.38.51 (2).webp",
        description: "El complemento perfecto para cualquier espacio. Esta poltrona individual nórdica destaca por su ergonomía y comodidad. Cuenta con patas de madera maciza inclinadas y un tapizado suave ideal para lectura o descanso.",
        basePrice: 180000,
        badges: ["nuevo"],
        sizes: [
            { label: "Individual (Estándar)", multiplier: 1.0 }
        ],
        fabrics: [
            { label: "Pana Antimanchas", extraPercent: 0 },
            { label: "Chenille Premium", extraPercent: 5 },
            { label: "Lino Rústico", extraPercent: 10 }
        ]
    },
    {
        id: 4,
        title: "Sofá Chesterfield Clásico",
        category: "sillones",
        image: "./imagenes/WhatsApp Image 2026-06-29 at 10.38.51.webp",
        description: "Un ícono del diseño clásico de interiores. El sillón Chesterfield destaca por su capitoné artesanal profundo en el respaldo y sus apoyabrazos curvos a la misma altura. Aporta elegancia, personalidad y durabilidad extrema a cualquier salón.",
        basePrice: 480000,
        badges: ["popular"],
        sizes: [
            { label: "1.80 metros", multiplier: 1.0 },
            { label: "2.00 metros", multiplier: 1.15 },
            { label: "2.20 metros", multiplier: 1.25 }
        ],
        fabrics: [
            { label: "Talampaya Eco-Cuero", extraPercent: 0 },
            { label: "Pana Antimanchas", extraPercent: 10 }
        ]
    },
    {
        id: 5,
        title: "Respaldo París Capitoné",
        category: "camas",
        image: "./imagenes/WhatsApp Image 2026-06-29 at 10.38.52 (4).webp",
        description: "Transformá por completo tu dormitorio con el Respaldo París. Su acolchado con técnica capitoné le da un toque sofisticado y premium. Se apoya directamente en el piso y se prensa con el colchón (no requiere perforar la pared).",
        basePrice: 120000,
        badges: ["nuevo"],
        sizes: [
            { label: "1 Plaza (0.90m)", multiplier: 0.8 },
            { label: "2 Plazas (1.40m)", multiplier: 1.0 },
            { label: "Queen (1.60m)", multiplier: 1.15 },
            { label: "King (2.00m)", multiplier: 1.35 }
        ],
        fabrics: [
            { label: "Pana Antimanchas", extraPercent: 0 },
            { label: "Chenille Premium", extraPercent: 5 },
            { label: "Talampaya Eco-Cuero", extraPercent: 5 }
        ]
    },
    {
        id: 6,
        title: "Combo Sommier + Colchón Taty",
        category: "colchones",
        image: "./imagenes/WhatsApp Image 2026-06-29 at 10.44.02 (3).webp",
        description: "El descanso reparador que te merecés. El colchón Taty cuenta con un núcleo de espuma de alta densidad (30kg/m3) y pillow top soft. El sommier incluye patas de madera maciza torneadas y estructura reforzada de pino.",
        basePrice: 390000,
        badges: ["popular"],
        sizes: [
            { label: "1 Plaza (0.80 x 1.90m)", multiplier: 0.7 },
            { label: "2 Plazas (1.40 x 1.90m)", multiplier: 1.0 },
            { label: "Queen (1.60 x 2.00m)", multiplier: 1.2 },
            { label: "King (2.00 x 2.00m)", multiplier: 1.5 }
        ],
        fabrics: [
            { label: "Jackard Importado", extraPercent: 0 }
        ]
    },
    {
        id: 7,
        title: "Sofá Cama Premium",
        category: "sillones",
        image: "./imagenes/WhatsApp Image 2026-06-29 at 10.38.52 (1).webp",
        description: "Funcionalidad y diseño sin comprometer la comodidad. De día es un sofá de 3 cuerpos moderno e impecable; de noche, se convierte en una cómoda cama de dos plazas con un sistema de apertura rápido y suave.",
        basePrice: 420000,
        badges: [],
        sizes: [
            { label: "Estándar (Cama 2p)", multiplier: 1.0 }
        ],
        fabrics: [
            { label: "Pana Antimanchas", extraPercent: 0 },
            { label: "Chenille Premium", extraPercent: 5 }
        ]
    },
    {
        id: 8,
        title: "Respaldo Minimalista Liso",
        category: "camas",
        image: "./imagenes/WhatsApp Image 2026-06-29 at 10.38.53 (1).webp",
        description: "Para quienes prefieren la simplicidad del estilo nórdico y moderno. Un diseño liso con costuras dobles perimetrales limpias y acolchado cómodo. Ideal para apoyar la espalda al leer en la cama de forma confortable.",
        basePrice: 950000,
        badges: [],
        sizes: [
            { label: "1 Plaza (0.90m)", multiplier: 0.8 },
            { label: "2 Plazas (1.40m)", multiplier: 1.0 },
            { label: "Queen (1.60m)", multiplier: 1.15 },
            { label: "King (2.00m)", multiplier: 1.3 }
        ],
        fabrics: [
            { label: "Lino Rústico", extraPercent: 0 },
            { label: "Pana Antimanchas", extraPercent: 5 },
            { label: "Talampaya Eco-Cuero", extraPercent: 5 }
        ]
    }
];

// Opciones de Colores globales
const COLORES = [
    { name: "Gris Topo", hex: "#5C5C5C" },
    { name: "Beige Cálido", hex: "#D9CDBC" },
    { name: "Azul Petróleo", hex: "#2E4A5C" },
    { name: "Verde Oliva", hex: "#6E7D6A" },
    { name: "Rosa Viejo", hex: "#C99A97" },
    { name: "Mostaza", hex: "#D49B35" },
    { name: "Negro", hex: "#1C1C1C" },
    { name: "Blanco Tiza", hex: "#F2EFEB" }
];

// Estado de la Selección en el Modal
let selectedProduct = null;
let selectedSizeIndex = 0;
let selectedFabricIndex = 0;
let selectedColorName = "";

// Elementos del DOM
const header = document.getElementById("main-header");
const navMenu = document.getElementById("nav-menu");
const menuToggle = document.getElementById("menu-toggle");
const productsGrid = document.getElementById("products-grid");
const categoryFilters = document.getElementById("category-filters");

// Elementos del Modal
const modal = document.getElementById("product-modal");
const modalOverlay = document.getElementById("modal-overlay");
const modalClose = document.getElementById("modal-close");
const modalProductImg = document.getElementById("modal-product-img");
const modalProductCategory = document.getElementById("modal-product-category");
const modalProductTitle = document.getElementById("modal-product-title");
const modalProductDescription = document.getElementById("modal-product-description");
const modalProductPrice = document.getElementById("modal-product-price");
const modalBadgesContainer = document.getElementById("modal-badges-container");
const sizeOptionsContainer = document.getElementById("size-options-container");
const fabricOptionsContainer = document.getElementById("fabric-options-container");
const colorsOptionsContainer = document.getElementById("colors-options-container");
const selectedColorNameLabel = document.getElementById("selected-color-name");
const whatsappCheckoutBtn = document.getElementById("whatsapp-checkout-btn");

// ==========================================================================
// 1. INICIALIZACIÓN Y NAVEGACIÓN
// ==========================================================================

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// Menú Móvil
menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
    const icon = menuToggle.querySelector("i");
    if (navMenu.classList.contains("open")) {
        icon.className = "fas fa-times";
    } else {
        icon.className = "fas fa-bars";
    }
});

// Cerrar menú móvil al hacer click en un link
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", (e) => {
        // Remover clase activa de todos y agregar al actual
        document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
        link.classList.add("active");
        
        navMenu.classList.remove("open");
        menuToggle.querySelector("i").className = "fas fa-bars";
    });
});

// ==========================================================================
// 2. RENDERIZAR CATÁLOGO
// ==========================================================================

function renderCatalog(category = "todos") {
    productsGrid.innerHTML = "";
    
    const filteredProducts = category === "todos" 
        ? PRODUCTOS 
        : PRODUCTOS.filter(p => p.category === category);
        
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div class="loading-spinner">
                <i class="fas fa-exclamation-circle"></i> No hay productos en esta categoría por el momento.
            </div>
        `;
        return;
    }
    
    filteredProducts.forEach(prod => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.setAttribute("id", `prod-card-${prod.id}`);
        
        // Crear badges
        let badgesHtml = "";
        if (prod.badges.includes("nuevo")) {
            badgesHtml += `<span class="card-badge badge-new">Nuevo</span>`;
        }
        if (prod.badges.includes("popular")) {
            badgesHtml += `<span class="card-badge badge-popular">Popular</span>`;
        }
        
        // Formatear precio base
        const formattedPrice = prod.basePrice.toLocaleString("es-AR", {
            minimumFractionDigits: 0
        });
        
        card.innerHTML = `
            <div class="product-card-img-wrapper">
                <img src="${prod.image}" alt="${prod.title}" class="product-card-img" loading="lazy">
                <div class="product-card-badges">
                    ${badgesHtml}
                </div>
            </div>
            <div class="product-card-info">
                <span class="product-card-category">${prod.category}</span>
                <h3 class="product-card-title">${prod.title}</h3>
                <p class="product-card-excerpt">${prod.description}</p>
                <div class="product-card-footer">
                    <div class="product-card-price-block">
                        <span class="product-card-price-label">Desde</span>
                        <span class="product-card-price">$${formattedPrice}</span>
                    </div>
                    <button class="product-card-action-btn" aria-label="Ver detalles y personalizar">
                        <i class="fas fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        `;
        
        // Evento para abrir modal
        card.addEventListener("click", () => openModal(prod));
        
        productsGrid.appendChild(card);
    });
}

// Filtros de Categorías
categoryFilters.addEventListener("click", (e) => {
    if (e.target.classList.contains("filter-btn")) {
        document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
        e.target.classList.add("active");
        
        const cat = e.target.getAttribute("data-category");
        renderCatalog(cat);
    }
});

// Cargar catálogo inicial
document.addEventListener("DOMContentLoaded", () => {
    renderCatalog("todos");
});

// ==========================================================================
// 3. LOGICA DEL MODAL DE PERSONALIZACIÓN
// ==========================================================================

function openModal(product) {
    selectedProduct = product;
    selectedSizeIndex = 0;
    selectedFabricIndex = 0;
    selectedColorName = COLORES[0].name; // Default: primer color
    
    // Rellenar información básica
    modalProductImg.src = product.image;
    modalProductImg.alt = product.title;
    modalProductCategory.textContent = product.category;
    modalProductTitle.textContent = product.title;
    modalProductDescription.textContent = product.description;
    
    // Cargar badges del modal
    modalBadgesContainer.innerHTML = "";
    if (product.badges.includes("nuevo")) {
        modalBadgesContainer.innerHTML += `<span class="card-badge badge-new">Nuevo</span>`;
    }
    if (product.badges.includes("popular")) {
        modalBadgesContainer.innerHTML += `<span class="card-badge badge-popular">Popular</span>`;
    }
    
    // Renderizar opciones de Medidas
    renderSizeOptions();
    
    // Renderizar opciones de Telas
    renderFabricOptions();
    
    // Renderizar opciones de Colores
    renderColorOptions();
    
    // Calcular y actualizar precio
    updatePrice();
    
    // Abrir Modal
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; // Desactivar scroll fondo
}

function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; // Reactivar scroll fondo
    selectedProduct = null;
}

modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", closeModal);

// Renderizar Botones de Tamaño
function renderSizeOptions() {
    sizeOptionsContainer.innerHTML = "";
    
    // Si tiene un solo tamaño o está vacío
    if (!selectedProduct.sizes || selectedProduct.sizes.length <= 1) {
        document.getElementById("option-size-group").style.display = "none";
        return;
    }
    document.getElementById("option-size-group").style.display = "block";
    
    selectedProduct.sizes.forEach((size, idx) => {
        const btn = document.createElement("button");
        btn.className = `opt-btn ${idx === selectedSizeIndex ? 'selected' : ''}`;
        btn.textContent = size.label;
        btn.addEventListener("click", () => {
            selectedSizeIndex = idx;
            document.querySelectorAll("#size-options-container .opt-btn").forEach((b, i) => {
                b.classList.toggle("selected", i === idx);
            });
            updatePrice();
        });
        sizeOptionsContainer.appendChild(btn);
    });
}

// Renderizar Botones de Tela
function renderFabricOptions() {
    fabricOptionsContainer.innerHTML = "";
    
    if (!selectedProduct.fabrics || selectedProduct.fabrics.length === 0) {
        document.getElementById("option-fabric-group").style.display = "none";
        return;
    }
    document.getElementById("option-fabric-group").style.display = "block";
    
    selectedProduct.fabrics.forEach((fab, idx) => {
        const btn = document.createElement("button");
        btn.className = `opt-btn ${idx === selectedFabricIndex ? 'selected' : ''}`;
        btn.textContent = fab.label;
        btn.addEventListener("click", () => {
            selectedFabricIndex = idx;
            document.querySelectorAll("#fabric-options-container .opt-btn").forEach((b, i) => {
                b.classList.toggle("selected", i === idx);
            });
            updatePrice();
        });
        fabricOptionsContainer.appendChild(btn);
    });
}

// Renderizar Círculos de Colores
function renderColorOptions() {
    colorsOptionsContainer.innerHTML = "";
    
    // Si es colchón, no mostramos selector de colores (es Jackard importado con diseño único)
    if (selectedProduct.category === "colchones") {
        document.getElementById("option-color-group").style.display = "none";
        return;
    }
    document.getElementById("option-color-group").style.display = "block";
    selectedColorNameLabel.textContent = selectedColorName;
    
    COLORES.forEach((col) => {
        const wrapper = document.createElement("div");
        wrapper.className = `color-swatch-wrapper ${col.name === selectedColorName ? 'selected' : ''}`;
        
        wrapper.innerHTML = `
            <button class="color-swatch" style="background-color: ${col.hex};" aria-label="Elegir color ${col.name}"></button>
            <span class="color-tooltip">${col.name}</span>
        `;
        
        wrapper.querySelector(".color-swatch").addEventListener("click", () => {
            selectedColorName = col.name;
            selectedColorNameLabel.textContent = col.name;
            document.querySelectorAll("#colors-options-container .color-swatch-wrapper").forEach(wrap => {
                const tooltip = wrap.querySelector(".color-tooltip").textContent;
                wrap.classList.toggle("selected", tooltip === col.name);
            });
            updateWhatsAppLink();
        });
        
        colorsOptionsContainer.appendChild(wrapper);
    });
}

// ==========================================================================
// 4. COTIZADOR Y EXPORTACIÓN WHATSAPP
// ==========================================================================

function updatePrice() {
    if (!selectedProduct) return;
    
    let base = selectedProduct.basePrice;
    
    // 1. Multiplicador de medida
    let sizeMultiplier = 1.0;
    if (selectedProduct.sizes && selectedProduct.sizes[selectedSizeIndex]) {
        sizeMultiplier = selectedProduct.sizes[selectedSizeIndex].multiplier;
    }
    
    // 2. Porcentaje extra por tipo de tela
    let fabricExtraPercent = 0;
    if (selectedProduct.fabrics && selectedProduct.fabrics[selectedFabricIndex]) {
        fabricExtraPercent = selectedProduct.fabrics[selectedFabricIndex].extraPercent;
    }
    
    // Calcular total
    let subtotal = base * sizeMultiplier;
    let total = subtotal + (subtotal * (fabricExtraPercent / 100));
    
    // Redondear e imprimir
    const formattedPrice = total.toLocaleString("es-AR", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    
    modalProductPrice.textContent = formattedPrice;
    
    // Actualizar link de WhatsApp con el precio actual y opciones
    updateWhatsAppLink(total);
}

function updateWhatsAppLink(currentPrice = 0) {
    if (!selectedProduct) return;
    
    // Formatear precio
    const formattedPrice = currentPrice.toLocaleString("es-AR", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    
    // Detalles del pedido
    const productName = selectedProduct.title;
    const size = selectedProduct.sizes && selectedProduct.sizes[selectedSizeIndex] 
        ? selectedProduct.sizes[selectedSizeIndex].label 
        : "Estándar";
        
    const fabric = selectedProduct.fabrics && selectedProduct.fabrics[selectedFabricIndex] 
        ? selectedProduct.fabrics[selectedFabricIndex].label 
        : "Sin especificar";
        
    const color = selectedProduct.category !== "colchones" ? selectedColorName : "Estándar";
    
    // Número del negocio: +54 9 11 5562-5463 (código internacional + número)
    const phone = "5491155625463";
    
    // Armar mensaje urlencode
    const intro = `Hola Muebles Taty! 👋 Visto en la web: me gustaría cotizar/pedir un sillón con estas características:`;
    const details = `\n\n📌 *Producto:* ${productName}\n📏 *Medida:* ${size}\n🧵 *Tela:* ${fabric}\n🎨 *Color:* ${color}\n💵 *Precio estimado:* $${formattedPrice}`;
    const outro = `\n\n¿Tienen disponibilidad para envío a la zona y cuáles son los tiempos de entrega? ¡Gracias!`;
    
    const message = encodeURIComponent(intro + details + outro);
    const waUrl = `https://wa.me/${phone}?text=${message}`;
    
    whatsappCheckoutBtn.href = waUrl;
}
