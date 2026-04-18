// Mock Data
const defaultProducts = [
    { 
        id: '1', 
        name: 'Neon-X Neural Processor', 
        price: 1299.99, 
        stock: 4, 
        category: 'Processors',
        description: 'The ultimate neural processor for high-speed computing and deep learning tasks. Features 64 cores and advanced quantum tunneling architecture. Engineered for maximum efficiency under heavy workloads.',
        images: [
            'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1555680202-c86f0e12f086?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ]
    },
    { 
        id: '2', 
        name: 'Quantum Display Hub', 
        price: 499.00, 
        stock: 8, 
        category: 'Displays',
        description: 'A 4K OLED holographic display hub that synchronizes with your entire setup. Offers an immersive visual experience with ultra-low latency.',
        images: [
            'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1542393545-10f5cde2c810?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1586952518485-11b180e92764?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ]
    },
    { 
        id: '3', 
        name: 'CyberArchitect GPU v4', 
        price: 899.50, 
        stock: 15, 
        category: 'Graphics',
        description: 'Next-generation graphics card with built-in ray tracing and AI upscaling. Built for cyber-chic aesthetics and extreme performance.',
        images: [
            'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1591488320449-011701bb6704?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1510519138131-5f45d4d162f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1531297172867-4f54ed09cd66?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ]
    }
];

const defaultOrders = [
    { id: 'ORD-001', user: 'j.doe@example.com', total: 1299.99, status: 'Shipped', date: '2026-04-10', items: [{id: '1', qty: 1}] },
    { id: 'ORD-002', user: 'cyber.punk@net.com', total: 848.99, status: 'Processing', date: '2026-04-17', items: [{id: '2', qty: 1}] }
];

// State Management
function getState(key, defaultValue) {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : defaultValue;
}

function setState(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function initData() {
    if (!localStorage.getItem('products')) setState('products', defaultProducts);
    if (!localStorage.getItem('orders')) setState('orders', defaultOrders);
    if (!localStorage.getItem('cart')) setState('cart', []);
    if (!localStorage.getItem('users')) setState('users', []);
    if (!localStorage.getItem('messages')) setState('messages', []);
    if (!localStorage.getItem('admin_availability')) setState('admin_availability', 'Mon-Fri 9AM-5PM');
    
    // Init Theme
    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light-mode');
    }
    
    router(); // Initial render after data is loaded
}

function toggleTheme() {
    const isLight = document.body.classList.toggle('light-mode');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    router(); // Re-render header to update icon
}

function getCurrentUser() {
    return getState('currentUser', null);
}

function loginUser(user) {
    setState('currentUser', user);
    if (user.isAdmin) {
        window.location.hash = '#admin';
    } else {
        window.location.hash = '#home';
    }
    router();
}

function logoutUser() {
    localStorage.removeItem('currentUser');
    window.location.hash = '#home';
    router();
}

// Router
function router() {
    const hash = window.location.hash || '#home';
    const app = document.getElementById('app');
    
    const currentUser = getCurrentUser();
    const isAdminUser = currentUser && currentUser.isAdmin;

    // Admin Route Protection
    if (hash.startsWith('#admin') && !isAdminUser) {
        window.location.hash = '#login';
        return;
    }
    
    // User Profile Route Protection
    if (hash === '#profile' && !currentUser) {
        window.location.hash = '#login';
        return;
    }
    
    const themeIcon = document.body.classList.contains('light-mode') ? '🌙' : '☀️';
    const profileLink = currentUser ? `<a href="#profile" class="${hash === '#profile' ? 'active' : ''}">Profile</a>` : '';
    const userGreeting = currentUser ? `<span style="color: var(--on-surface-variant); font-weight: 600; margin-right: 0.5rem;">Hi, ${currentUser.name.split(' ')[0]}</span>` : '';

    let navLinksHTML = '';
    if (isAdminUser) {
        navLinksHTML = `
            ${userGreeting}
            <a href="#admin" class="${hash === '#admin' ? 'active' : ''}">Dashboard</a>
            <a href="#admin-products" class="${hash === '#admin-products' ? 'active' : ''}">Products</a>
            <a href="#admin-services" class="${hash === '#admin-services' ? 'active' : ''}">Services</a>
            <a href="#admin-orders" class="${hash === '#admin-orders' ? 'active' : ''}">Orders</a>
            <a href="#admin-messages" class="${hash === '#admin-messages' ? 'active' : ''}">Support</a>
            <a href="#" class="theme-toggle-btn" style="margin-left: 1rem; cursor: pointer;">${themeIcon}</a>
            <a href="#" id="logout-btn" style="color: var(--error); margin-left: 1rem;">Logout</a>
        `;
    } else {
        navLinksHTML = `
            <a href="#home" class="${hash === '#home' ? 'active' : ''}">Home</a>
            <a href="#catalog" class="${hash.startsWith('#catalog') ? 'active' : ''}">Products</a>
            <a href="#contact" class="${hash === '#contact' ? 'active' : ''}">Contact Us</a>
        `;
        if (currentUser) {
            navLinksHTML += `
                <a href="#cart" class="${hash === '#cart' ? 'active' : ''}">Cart (${getState('cart_' + currentUser.email, []).length})</a>
                <a href="#my-orders" class="${hash === '#my-orders' ? 'active' : ''}">Track Orders</a>
                <a href="#my-messages" class="${hash === '#my-messages' ? 'active' : ''}">My Enquiries</a>
                ${userGreeting}
                ${profileLink}
                <a href="#" class="theme-toggle-btn" style="margin-left: 1rem; cursor: pointer;">${themeIcon}</a>
                <a href="#" id="logout-btn" style="color: var(--error); margin-left: 1rem;">Logout</a>
            `;
        } else {
            navLinksHTML += `
                <a href="#login" class="${hash === '#login' ? 'active' : ''}">Login</a>
                <a href="#signup" class="${hash === '#signup' ? 'active' : ''}">Sign Up</a>
                <a href="#" class="theme-toggle-btn" style="margin-left: 1rem; cursor: pointer;">${themeIcon}</a>
            `;
        }
    }

    const header = `
        <header class="no-print" style="flex-wrap: wrap;">
            <a href="#home" class="nav-brand" style="text-decoration: none; display: flex; align-items: center; gap: 0.5rem;">
                <img src="file:///C:/Users/ANKITA/.gemini/antigravity/brain/aaceb34e-9008-45a3-b689-581359d22bad/ap_shops_logo_1776497098667.png" style="height: 48px; border-radius: 8px;" alt="Logo">
            </a>
            <nav class="nav-links" style="display: flex; align-items: center; flex-wrap: wrap; gap: 1rem;">
                ${navLinksHTML}
            </nav>
        </header>
    `;

    // Views
    let mainContent = '';
    
    if (hash === '#home') mainContent = renderHome();
    else if (hash === '#catalog') mainContent = renderCatalog();
    else if (hash.startsWith('#product-')) mainContent = renderProductDetail(hash.split('-')[1]);
    else if (hash === '#cart') mainContent = renderCart();
    else if (hash === '#checkout') mainContent = renderCheckout();
    else if (hash === '#my-orders') mainContent = renderMyOrders();
    else if (hash === '#my-messages') mainContent = renderMyMessages();
    else if (hash === '#contact') mainContent = renderContact();
    else if (hash === '#login') mainContent = renderLogin();
    else if (hash === '#signup') mainContent = renderSignup();
    else if (hash === '#profile') mainContent = renderProfile();
    else if (hash === '#forgot-password') mainContent = renderForgotPassword();
    else if (hash === '#admin') mainContent = renderAdminDashboard();
    else if (hash === '#admin-products') mainContent = renderAdminProducts();
    else if (hash === '#admin-services') mainContent = renderAdminServices();
    else if (hash === '#admin-orders') mainContent = renderAdminOrders();
    else if (hash === '#admin-messages') mainContent = renderAdminMessages();
    else if (hash.startsWith('#admin-user-')) mainContent = renderAdminUserActivity(hash.replace('#admin-user-', ''));
    else mainContent = `<div class="container"><h2>404 Not Found</h2></div>`;

    const footer = `
        <footer class="no-print" style="padding: 2rem; background: var(--surface-container-low); text-align: center; border-top: 1px solid var(--outline-variant); margin-top: 4rem;">
            <div class="container" style="padding: 0;">
                <p style="color: var(--primary); font-weight: 600; margin-bottom: 0.5rem; font-size: 1.1rem;">AP Shops</p>
                <p style="color: var(--on-surface-variant); font-size: 0.875rem;">123 Cyber Way, Neon City, TX 75001</p>
                <p style="color: var(--on-surface-variant); font-size: 0.875rem;">Support Availability: ${getState('admin_availability', 'Mon-Fri 9AM-5PM')}</p>
            </div>
        </footer>
    `;
    app.innerHTML = header + '<main style="min-height: calc(100vh - 200px);">' + mainContent + '</main>' + footer;
    attachEvents(hash);
}

// --- USER VIEWS ---

function renderHome() {
    return `
        <div class="hero-section" style="background-image: url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2560&q=80'); background-size: cover; background-position: center; min-height: 90vh; display: flex; align-items: center; justify-content: center; position: relative; text-align: center; overflow: hidden;">
            <div style="position: absolute; inset: 0; background: radial-gradient(circle at 50% 100%, rgba(192, 132, 252, 0.15) 0%, rgba(12, 14, 17, 0.95) 80%);"></div>
            <div style="position: absolute; width: 200vw; height: 200vw; background: conic-gradient(from 180deg at 50% 50%, rgba(192,132,252,0.1) 0deg, transparent 60deg, transparent 300deg, rgba(192,132,252,0.1) 360deg); animation: rotate 20s linear infinite; top: -50%; left: -50%; z-index: 0; pointer-events: none;"></div>
            
            <div class="container" style="position: relative; z-index: 1; padding: 4rem 2rem; max-width: 1000px; display: flex; flex-direction: column; align-items: center;">
                <div style="display: inline-block; padding: 0.5rem 1rem; background: rgba(192, 132, 252, 0.1); border: 1px solid rgba(192, 132, 252, 0.3); border-radius: 50px; color: var(--primary); font-weight: 600; margin-bottom: 2rem; font-size: 0.9rem; backdrop-filter: blur(10px);">
                    ✨ CYBER-CHIC AESTHETICS & PREMIUM HARDWARE
                </div>
                
                <h1 class="text-display-lg" style="margin-bottom: 1.5rem; color: #fff; text-shadow: 0 8px 32px rgba(192, 132, 252, 0.3); line-height: 1.1; font-size: clamp(3.5rem, 8vw, 6rem); letter-spacing: -2px; font-weight: 800;">
                    Engineer Your<br>
                    <span style="background: linear-gradient(135deg, #fff 0%, var(--primary) 50%, var(--primary-container) 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Digital Reality</span>
                </h1>
                
                <p class="text-headline-md" style="color: #e2e8f0; margin-bottom: 3rem; text-shadow: 0 4px 12px rgba(0,0,0,0.8); max-width: 700px; font-size: 1.25rem; font-weight: 400; line-height: 1.8;">
                    Explore next-generation hardware and professional cyber services. Our architecture combines extreme performance with unparalleled cyber-chic aesthetics.
                </p>
                
                <div style="display: flex; gap: 1.5rem; flex-wrap: wrap; justify-content: center;">
                    <a href="#catalog" class="btn btn-primary" style="font-size: 1.15rem; padding: 1.2rem 3rem; border-radius: 50px; text-transform: uppercase; letter-spacing: 1.5px; font-weight: 700; box-shadow: 0 0 30px rgba(192, 132, 252, 0.4); transition: all 0.3s ease;">
                        Access Catalog
                    </a>
                    <a href="#contact" class="btn btn-secondary" style="font-size: 1.15rem; padding: 1.2rem 3rem; border-radius: 50px; background: rgba(255,255,255,0.03); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.1); text-transform: uppercase; letter-spacing: 1.5px; font-weight: 700; color: white; transition: all 0.3s ease;">
                        System Support
                    </a>
                </div>
            </div>
        </div>
        
        <div class="container" style="margin-top: -6rem; position: relative; z-index: 2; margin-bottom: 6rem;">
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;">
                <div class="glass-panel" style="padding: 3rem 2rem; text-align: center; background: rgba(23, 26, 29, 0.8); backdrop-filter: blur(20px); border: 1px solid rgba(192, 132, 252, 0.2); border-radius: 1.5rem; box-shadow: 0 20px 40px rgba(0,0,0,0.4); transition: transform 0.3s ease; cursor: pointer;" onmouseover="this.style.transform='translateY(-10px)'" onmouseout="this.style.transform='translateY(0)'">
                    <div style="width: 60px; height: 60px; margin: 0 auto 1.5rem; background: rgba(192, 132, 252, 0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2rem; border: 1px solid var(--primary);">
                        ⚡
                    </div>
                    <h3 style="color: #fff; margin-bottom: 1rem; font-size: 1.5rem; font-weight: 700;">Quantum Speeds</h3>
                    <p style="color: var(--on-surface-variant); font-size: 1rem; line-height: 1.6;">Ultra-fast fulfillment and processing powered by neural logistics networks.</p>
                </div>
                
                <div class="glass-panel" style="padding: 3rem 2rem; text-align: center; background: rgba(23, 26, 29, 0.8); backdrop-filter: blur(20px); border: 1px solid rgba(192, 132, 252, 0.2); border-radius: 1.5rem; box-shadow: 0 20px 40px rgba(0,0,0,0.4); transition: transform 0.3s ease; cursor: pointer;" onmouseover="this.style.transform='translateY(-10px)'" onmouseout="this.style.transform='translateY(0)'">
                    <div style="width: 60px; height: 60px; margin: 0 auto 1.5rem; background: rgba(192, 132, 252, 0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2rem; border: 1px solid var(--primary);">
                        🛡️
                    </div>
                    <h3 style="color: #fff; margin-bottom: 1rem; font-size: 1.5rem; font-weight: 700;">Secure Nodes</h3>
                    <p style="color: var(--on-surface-variant); font-size: 1rem; line-height: 1.6;">End-to-end encrypted transactions and completely secure database storage.</p>
                </div>
                
                <div class="glass-panel" style="padding: 3rem 2rem; text-align: center; background: rgba(23, 26, 29, 0.8); backdrop-filter: blur(20px); border: 1px solid rgba(192, 132, 252, 0.2); border-radius: 1.5rem; box-shadow: 0 20px 40px rgba(0,0,0,0.4); transition: transform 0.3s ease; cursor: pointer;" onmouseover="this.style.transform='translateY(-10px)'" onmouseout="this.style.transform='translateY(0)'">
                    <div style="width: 60px; height: 60px; margin: 0 auto 1.5rem; background: rgba(192, 132, 252, 0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2rem; border: 1px solid var(--primary);">
                        🔧
                    </div>
                    <h3 style="color: #fff; margin-bottom: 1rem; font-size: 1.5rem; font-weight: 700;">Expert Installation</h3>
                    <p style="color: var(--on-surface-variant); font-size: 1rem; line-height: 1.6;">Professional technicians available for hardware configuration and setup.</p>
                </div>
            </div>
        </div>
        <style>
            @keyframes rotate {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }
        </style>
    `;
}

function renderCatalog() {
    const productsState = getState('products', []);
    const hardware = productsState.filter(p => p.category !== 'Services');
    const services = productsState.filter(p => p.category === 'Services');
    const currentUser = getCurrentUser();
    const showCartBtn = currentUser && !currentUser.isAdmin;
    
    const renderCard = (p) => {
        const primaryImage = (p.images && p.images.length > 0) ? p.images[0] : 'https://via.placeholder.com/300x200?text=No+Image';
        const btnHtml = showCartBtn 
            ? `<a href="#product-${p.id}" class="btn btn-secondary" style="flex: 1; padding: 0.5rem; font-size: 0.9rem;">View</a>
               <button class="btn btn-primary add-to-cart-btn" data-id="${p.id}" style="flex: 2; padding: 0.5rem; font-size: 0.9rem;">${p.category === 'Services' ? 'Book' : 'Add to Cart'}</button>`
            : `<a href="#product-${p.id}" class="btn btn-primary" style="flex: 1; padding: 0.5rem; font-size: 0.9rem; width: 100%; text-align: center;">View Details</a>`;

        return `
        <div class="product-card glass-panel" style="display: flex; flex-direction: column;">
            <a href="#product-${p.id}" style="display: block; text-decoration: none; flex-grow: 1;">
                <div style="width: 100%; height: 200px; background: url('${primaryImage}') center/cover; border-radius: 0.5rem; margin-bottom: 1rem;"></div>
                <div class="product-title" style="color: var(--on-background); font-weight: 600; font-size: 1.1rem; margin-bottom: 0.5rem;">${p.name}</div>
                <div class="product-price" style="color: var(--primary); font-size: 1.2rem; margin-bottom: 1rem;">$${p.price.toFixed(2)}</div>
            </a>
            <div style="display: flex; gap: 0.5rem; margin-top: auto;">
                ${btnHtml}
            </div>
        </div>
    `};

    return `
        <div class="container" style="padding-top: 2rem;">
            <h2 class="text-headline-md" style="margin-bottom: 1.5rem;">Hardware Catalog</h2>
            <div class="product-grid" style="margin-bottom: 4rem;">
                ${hardware.length > 0 ? hardware.map(renderCard).join('') : '<p style="color: var(--on-surface-variant);">No hardware products available.</p>'}
            </div>
            
            <h2 class="text-headline-md" style="margin-bottom: 1.5rem; color: var(--tertiary);">Professional Services</h2>
            <div class="product-grid">
                ${services.length > 0 ? services.map(renderCard).join('') : '<p style="color: var(--on-surface-variant);">No services currently available.</p>'}
            </div>
        </div>
    `;
}

function renderProductDetail(id) {
    const products = getState('products', []);
    const p = products.find(prod => prod.id === id);
    if(!p) return '<div class="container">Product not found.</div>';

    const sliderId = 'detail-slider-' + p.id;
    const images = p.images && p.images.length > 0 ? p.images : ['https://via.placeholder.com/600x400?text=No+Image'];
    const total = Math.min(images.length, 5); // Max 5 images
    
    let sliderHTML = `<div class="slider-container" style="width: 100%; height: 400px; border-radius: 1rem; margin-bottom: 1rem;">
        <div class="slider-track" id="${sliderId}" data-current="0">`;
    for (let i = 0; i < total; i++) {
        sliderHTML += `<div class="slider-slide" style="background-image: url('${images[i]}'); border-radius: 1rem;"></div>`;
    }
    sliderHTML += `</div>`;
    if (total > 1) {
        sliderHTML += `<button class="slider-btn slider-prev" onclick="window.prevSlide('${sliderId}', ${total})" style="left: 1rem; width: 40px; height: 40px; font-size: 1.5rem;">‹</button>
                       <button class="slider-btn slider-next" onclick="window.nextSlide('${sliderId}', ${total})" style="right: 1rem; width: 40px; height: 40px; font-size: 1.5rem;">›</button>`;
    }
    sliderHTML += `</div>`;

    const imagesHTML = images.map((img, idx) => `
        <img src="${img}" style="width: 100%; height: 80px; object-fit: cover; border-radius: 0.5rem; cursor: pointer; border: 2px solid transparent;" class="gallery-thumbnail" onclick="document.getElementById('${sliderId}').setAttribute('data-current', ${idx}); document.getElementById('${sliderId}').style.transform = 'translateX(-${idx * 100}%)';">
    `).join('');

    return `
        <div class="container" style="padding-top: 3rem;">
            <a href="#catalog" style="color: var(--primary); margin-bottom: 1rem; display: inline-block;">&larr; Back to Catalog</a>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; margin-top: 1rem;">
                <div>
                    ${sliderHTML}
                    <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 1rem;">
                        ${imagesHTML}
                    </div>
                </div>
                <div>
                    <h1 class="text-display-lg" style="font-size: 2.5rem; margin-bottom: 0.5rem; line-height: 1.2;">${p.name}</h1>
                    <div class="text-label-md" style="color: var(--on-surface-variant); margin-bottom: 1rem;">Category: ${p.category}</div>
                    <div class="text-display-lg" style="color: var(--primary); font-size: 2rem; margin-bottom: 2rem;">$${p.price.toFixed(2)}</div>
                    
                    <h3 style="margin-bottom: 0.5rem;">About this ${p.category === 'Services' ? 'Service' : 'Item'}</h3>
                    <p style="color: var(--on-surface-variant); line-height: 1.6; margin-bottom: 2rem; white-space: pre-line;">${p.description || 'No description available.'}</p>
                    
                    ${ (() => {
                        const currentUser = getCurrentUser();
                        const showCartBtn = currentUser && !currentUser.isAdmin;
                        if (showCartBtn) {
                            return `
                                <button class="btn btn-primary add-to-cart-btn" data-id="${p.id}" style="width: 100%; padding: 1rem; font-size: 1.1rem; margin-bottom: 1rem;">
                                    ${p.category === 'Services' ? 'Book Service Now' : 'Add to Cart'}
                                </button>
                            `;
                        } else {
                            return `
                                <div style="padding: 1rem; background: rgba(255, 113, 108, 0.1); border: 1px solid var(--error); border-radius: 0.5rem; margin-bottom: 1rem; text-align: center; color: var(--error);">
                                    ${currentUser && currentUser.isAdmin ? 'Admins cannot purchase items.' : 'Please <a href="#login" style="color: var(--error); text-decoration: underline; font-weight: bold;">login as a user</a> to purchase this item.'}
                                </div>
                            `;
                        }
                    })() }
                    <div style="display: flex; gap: 1rem; align-items: center; color: var(--on-surface-variant); font-size: 0.9rem;">
                        <span>🔒 Secure transaction</span>
                        <span>🚚 Fast delivery available</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderCart() {
    const currentUser = getCurrentUser() || { email: 'guest' };
    const cart = getState('cart_' + currentUser.email, []);
    const products = getState('products', []);
    
    let total = 0;
    const cartItemsHTML = cart.map((cartItem, index) => {
        const p = products.find(p => p.id === cartItem.id);
        if(!p) return '';
        total += p.price;
        const img = (p.images && p.images.length > 0) ? p.images[0] : '';
        return `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem 0; border-bottom: 1px solid var(--outline-variant);">
                <div style="display: flex; gap: 1rem; align-items: center;">
                    <img src="${img}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 0.5rem;">
                    <div>
                        <div style="font-weight: 600; font-size: 1.1rem;">${p.name}</div>
                        <div style="color: var(--primary); font-weight: bold;">$${p.price.toFixed(2)}</div>
                    </div>
                </div>
                <button class="btn btn-secondary remove-from-cart-btn" data-index="${index}">Remove</button>
            </div>
        `;
    }).join('');

    return `
        <div class="container glass-panel" style="margin-top: 3rem; border-radius: 1rem; padding: 2rem;">
            <h2 class="text-headline-md" style="margin-bottom: 2rem;">Shopping Cart</h2>
            ${cart.length === 0 ? '<p>Your cart is empty. <a href="#catalog">Go shopping!</a></p>' : `
                <div style="display: flex; flex-direction: column;">
                    ${cartItemsHTML}
                </div>
                <div style="margin-top: 2rem; display: flex; justify-content: space-between; align-items: center; background: var(--surface-container); padding: 1.5rem; border-radius: 1rem;">
                    <div class="text-headline-md">Subtotal: <span style="color: var(--primary)">$${total.toFixed(2)}</span></div>
                    <a href="#checkout" class="btn btn-primary" style="padding: 1rem 2rem; font-size: 1.1rem;">Proceed to Checkout</a>
                </div>
            `}
        </div>
    `;
}

function renderCheckout() {
    const cart = getState('cart', []);
    const products = getState('products', []);
    let total = 0;
    cart.forEach(c => {
        const p = products.find(p => p.id === c.id);
        if(p) total += p.price;
    });

    if (cart.length === 0) return '<div class="container">Cart is empty.</div>';

    return `
        <div class="container" style="padding-top: 3rem;">
            <h2 class="text-headline-md" style="margin-bottom: 2rem;">Checkout</h2>
            <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 3rem;">
                <div>
                    <h3 style="margin-bottom: 1rem; border-bottom: 1px solid var(--outline-variant); padding-bottom: 0.5rem;">Payment Method</h3>
                    <form id="checkout-form" class="glass-panel" style="padding: 2rem; border-radius: 1rem;">
                        <div style="margin-bottom: 2rem;">
                            <h4 style="color: var(--primary); margin-bottom: 0.5rem; font-size: 1.2rem;">📱 Google Pay / UPI</h4>
                            <p style="color: var(--on-surface-variant); font-size: 0.9rem;">Fast & secure checkout with supported UPI apps.</p>
                        </div>
                        <div class="input-group">
                            <label class="input-label">UPI ID or Google Pay Number</label>
                            <input type="text" class="input-field" required placeholder="name@okbank or 9876543210">
                        </div>
                        <div class="input-group" style="margin-top: 1.5rem;">
                            <label class="input-label">Delivery Address</label>
                            <textarea class="input-field" required placeholder="Full shipping address..." rows="3"></textarea>
                        </div>
                        <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1.5rem; padding: 1rem;">Complete Payment ($${total.toFixed(2)})</button>
                    </form>
                </div>
                <div>
                    <div class="glass-panel" style="padding: 1.5rem; border-radius: 1rem;">
                        <h3 style="margin-bottom: 1rem;">Order Summary</h3>
                        ${cart.map(c => {
                            const p = products.find(p => p.id === c.id);
                            return p ? `<div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.9rem;"><span>${p.name}</span><span>$${p.price.toFixed(2)}</span></div>` : '';
                        }).join('')}
                        <div style="border-top: 1px solid var(--outline-variant); margin-top: 1rem; padding-top: 1rem; display: flex; justify-content: space-between; font-weight: bold; font-size: 1.2rem;">
                            <span>Total</span>
                            <span style="color: var(--primary)">$${total.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderMyOrders() {
    const currentUser = getState('currentUser', null);
    if (!currentUser) return '<div class="container">Please log in.</div>';
    
    const orders = getState('orders', []).filter(o => o.user === currentUser.email);
    
    const ordersHTML = orders.map(o => `
        <div class="glass-panel" style="padding: 1.5rem; border-radius: 1rem; margin-bottom: 1.5rem;">
            <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--outline-variant); padding-bottom: 1rem; margin-bottom: 1rem;">
                <div>
                    <strong>Order #${o.id}</strong><br>
                    <span style="color: var(--on-surface-variant); font-size: 0.9rem;">Placed on ${o.date}</span>
                </div>
                <div style="text-align: right;">
                    <strong style="color: var(--primary); font-size: 1.2rem;">$${o.total.toFixed(2)}</strong><br>
                    <span class="badge ${o.status === 'Delivered' ? 'badge-success' : 'badge-warning'}">${o.status}</span>
                </div>
            </div>
            <div>
                <h4 style="margin-bottom: 0.5rem; color: var(--secondary);">Tracking Progress:</h4>
                <div style="display: flex; gap: 0.5rem; align-items: center; font-size: 0.9rem;">
                    <div style="color: ${['Processing', 'Shipped', 'Out for Delivery', 'Delivered'].includes(o.status) ? 'var(--primary)' : 'var(--on-surface-variant)'}">Processing</div> ➔
                    <div style="color: ${['Shipped', 'Out for Delivery', 'Delivered'].includes(o.status) ? 'var(--primary)' : 'var(--on-surface-variant)'}">Shipped</div> ➔
                    <div style="color: ${['Out for Delivery', 'Delivered'].includes(o.status) ? 'var(--primary)' : 'var(--on-surface-variant)'}">Out for Delivery</div> ➔
                    <div style="color: ${['Delivered'].includes(o.status) ? 'var(--primary)' : 'var(--on-surface-variant)'}">Delivered</div>
                </div>
            </div>
        </div>
    `).join('');

    return `
        <div class="container" style="padding-top: 3rem;">
            <h2 class="text-headline-md" style="margin-bottom: 2rem;">Track Your Orders</h2>
            ${orders.length === 0 ? '<p>You have no orders yet.</p>' : ordersHTML}
        </div>
    `;
}

function renderContact() {
    const availability = getState('admin_availability', 'Mon-Fri 9AM-5PM');
    return `
        <div class="container" style="padding-top: 5rem; max-width: 600px;">
            <div class="glass-panel" style="padding: 3rem; border-radius: 1rem;">
                <h2 class="text-display-lg" style="margin-bottom: 1rem; color: var(--primary);">Contact Support</h2>
                <p style="color: var(--on-surface-variant); margin-bottom: 2rem;">Admin Availability: <strong>${availability}</strong></p>
                <form id="contact-form">
                    <div class="input-group">
                        <label class="input-label">Full Name</label>
                        <input type="text" id="contact-name" class="input-field" required placeholder="Your Name">
                    </div>
                    <div class="input-group">
                        <label class="input-label">Email Address</label>
                        <input type="email" id="contact-email" class="input-field" required placeholder="your@email.com">
                    </div>
                    <div class="input-group">
                        <label class="input-label">Phone Number</label>
                        <input type="tel" id="contact-phone" class="input-field" required placeholder="+1 (555) 000-0000">
                    </div>
                    <div class="input-group">
                        <label class="input-label">Enquiry Message</label>
                        <textarea id="contact-body" class="input-field" required placeholder="How can we help you?" rows="5" style="resize: vertical;"></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">Send Enquiry</button>
                </form>
            </div>
        </div>
    `;
}

function renderLogin() {
    return `
        <div class="auth-section">
            <div class="container" style="max-width: 450px; width: 100%;">
                <div class="glass-panel" style="padding: 2.5rem; border-radius: 1.5rem; background: rgba(12, 14, 17, 0.7); box-shadow: 0 8px 32px rgba(0,0,0,0.5);">
                    <h2 class="text-headline-md" style="margin-bottom: 2rem; text-align: center; color: white;">Welcome Back</h2>
                    <form id="login-form">
                        <div class="input-group">
                            <label class="input-label" style="color: #ccc;">Email</label>
                            <input type="email" id="login-email" class="input-field" required placeholder="user@example.com">
                        </div>
                        <div class="input-group">
                            <label class="input-label" style="color: #ccc;">Password</label>
                            <div class="password-wrapper" style="width: 100%; position: relative;">
                                <input type="password" id="login-password" class="input-field" required placeholder="••••••••" style="width: 100%; padding-right: 2.5rem;">
                                <span class="password-toggle-icon" onclick="const p = this.previousElementSibling; p.type = p.type === 'password' ? 'text' : 'password';" style="position: absolute; right: 1rem; top: 50%; transform: translateY(-50%); cursor: pointer; font-size: 1.2rem;" title="Show/Hide Password">👁️</span>
                            </div>
                        </div>
                        <div style="display: flex; justify-content: flex-end; margin-top: 0.5rem;">
                            <a href="#forgot-password" style="color: var(--primary); text-decoration: none; font-size: 0.875rem;">Forgot Password?</a>
                        </div>
                        <div id="login-error-msg" style="color: #ff716c; margin-top: 0.5rem; font-size: 0.875rem; display: none;"></div>
                        <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">Sign In</button>
                    </form>
                    <p style="text-align: center; margin-top: 1rem; font-size: 0.9rem;">
                        <a href="#" onclick="alert('Password reset link sent to your email!'); return false;" style="color: var(--secondary);">Forgot Password?</a>
                    </p>
                    <p style="text-align: center; margin-top: 1.5rem; color: #ccc;">
                        Don't have an account? <a href="#signup" style="font-weight: 600; color: var(--primary);">Sign up</a>
                    </p>
                </div>
            </div>
        </div>
    `;
}

function renderSignup() {
    return `
        <div class="auth-section">
            <div class="container" style="max-width: 450px; width: 100%;">
                <div class="glass-panel" style="padding: 2.5rem; border-radius: 1.5rem; background: rgba(12, 14, 17, 0.7); box-shadow: 0 8px 32px rgba(0,0,0,0.5);">
                    <h2 class="text-headline-md" style="margin-bottom: 2rem; text-align: center; color: white;">Join AP Shops</h2>
                    <form id="signup-form">
                        <div class="input-group">
                            <label class="input-label" style="color: #ccc;">Full Name</label>
                            <input type="text" id="signup-name" class="input-field" required placeholder="John Doe">
                        </div>
                        <div class="input-group">
                            <label class="input-label" style="color: #ccc;">Email</label>
                            <input type="email" id="signup-email" class="input-field" required placeholder="user@example.com">
                        </div>
                        <div class="input-group">
                            <label class="input-label" style="color: #ccc;">Password</label>
                            <div class="password-wrapper" style="width: 100%; position: relative;">
                                <input type="password" id="signup-password" class="input-field" required placeholder="••••••••" style="width: 100%; padding-right: 2.5rem;">
                                <span class="password-toggle-icon" onclick="const p = this.previousElementSibling; p.type = p.type === 'password' ? 'text' : 'password';" style="position: absolute; right: 1rem; top: 50%; transform: translateY(-50%); cursor: pointer; font-size: 1.2rem;" title="Show/Hide Password">👁️</span>
                            </div>
                        </div>
                        <div id="signup-error-msg" style="color: #ff716c; margin-top: 0.5rem; font-size: 0.875rem; display: none;"></div>
                        <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">Create Account</button>
                    </form>
                    <p style="text-align: center; margin-top: 1.5rem; color: #ccc; font-size: 1.1rem;">
                        Already signed up? <a href="#login" style="font-weight: 700; color: var(--primary);">Login Now!</a>
                    </p>
                </div>
            </div>
        </div>
    `;
}

function renderProfile() {
    const user = getCurrentUser();
    const users = getState('users', []);
    const fullUser = users.find(u => u.email === user.email) || { password: '' };
    
    return `
        <div class="container" style="padding-top: 3rem; max-width: 600px;">
            <div class="glass-panel" style="padding: 2.5rem; border-radius: 1rem;">
                <h2 class="text-headline-md" style="margin-bottom: 2rem;">Manage Profile</h2>
                <form id="profile-form">
                    <div class="input-group">
                        <label class="input-label">Full Name</label>
                        <input type="text" id="prof-name" class="input-field" value="${user.name}" required>
                    </div>
                    <div class="input-group">
                        <label class="input-label">Email Address (Read Only)</label>
                        <input type="email" class="input-field" value="${user.email}" disabled style="opacity: 0.7;">
                    </div>
                    <div class="input-group">
                        <label class="input-label">Current Password (Required to change password)</label>
                        <div class="password-wrapper" style="width: 100%; position: relative;">
                            <input type="password" id="prof-current-pass" class="input-field" value="${fullUser.password}" placeholder="Enter current password" style="width: 100%; padding-right: 2.5rem;" required>
                            <span class="password-toggle-icon" onclick="const p = this.previousElementSibling; p.type = p.type === 'password' ? 'text' : 'password';" style="position: absolute; right: 1rem; top: 50%; transform: translateY(-50%); cursor: pointer; font-size: 1.2rem;" title="Show/Hide Password">👁️</span>
                        </div>
                    </div>
                    <div class="input-group">
                        <label class="input-label">New Password (Leave blank to keep current)</label>
                        <input type="password" id="prof-new-pass" class="input-field" placeholder="Enter new password">
                    </div>
                    <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">Save Profile Settings</button>
                </form>
            </div>
        </div>
    `;
}

// --- ADMIN VIEWS ---

function renderAdminDashboard() {
    const orders = getState('orders', []);
    const products = getState('products', []);
    const users = getState('users', []);
    const revenue = orders.reduce((sum, o) => sum + o.total, 0);

    const lowStockItems = products.filter(p => p.stock < 5 && p.category !== 'Services');
    const stockAlertHTML = lowStockItems.length > 0 ? `
        <div style="background: rgba(255, 113, 108, 0.1); border: 1px solid var(--error); padding: 1rem; border-radius: 0.5rem; margin-bottom: 2rem;">
            <strong style="color: var(--error);">⚠️ Low Stock Alert:</strong>
            <ul style="margin-top: 0.5rem; margin-left: 1.5rem; color: var(--error);">
                ${lowStockItems.map(p => `<li>${p.name} - Only ${p.stock} left</li>`).join('')}
            </ul>
        </div>
    ` : '';

    const servicesList = products.filter(p => p.category === 'Services');
    
    return `
        <div class="no-print" style="background-image: url('file:///C:/Users/ANKITA/.gemini/antigravity/brain/5b1d2334-e2c3-4ab3-a18d-db4b3b86ec7c/relaxing_electronics_bg_1776501581400.png'); background-size: cover; background-position: center; min-height: 250px; display: flex; align-items: flex-end; position: relative;">
            <div style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(12, 14, 17, 1) 0%, rgba(12, 14, 17, 0.4) 100%);"></div>
            <div class="container" style="position: relative; z-index: 1; padding-bottom: 2rem; width: 100%;">
                <h1 class="text-display-lg" style="margin: 0; text-shadow: 0 4px 12px rgba(0,0,0,0.8);"><span style="color: #6e9bff;">AP Command Center</span></h1>
                <p style="color: #ccc; margin-top: 0.5rem; font-size: 1.1rem; text-shadow: 0 2px 8px rgba(0,0,0,0.8);">System Overview & Financial Reports</p>
            </div>
        </div>
        
        <div class="container" style="margin-top: 2rem;">
            ${stockAlertHTML}
            
            <div class="no-print" style="display: flex; justify-content: flex-end; margin-bottom: 1rem;">
                <button onclick="window.print()" class="btn btn-secondary">🖨️ Print Report</button>
            </div>

            <div class="product-grid" style="grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 3rem;">
                <div class="product-card glass-panel print-panel" style="border-left: 4px solid var(--primary); background: var(--surface-container); padding: 1.5rem;">
                    <div class="text-label-md" style="color: var(--on-surface-variant); margin-bottom: 0.5rem;">Total Revenue</div>
                    <div class="text-display-lg" style="color: var(--on-surface);">$${revenue.toFixed(2)}</div>
                </div>
                <div class="product-card glass-panel print-panel" style="border-left: 4px solid var(--secondary); background: var(--surface-container); padding: 1.5rem;">
                    <div class="text-label-md" style="color: var(--on-surface-variant); margin-bottom: 0.5rem;">Total Orders</div>
                    <div class="text-display-lg" style="color: var(--on-surface);">${orders.length}</div>
                </div>
                <div class="product-card glass-panel print-panel" style="border-left: 4px solid var(--tertiary); background: var(--surface-container); padding: 1.5rem;">
                    <div class="text-label-md" style="color: var(--on-surface-variant); margin-bottom: 0.5rem;">Total Registered Users</div>
                    <div class="text-display-lg" style="color: var(--on-surface);">${users.length}</div>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 2rem; margin-bottom: 2rem;">
                <div class="glass-panel print-panel" style="padding: 2rem; background: var(--surface-container-low); border-radius: 1rem;">
                    <h3 style="margin-bottom: 1.5rem; color: var(--primary);">Revenue History Report</h3>
                    <table style="width: 100%; border-collapse: collapse;">
                        <thead>
                            <tr style="border-bottom: 2px solid var(--outline-variant); text-align: left;">
                                <th style="padding: 1rem;">Order ID</th>
                                <th style="padding: 1rem;">Date</th>
                                <th style="padding: 1rem;">User</th>
                                <th style="padding: 1rem;">Amount</th>
                                <th style="padding: 1rem;">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${orders.map(o => `
                                <tr style="border-bottom: 1px solid var(--outline-variant);">
                                    <td style="padding: 1rem;">${o.id}</td>
                                    <td style="padding: 1rem;">${o.date}</td>
                                    <td style="padding: 1rem;">${o.user}</td>
                                    <td style="padding: 1rem; color: var(--primary);">$${o.total.toFixed(2)}</td>
                                    <td style="padding: 1rem;">${o.status}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>

                <div style="display: flex; flex-direction: column; gap: 2rem;" class="no-print">
                    <div class="glass-panel" style="padding: 1.5rem; border-radius: 1rem;">
                        <h3 style="color: var(--secondary); margin-bottom: 1rem;">Service Availability Setup</h3>
                        <form id="admin-availability-form" style="display: flex; flex-direction: column; gap: 0.5rem;">
                            <input type="text" id="availability-input" class="input-field" value="${getState('admin_availability', 'Mon-Fri 9AM-5PM')}">
                            <button type="submit" class="btn btn-secondary">Update Availability</button>
                        </form>
                    </div>
                </div>
            </div>

            <div class="glass-panel print-panel" style="padding: 2rem; background: var(--surface-container-low); border-radius: 1rem; margin-bottom: 2rem;">
                <h3 style="margin-bottom: 1.5rem; color: var(--primary);">Registered Users Directory</h3>
                <p style="margin-bottom: 1rem; color: var(--on-surface-variant); font-size: 0.9rem;">Private data (passwords, payment details) are encrypted and hidden from this view.</p>
                <table style="width: 100%; border-collapse: collapse;">
                    <thead>
                        <tr style="border-bottom: 2px solid var(--outline-variant); text-align: left;">
                            <th style="padding: 1rem;">User Name</th>
                            <th style="padding: 1rem;">Email Address</th>
                            <th style="padding: 1rem;">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${users.map(u => `
                            <tr style="border-bottom: 1px solid var(--outline-variant);">
                                <td style="padding: 1rem; font-weight: 600;">${u.name}</td>
                                <td style="padding: 1rem; color: var(--on-surface-variant);">${u.email}</td>
                                <td style="padding: 1rem;">
                                    <a href="#admin-user-${encodeURIComponent(u.email)}" class="btn btn-secondary" style="padding: 0.25rem 0.75rem; font-size: 0.8rem; text-decoration: none;">View Activity</a>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>

        </div>
    `;
}

function renderAdminServices() {
    const products = getState('products', []);
    const servicesList = products.filter(p => p.category === 'Services');
    
    return `
        <div class="container" style="padding-top: 2rem;">
            <h2 class="text-headline-md" style="margin-bottom: 2rem;">Manage Service Offerings</h2>
            
            <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 2rem;">
                <div class="glass-panel" style="padding: 2rem; border-radius: 1rem; align-self: start;">
                    <h3 style="color: var(--tertiary); margin-bottom: 1.5rem;">Add / Edit Service</h3>
                    <form id="admin-add-service-form-page" style="display: flex; flex-direction: column; gap: 1rem;">
                        <input type="hidden" id="edit-service-id" value="">
                        <div class="input-group">
                            <label class="input-label">Service Category</label>
                            <select id="service-preset-page" class="input-field">
                                <option value="Fix Camera CCTV">Fix Camera CCTV</option>
                                <option value="Hardware Installation">Hardware Installation</option>
                                <option value="Software Debugging">Software Debugging</option>
                                <option value="Custom">Custom Service...</option>
                            </select>
                        </div>
                        <div class="input-group">
                            <label class="input-label">Custom Name (if applicable)</label>
                            <input type="text" id="service-name-custom-page" class="input-field" placeholder="E.g. Full System Diagnostics">
                        </div>
                        <div class="input-group">
                            <label class="input-label">Service Price ($)</label>
                            <input type="number" step="0.01" id="service-price-page" class="input-field" required placeholder="0.00">
                        </div>
                        <button type="submit" class="btn btn-primary" style="margin-top: 1rem; padding: 1rem;">Publish Service</button>
                    </form>
                </div>
                
                <div class="glass-panel" style="padding: 2rem; border-radius: 1rem;">
                    <h3 style="color: var(--secondary); margin-bottom: 1.5rem;">Active Services Menu</h3>
                    ${servicesList.length === 0 ? '<p style="color: var(--on-surface-variant);">No active services found.</p>' : `
                        <table style="width: 100%; border-collapse: collapse;">
                            <thead>
                                <tr style="border-bottom: 2px solid var(--outline-variant); text-align: left;">
                                    <th style="padding: 1rem;">Service Name</th>
                                    <th style="padding: 1rem;">Price</th>
                                    <th style="padding: 1rem;">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${servicesList.map(s => `
                                    <tr style="border-bottom: 1px solid var(--outline-variant);">
                                        <td style="padding: 1rem; font-weight: 600;">${s.name}</td>
                                        <td style="padding: 1rem; color: var(--primary);">$${s.price.toFixed(2)}</td>
                                        <td style="padding: 1rem; display: flex; gap: 0.5rem;">
                                            <button class="btn btn-primary edit-srv-btn-page" data-id="${s.id}" style="padding: 0.25rem 0.5rem; border: none; border-radius: 4px; font-size: 0.8rem;">Update</button>
                                            <button class="btn btn-secondary del-srv-btn-page" data-id="${s.id}" style="padding: 0.25rem 0.5rem; background: var(--error); color: white; border: none; border-radius: 4px; font-size: 0.8rem;">Remove</button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    `}
                </div>
            </div>
        </div>
    `;
}

// Slider logic
window.nextSlide = function(sliderId, total) {
    const track = document.getElementById(sliderId);
    let current = parseInt(track.getAttribute('data-current')) || 0;
    current = (current + 1) % total;
    track.setAttribute('data-current', current);
    track.style.transform = `translateX(-${current * 100}%)`;
};
window.prevSlide = function(sliderId, total) {
    const track = document.getElementById(sliderId);
    let current = parseInt(track.getAttribute('data-current')) || 0;
    current = (current - 1 + total) % total;
    track.setAttribute('data-current', current);
    track.style.transform = `translateX(-${current * 100}%)`;
};

function renderAdminProducts() {
    const products = getState('products', []).filter(p => p.category !== 'Services');
    const tableRows = products.map(p => {
        const sliderId = 'slider-' + p.id;
        const images = p.images && p.images.length > 0 ? p.images : ['https://via.placeholder.com/300x200?text=No+Image'];
        const total = Math.min(images.length, 5); // Max 5 images
        
        let sliderHTML = `<div class="slider-container" style="width: 100px; height: 60px;">
            <div class="slider-track" id="${sliderId}" data-current="0">`;
        for (let i = 0; i < total; i++) {
            sliderHTML += `<div class="slider-slide" style="background-image: url('${images[i]}');"></div>`;
        }
        sliderHTML += `</div>`;
        if (total > 1) {
            sliderHTML += `<button class="slider-btn slider-prev" onclick="window.prevSlide('${sliderId}', ${total})">‹</button>
                           <button class="slider-btn slider-next" onclick="window.nextSlide('${sliderId}', ${total})">›</button>`;
        }
        sliderHTML += `</div>`;

        return `
        <tr>
            <td>${p.id}</td>
            <td>${sliderHTML}</td>
            <td><strong>${p.name}</strong></td>
            <td>${p.category}</td>
            <td style="color: var(--primary)">$${p.price.toFixed(2)}</td>
            <td><span class="badge ${p.stock > 5 ? 'badge-success' : 'badge-warning'}">${p.stock}</span></td>
            <td style="display: flex; gap: 0.5rem; align-items: center; height: 60px;">
                <button class="btn btn-primary update-product-btn" data-id="${p.id}" style="padding: 0.25rem 0.5rem; font-size: 0.8rem;">Update</button>
                <button class="btn btn-secondary delete-product-btn" data-id="${p.id}" style="padding: 0.25rem 0.5rem; font-size: 0.8rem; background: var(--error); color: white;">Delete</button>
            </td>
        </tr>
    `});

    return `
        <div class="container">
            <h2 class="text-headline-md" style="margin-bottom: 2rem;">Manage Products Inventory</h2>
            
            <div class="glass-panel" style="padding: 2rem; border-radius: 1rem; margin-bottom: 2rem;">
                <h3 style="margin-bottom: 1rem; color: var(--primary)">Add / Edit Product</h3>
                <form id="add-product-form" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
                    <input type="hidden" id="edit-product-id" value="">
                    <div class="input-group">
                        <label class="input-label">Product Name</label>
                        <input type="text" id="new-name" class="input-field" required>
                    </div>
                    <div class="input-group">
                        <label class="input-label">Category</label>
                        <input type="text" id="new-category" class="input-field" required>
                    </div>
                    <div class="input-group">
                        <label class="input-label">Price</label>
                        <input type="number" step="0.01" id="new-price" class="input-field" required>
                    </div>
                    <div class="input-group">
                        <label class="input-label">Stock Quantity</label>
                        <input type="number" id="new-stock" class="input-field" required>
                    </div>
                    <div class="input-group" style="grid-column: span 2;">
                        <label class="input-label">Product Description</label>
                        <textarea id="new-desc" class="input-field" rows="3" required></textarea>
                    </div>
                    <div class="input-group" style="grid-column: span 2;">
                        <label class="input-label">Product Image</label>
                        <div style="display: flex; gap: 1rem; flex-direction: column;">
                            <input type="file" id="new-image-file" accept="image/*" class="input-field" style="padding: 0.5rem; background: var(--surface-container);">
                            <span style="color: var(--on-surface-variant); font-size: 0.8rem; text-align: center;">OR paste image URLs below (comma separated)</span>
                            <textarea id="new-images" class="input-field" rows="2" placeholder="https://image1.jpg, https://image2.jpg..."></textarea>
                        </div>
                    </div>
                    <button type="submit" class="btn btn-primary" style="grid-column: span 2;">Add Product to Catalog</button>
                </form>
            </div>

            <table class="glass-panel" style="border-radius: 1rem; overflow: hidden; width: 100%;">
                <thead style="background: var(--surface-container-high)">
                    <tr><th style="padding: 1rem;">ID</th><th style="padding: 1rem;">Images</th><th style="padding: 1rem;">Name</th><th style="padding: 1rem;">Category</th><th style="padding: 1rem;">Price</th><th style="padding: 1rem;">Stock</th><th style="padding: 1rem;">Action</th></tr>
                </thead>
                <tbody>${tableRows}</tbody>
            </table>
        </div>
    `;
}

function renderAdminOrders() {
    const orders = getState('orders', []);
    const statuses = ['Processing', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'];
    
    const tableRows = orders.map(o => `
        <tr>
            <td style="padding: 1rem;">${o.id}</td>
            <td style="padding: 1rem;">${o.user}</td>
            <td style="padding: 1rem; color: var(--primary)">$${o.total.toFixed(2)}</td>
            <td style="padding: 1rem;">
                <select class="input-field status-select" data-id="${o.id}" style="padding: 0.25rem; font-size: 0.9rem;">
                    ${statuses.map(s => `<option value="${s}" ${o.status === s ? 'selected' : ''}>${s}</option>`).join('')}
                </select>
            </td>
            <td style="padding: 1rem;">
                <button class="btn btn-secondary delete-order-btn" data-id="${o.id}" style="padding: 0.25rem 0.5rem; background: var(--error); color: white; border: none; cursor: pointer; border-radius: 4px;">Delete</button>
            </td>
        </tr>
    `).join('');

    return `
        <div class="container">
            <h2 class="text-headline-md" style="margin-bottom: 2rem;">Order Fulfillment & Tracking</h2>
            <table class="glass-panel" style="border-radius: 1rem; overflow: hidden; width: 100%;">
                <thead style="background: var(--surface-container-high)">
                    <tr><th style="padding: 1rem;">Order ID</th><th style="padding: 1rem;">User</th><th style="padding: 1rem;">Total</th><th style="padding: 1rem;">Status</th><th style="padding: 1rem;">Actions</th></tr>
                </thead>
                <tbody>${tableRows}</tbody>
            </table>
        </div>
    `;
}

function renderAdminMessages() {
    const messages = getState('messages', []);
    
    const messagesHTML = messages.map(m => `
        <div class="glass-panel" style="padding: 1.5rem; margin-bottom: 1.5rem; background: var(--surface-container);">
            <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                <div>
                    <strong style="color: var(--primary); font-size: 1.1rem;">${m.fromName}</strong> 
                    <span style="color: var(--on-surface-variant); font-size: 0.9rem;">(${m.fromEmail})</span><br>
                    <strong style="color: var(--secondary); font-size: 0.9rem;">Phone: ${m.phone}</strong>
                </div>
                <div style="color: var(--on-surface-variant); font-size: 0.8rem;">${m.timestamp}</div>
            </div>
            <p style="margin-bottom: 1rem; color: var(--on-surface); line-height: 1.5; background: rgba(0,0,0,0.2); padding: 1rem; border-radius: 0.5rem;">${m.body}</p>
            ${m.adminReply ? `
                <div style="margin-top: 1rem; padding: 1rem; background: rgba(192, 132, 252, 0.1); border-left: 4px solid var(--primary); border-radius: 0.5rem;">
                    <strong style="color: var(--primary); display: block; margin-bottom: 0.5rem;">Admin Reply:</strong>
                    <p style="color: var(--on-background); margin: 0;">${m.adminReply}</p>
                </div>
            ` : `
                <form class="admin-reply-form" data-id="${m.id}" style="margin-top: 1rem;">
                    <textarea class="input-field" placeholder="Write a reply..." rows="2" required style="width: 100%; margin-bottom: 0.5rem;"></textarea>
                    <button type="submit" class="btn btn-secondary" style="padding: 0.5rem 1rem; font-size: 0.9rem;">Send Reply</button>
                </form>
            `}
        </div>
    `).join('');

    return `
        <div class="container" style="padding-top: 2rem;">
            <h2 class="text-headline-md" style="margin-bottom: 2rem; color: var(--primary);">User Support Messages</h2>
            <p style="color: var(--on-surface-variant); margin-bottom: 2rem;">Reply to users directly below. Your reply will appear in their "My Enquiries" dashboard.</p>
            ${messages.length === 0 ? '<p style="color: var(--on-surface-variant);">No messages received yet.</p>' : messagesHTML}
        </div>
    `;
}

function renderMyMessages() {
    const currentUser = getCurrentUser();
    if (!currentUser) return '<div class="container" style="padding-top: 2rem;">Please login to view your messages.</div>';
    
    const messages = getState('messages', []).filter(m => m.fromEmail === currentUser.email);
    
    const messagesHTML = messages.map(m => `
        <div class="glass-panel" style="padding: 1.5rem; margin-bottom: 1.5rem;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                <strong style="color: var(--primary);">Message Sent: ${m.timestamp}</strong>
            </div>
            <p style="margin-bottom: 1rem; color: var(--on-surface-variant);">${m.body}</p>
            
            ${m.adminReply ? `
                <div style="margin-top: 1rem; padding: 1rem; background: rgba(192, 132, 252, 0.1); border-left: 4px solid var(--primary); border-radius: 0.5rem;">
                    <strong style="color: var(--primary); display: block; margin-bottom: 0.5rem;">Reply from Admin:</strong>
                    <p style="color: var(--on-background); margin: 0;">${m.adminReply}</p>
                </div>
            ` : `
                <div style="margin-top: 1rem; padding: 0.5rem 1rem; background: var(--surface-container-low); border-radius: 0.5rem; color: var(--on-surface-variant); font-style: italic;">
                    Waiting for admin reply...
                </div>
            `}
        </div>
    `).join('');

    return `
        <div class="container" style="padding-top: 2rem;">
            <h2 class="text-headline-md" style="margin-bottom: 2rem;">My Enquiries & Support</h2>
            ${messages.length === 0 ? '<p>You have not sent any messages to support yet.</p>' : messagesHTML}
        </div>
    `;
}

function renderAdminUserActivity(emailEncoded) {
    const email = decodeURIComponent(emailEncoded);
    const users = getState('users', []);
    const user = users.find(u => u.email === email) || { name: 'Guest User', email: email };
    
    const orders = getState('orders', []).filter(o => o.user === email);
    const messages = getState('messages', []).filter(m => m.fromEmail === email);
    
    const ordersHTML = orders.length === 0 ? '<p style="color: var(--on-surface-variant); margin-bottom: 2rem;">No orders or payments found for this user.</p>' : `
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 2rem;">
            <thead><tr style="border-bottom: 1px solid var(--outline-variant);"><th style="text-align:left; padding: 0.5rem;">Order ID</th><th style="text-align:left; padding: 0.5rem;">Status</th><th style="text-align:left; padding: 0.5rem;">Amount</th><th style="text-align:left; padding: 0.5rem;">Date</th></tr></thead>
            <tbody>
                ${orders.map(o => `<tr><td style="padding: 0.5rem;">${o.id}</td><td style="padding: 0.5rem;"><span class="badge ${o.status === 'Delivered' ? 'badge-success' : 'badge-warning'}">${o.status}</span></td><td style="padding: 0.5rem; color: var(--primary);">$${o.total.toFixed(2)}</td><td style="padding: 0.5rem;">${o.date}</td></tr>`).join('')}
            </tbody>
        </table>
    `;
    
    const messagesHTML = messages.length === 0 ? '<p style="color: var(--on-surface-variant);">No messages or enquiries found for this user.</p>' : `
        <div style="display: flex; flex-direction: column; gap: 1rem;">
            ${messages.map(m => `
                <div style="background: var(--surface-container); padding: 1.5rem; border-radius: 0.5rem; border: 1px solid var(--outline-variant);">
                    <div style="font-size: 0.9rem; color: var(--on-surface-variant); margin-bottom: 0.5rem;"><strong>${m.timestamp}</strong> - Phone: <span style="color: var(--secondary);">${m.phone}</span></div>
                    <div style="line-height: 1.5;">${m.body}</div>
                </div>
            `).join('')}
        </div>
    `;

    return `
        <div class="container" style="padding-top: 2rem; max-width: 800px;">
            <a href="#admin" style="color: var(--primary); text-decoration: none; display: inline-block; margin-bottom: 1.5rem; font-weight: 600;">&larr; Back to Dashboard Directory</a>
            <div class="glass-panel" style="padding: 2.5rem; border-radius: 1rem;">
                <h2 class="text-display-lg" style="margin-bottom: 0.5rem; color: var(--secondary); font-size: 2.5rem;">${user.name}'s Activity</h2>
                <div style="color: var(--on-surface-variant); margin-bottom: 2.5rem; font-size: 1.1rem;">User Email: <strong>${user.email}</strong></div>
                
                <h3 style="color: var(--primary); border-bottom: 1px solid var(--outline-variant); padding-bottom: 0.5rem; margin-bottom: 1.5rem;">Purchase History & Payments</h3>
                ${ordersHTML}
                
                <h3 style="color: var(--tertiary); border-bottom: 1px solid var(--outline-variant); padding-bottom: 0.5rem; margin-bottom: 1.5rem;">Support Enquiries & Messages</h3>
                ${messagesHTML}
            </div>
        </div>
    `;
}

// --- EVENT LISTENERS ---

function attachEvents(hash) {
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            logoutUser();
        });
    }

    document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            toggleTheme();
        });
    });

    if (hash === '#profile') {
        const pform = document.getElementById('profile-form');
        if (pform) {
            pform.addEventListener('submit', (e) => {
                e.preventDefault();
                const newName = document.getElementById('prof-name').value;
                const currentPass = document.getElementById('prof-current-pass').value;
                const newPass = document.getElementById('prof-new-pass').value;
                
                const users = getState('users', []);
                const currentUser = getCurrentUser();
                
                const userIndex = users.findIndex(u => u.email === currentUser.email);
                if (userIndex !== -1) {
                    if (newPass) {
                        if (users[userIndex].password !== currentPass) {
                            alert('Incorrect current password! Profile not updated.');
                            return;
                        }
                        users[userIndex].password = newPass;
                    }

                    users[userIndex].name = newName;
                    setState('users', users);
                    
                    currentUser.name = newName;
                    setState('currentUser', currentUser);
                    alert('Profile updated successfully!');
                    router();
                } else if (currentUser.isAdmin) {
                    alert('Admin account profile cannot be modified from here.');
                }
            });
        }
    }

    if (hash === '#catalog' || hash.startsWith('#product-')) {
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const currentUser = getCurrentUser();
                if(!currentUser) {
                    alert('Please login first.');
                    return;
                }
                const id = e.target.getAttribute('data-id');
                const cart = getState('cart_' + currentUser.email, []);
                cart.push({ id });
                setState('cart_' + currentUser.email, cart);
                alert('Added to cart!');
                router(); 
            });
        });
    }

    if (hash.startsWith('#product-')) {
        document.querySelectorAll('.gallery-thumbnail').forEach(thumb => {
            thumb.addEventListener('click', (e) => {
                document.getElementById('main-product-image').style.backgroundImage = `url('${e.target.src}')`;
            });
        });
    }

    if (hash === '#cart') {
        document.querySelectorAll('.remove-from-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const currentUser = getCurrentUser() || { email: 'guest' };
                const index = parseInt(e.target.getAttribute('data-index'));
                const cart = getState('cart_' + currentUser.email, []);
                cart.splice(index, 1);
                setState('cart_' + currentUser.email, cart);
                router();
            });
        });
    }

    if (hash === '#checkout') {
        const form = document.getElementById('checkout-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const currentUser = getState('currentUser', {email: 'guest@example.com'});
                const cart = getState('cart_' + currentUser.email, []);
                const orders = getState('orders', []);
                const products = getState('products', []);
                let total = 0;
                cart.forEach(c => {
                    const p = products.find(p => p.id === c.id);
                    if(p) total += p.price;
                });
                if (total === 0) {
                    alert('Cart is empty!');
                    return;
                }

                // Initialize Razorpay
                const options = {
                    "key": "rzp_test_YOUR_KEY_HERE", // Test API Key (Instruct user to replace)
                    "amount": Math.round(total * 100), // Amount in paise
                    "currency": "INR",
                    "name": "AP Shops",
                    "description": "Secure Payment Checkout",
                    "image": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=100&q=80",
                    "handler": function (response) {
                        // Success Handler
                        orders.push({
                            id: 'ORD-' + response.razorpay_payment_id.substring(4, 10).toUpperCase(),
                            user: currentUser.email,
                            total: total,
                            status: 'Paid / Processing',
                            paymentId: response.razorpay_payment_id,
                            date: new Date().toISOString().split('T')[0],
                            items: [...cart]
                        });

                        setState('orders', orders);
                        setState('cart_' + currentUser.email, []);
                        alert('Payment Complete!\nPayment ID: ' + response.razorpay_payment_id + '\nYour order has been securely placed.');
                        window.location.hash = '#my-orders';
                    },
                    "prefill": {
                        "name": currentUser.name,
                        "email": currentUser.email,
                        "contact": document.getElementById('checkout-phone') ? document.getElementById('checkout-phone').value : "9999999999"
                    },
                    "theme": {
                        "color": "#c084fc"
                    }
                };

                const rzp = new window.Razorpay(options);
                rzp.on('payment.failed', function (response){
                    alert('Payment Failed!\nReason: ' + response.error.description);
                });
                rzp.open();
            });
        }
    }

    if (hash === '#admin-products') {
        const form = document.getElementById('add-product-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const editId = document.getElementById('edit-product-id').value;
                const name = document.getElementById('new-name').value;
                const category = document.getElementById('new-category').value;
                const price = parseFloat(document.getElementById('new-price').value);
                const stock = parseInt(document.getElementById('new-stock').value);
                const desc = document.getElementById('new-desc').value;
                const fileInput = document.getElementById('new-image-file');
                const imagesStr = document.getElementById('new-images').value;
                const urlImages = imagesStr.split(',').map(s => s.trim()).filter(s => s);
                
                const processForm = (base64Img) => {
                    const finalImages = base64Img ? [base64Img, ...urlImages] : urlImages;
                    const products = getState('products', []);
                    if (editId) {
                        const idx = products.findIndex(p => p.id === editId);
                        if (idx !== -1) {
                            products[idx] = { ...products[idx], name, category, price, stock, description: desc };
                            if (finalImages.length > 0) products[idx].images = finalImages;
                            alert('Product updated successfully!');
                        }
                    } else {
                        products.push({
                            id: (products.length + 1).toString() + Math.floor(Math.random()*100),
                            name, category, price, stock, description: desc, images: finalImages.length > 0 ? finalImages : ['https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80']
                        });
                        alert('Product added successfully!');
                    }
                    setState('products', products);
                    router();
                };

                if (fileInput.files && fileInput.files[0]) {
                    const reader = new FileReader();
                    reader.onload = function(event) {
                        const img = new Image();
                        img.onload = function() {
                            const canvas = document.createElement('canvas');
                            const MAX_WIDTH = 600;
                            const MAX_HEIGHT = 600;
                            let width = img.width;
                            let height = img.height;

                            if (width > height) {
                                if (width > MAX_WIDTH) { height *= MAX_WIDTH / width; width = MAX_WIDTH; }
                            } else {
                                if (height > MAX_HEIGHT) { width *= MAX_HEIGHT / height; height = MAX_HEIGHT; }
                            }
                            canvas.width = width;
                            canvas.height = height;
                            const ctx = canvas.getContext('2d');
                            ctx.drawImage(img, 0, 0, width, height);
                            const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
                            processForm(dataUrl);
                        }
                        img.src = event.target.result;
                    }
                    reader.readAsDataURL(fileInput.files[0]);
                } else {
                    processForm(null);
                }
            });
        }

        document.querySelectorAll('.update-product-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                const p = getState('products', []).find(prod => prod.id === id);
                if (p) {
                    document.getElementById('edit-product-id').value = p.id;
                    document.getElementById('new-name').value = p.name;
                    document.getElementById('new-category').value = p.category;
                    document.getElementById('new-price').value = p.price;
                    document.getElementById('new-stock').value = p.stock;
                    document.getElementById('new-desc').value = p.description || '';
                    document.getElementById('new-images').value = (p.images || []).join(', ');
                    document.querySelector('#add-product-form button[type="submit"]').textContent = 'Update Product';
                    window.scrollTo(0, 0);
                }
            });
        });

        document.querySelectorAll('.delete-product-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                let products = getState('products', []);
                products = products.filter(p => p.id !== id);
                setState('products', products);
                router();
            });
        });
    }

    if (hash === '#admin-orders') {
        document.querySelectorAll('.status-select').forEach(select => {
            select.addEventListener('change', (e) => {
                const id = e.target.getAttribute('data-id');
                const newStatus = e.target.value;
                const orders = getState('orders', []);
                const order = orders.find(o => o.id === id);
                if(order) {
                    order.status = newStatus;
                    setState('orders', orders);
                }
            });
        });

        document.querySelectorAll('.delete-order-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                if(confirm('Are you sure you want to delete this order?')) {
                    const id = e.target.getAttribute('data-id');
                    let orders = getState('orders', []);
                    orders = orders.filter(o => o.id !== id);
                    setState('orders', orders);
                    router();
                }
            });
        });
    }

    if (hash === '#admin') {
        const availForm = document.getElementById('admin-availability-form');
        if (availForm) {
            availForm.addEventListener('submit', (e) => {
                e.preventDefault();
                setState('admin_availability', document.getElementById('availability-input').value);
                alert('Availability updated!');
            });
        }
    }

    if (hash === '#admin-services') {
        const serviceForm = document.getElementById('admin-add-service-form-page');
        if (serviceForm) {
            serviceForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const editId = document.getElementById('edit-service-id').value;
                const preset = document.getElementById('service-preset-page').value;
                const custom = document.getElementById('service-name-custom-page').value;
                const finalName = custom.trim() !== '' ? custom : preset;
                const price = parseFloat(document.getElementById('service-price-page').value);
                
                const products = getState('products', []);
                
                if (editId) {
                    const idx = products.findIndex(p => p.id === editId);
                    if(idx !== -1) {
                        products[idx].name = finalName;
                        products[idx].price = price;
                        alert('Service updated successfully!');
                    }
                } else {
                    products.push({
                        id: 'SRV-' + Math.floor(Math.random()*10000),
                        name: finalName,
                        category: 'Services',
                        price: price,
                        stock: 999,
                        description: 'Professional Service',
                        images: ['https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80']
                    });
                    alert('Service published to catalog!');
                }
                setState('products', products);
                router();
            });
        }

        document.querySelectorAll('.edit-srv-btn-page').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                const s = getState('products', []).find(prod => prod.id === id);
                if (s) {
                    document.getElementById('edit-service-id').value = s.id;
                    document.getElementById('service-preset-page').value = 'Custom';
                    document.getElementById('service-name-custom-page').value = s.name;
                    document.getElementById('service-price-page').value = s.price;
                    document.querySelector('#admin-add-service-form-page button[type="submit"]').textContent = 'Update Service';
                    window.scrollTo(0, 0);
                }
            });
        });

        document.querySelectorAll('.del-srv-btn-page').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const id = e.target.getAttribute('data-id');
                let products = getState('products', []);
                products = products.filter(p => p.id !== id);
                setState('products', products);
                router();
            });
        });
    }

    if (hash === '#contact') {
        const form = document.getElementById('contact-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('contact-name').value;
                const email = document.getElementById('contact-email').value;
                const phone = document.getElementById('contact-phone').value;
                const body = document.getElementById('contact-body').value;
                
                const messages = getState('messages', []);
                messages.push({
                    id: 'MSG-' + Math.floor(Math.random() * 100000),
                    fromName: name,
                    fromEmail: email,
                    phone: phone,
                    body: body,
                    timestamp: new Date().toLocaleString()
                });
                setState('messages', messages);
                
                alert('Enquiry sent! The admin will contact you on your phone number shortly.');
                window.location.hash = '#home';
            });
        }
    }

    if (hash === '#login') {
        const loginForm = document.getElementById('login-form');
        if(loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = document.getElementById('login-email').value;
                const password = document.getElementById('login-password').value;
                const errorMsg = document.getElementById('login-error-msg');
                errorMsg.style.display = 'none';
                
                if (email === 'adminap05@gmail.com') {
                    if (password === 'admin2905') {
                        loginUser({ email: 'adminap05@gmail.com', name: 'Admin', isAdmin: true });
                        return;
                    } else {
                        errorMsg.textContent = 'Wrong password!';
                        errorMsg.style.display = 'block';
                        return;
                    }
                }

                const users = getState('users', []);
                const userObj = users.find(u => u.email === email);
                if (userObj) {
                    if (userObj.password === password) {
                        loginUser({ email: userObj.email, name: userObj.name, isAdmin: false });
                    } else {
                        errorMsg.textContent = 'Wrong password!';
                        errorMsg.style.display = 'block';
                    }
                } else {
                    errorMsg.textContent = 'Account not found.';
                    errorMsg.style.display = 'block';
                }
            });
        }
    }

    if (hash === '#signup') {
        const signupForm = document.getElementById('signup-form');
        if(signupForm) {
            signupForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('signup-name').value;
                const email = document.getElementById('signup-email').value;
                const password = document.getElementById('signup-password').value;
                const errorMsg = document.getElementById('signup-error-msg');
                errorMsg.style.display = 'none';
                
                const users = getState('users', []);
                if (email === 'adminap05@gmail.com') {
                    errorMsg.textContent = 'This email is reserved for system administrators.';
                    errorMsg.style.display = 'block';
                    return;
                }
                if(users.find(u => u.email === email)) {
                    errorMsg.textContent = 'This email is already registered! Please log in instead.';
                    errorMsg.style.display = 'block';
                    return;
                }
                const uniqueId = 'USR-' + Math.random().toString(36).substr(2, 9).toUpperCase();
                users.push({ id: uniqueId, name, email, password });
                setState('users', users);
                alert('Account created successfully! Please login.');
                window.location.hash = '#login';
            });
        }
    }

    if (hash === '#admin-messages') {
        document.querySelectorAll('.admin-reply-form').forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const id = form.getAttribute('data-id');
                const replyText = form.querySelector('textarea').value;
                
                const messages = getState('messages', []);
                const msgIndex = messages.findIndex(m => m.id === id);
                if (msgIndex !== -1) {
                    messages[msgIndex].adminReply = replyText;
                    setState('messages', messages);
                    alert('Reply sent successfully!');
                    router();
                }
            });
        });
    }
}

// Boot
window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', () => {
    initData();
    router();
});
