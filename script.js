// Global Variables
let products = [];
let wishlist = [];
let currentPage = 'home';

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadSampleProducts();
    setupEventListeners();
    showPage('home');
});

// Initialize App
function initializeApp() {
    // Load from localStorage
    const savedProducts = localStorage.getItem('products');
    const savedWishlist = localStorage.getItem('wishlist');
    const savedDarkMode = localStorage.getItem('darkMode');
    
    if (savedProducts) {
        products = JSON.parse(savedProducts);
    }
    
    if (savedWishlist) {
        wishlist = JSON.parse(savedWishlist);
        updateWishlistCount();
    }
    
    if (savedDarkMode === 'true') {
        document.body.classList.add('dark-mode');
        updateDarkModeIcon();
    }
}

// Load Sample Products
function loadSampleProducts() {
    if (products.length === 0) {
        products = [
            {
                id: 1,
                name: 'Keripik Pisang Premium',
                price: 25000,
                category: 'makanan',
                description: 'Keripik pisang renyah dengan rasa original, dibuat dari pisang pilihan tanpa pengawet.',
                image: 'https://picsum.photos/seed/keripik/300/200',
                phone: '628123456789'
            },
            {
                id: 2,
                name: 'Madu Murni Hutan',
                price: 85000,
                category: 'minuman',
                description: 'Madu alami dari hutan, bebas pestisida dan kandungan gula tambahan.',
                image: 'https://picsum.photos/seed/madu/300/200',
                phone: '628234567890'
            },
            {
                id: 3,
                name: 'Tas Tenun Etnik',
                price: 150000,
                category: 'fashion',
                description: 'Tas handmade dengan motif tenun tradisional, unik dan berkualitas tinggi.',
                image: 'https://picsum.photos/seed/tas/300/200',
                phone: '628345678901'
            },
            {
                id: 4,
                name: 'Kerajinan Kayu Miniatur',
                price: 75000,
                category: 'kerajinan',
                description: 'Miniatur kendaraan dari kayu jati, pengerjaan halus dan detail.',
                image: 'https://picsum.photos/seed/kayu/300/200',
                phone: '628456789012'
            },
            {
                id: 5,
                name: 'Kopi Arabika Lokal',
                price: 45000,
                category: 'minuman',
                description: 'Kopi arabika roasted fresh dari perkebunan lokal, cita rasa yang khas.',
                image: 'https://picsum.photos/seed/kopi/300/200',
                phone: '628567890123'
            },
            {
                id: 6,
                name: 'Dodol Garut Original',
                price: 35000,
                category: 'makanan',
                description: 'Dodol garut legendaris dengan rasa manis yang pas dan tekstur kenyal.',
                image: 'https://picsum.photos/seed/dodol/300/200',
                phone: '628678901234'
            }
        ];
        saveProducts();
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetPage = this.getAttribute('href').substring(1);
            showPage(targetPage);
        });
    });

    // Mobile menu toggle
    document.querySelector('.nav-toggle').addEventListener('click', function() {
        document.querySelector('.nav-menu').classList.toggle('active');
    });

    // Dark mode toggle
    document.getElementById('darkModeToggle').addEventListener('click', toggleDarkMode);

    // Wishlist toggle
    document.getElementById('wishlistToggle').addEventListener('click', function() {
        showWishlistModal();
    });

    // Add product form
    document.getElementById('addProductForm').addEventListener('submit', handleAddProduct);

    // HPP calculator form
    document.getElementById('hppForm').addEventListener('submit', handleHppCalculation);
    document.getElementById('resetHpp').addEventListener('click', resetHppForm);

    // Search and filters
    document.getElementById('searchInput').addEventListener('input', filterProducts);
    document.getElementById('categoryFilter').addEventListener('change', filterProducts);
    document.getElementById('sortFilter').addEventListener('change', filterProducts);

    // Close modal on outside click
    document.getElementById('wishlistModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeWishlistModal();
        }
    });
}

// Page Navigation
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageId;

        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${pageId}`) {
                link.classList.add('active');
            }
        });

        // Load page-specific content
        switch(pageId) {
            case 'home':
                loadFeaturedProducts();
                break;
            case 'products':
                loadAllProducts();
                break;
        }
    }

    // Close mobile menu
    document.querySelector('.nav-menu').classList.remove('active');
}

// Load Featured Products
function loadFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    const featuredProducts = products.slice(0, 3);
    
    container.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
}

// Load All Products
function loadAllProducts() {
    const container = document.getElementById('allProducts');
    const filteredProducts = getFilteredProducts();
    
    if (filteredProducts.length === 0) {
        container.innerHTML = '<p style="text-align: center; grid-column: 1/-1;">Tidak ada produk yang ditemukan.</p>';
        return;
    }
    
    container.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
}

// Create Product Card
function createProductCard(product) {
    const isInWishlist = wishlist.some(item => item.id === product.id);
    
    return `
        <div class="product-card" onclick="showProductDetail(${product.id})">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">${formatCurrency(product.price)}</p>
                <span class="product-category">${getCategoryLabel(product.category)}</span>
                <p class="product-description">${product.description}</p>
                <div class="product-actions">
                    <button class="wishlist-icon ${isInWishlist ? 'active' : ''}" 
                            onclick="toggleWishlist(event, ${product.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Show Product Detail
function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const container = document.getElementById('productDetailContent');
    container.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-detail-image">
        <div class="product-detail-info">
            <h2>${product.name}</h2>
            <p class="product-detail-price">${formatCurrency(product.price)}</p>
            <span class="product-category">${getCategoryLabel(product.category)}</span>
            <p class="product-detail-description">${product.description}</p>
            <a href="https://wa.me/${product.phone}?text=Halo, saya tertarik dengan produk ${product.name}" 
               target="_blank" class="contact-btn">
                <i class="fab fa-whatsapp"></i> Hubungi Penjual
            </a>
        </div>
    `;

    showPage('product-detail');
}

// Filter Products
function filterProducts() {
    loadAllProducts();
}

function getFilteredProducts() {
    let filtered = [...products];
    
    // Search filter
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    if (searchTerm) {
        filtered = filtered.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
    }
    
    // Category filter
    const category = document.getElementById('categoryFilter').value;
    if (category) {
        filtered = filtered.filter(product => product.category === category);
    }
    
    // Sort filter
    const sortBy = document.getElementById('sortFilter').value;
    switch(sortBy) {
        case 'price-asc':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'name-asc':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }
    
    return filtered;
}

// Handle Add Product
function handleAddProduct(e) {
    e.preventDefault();
    
    const newProduct = {
        id: Date.now(),
        name: document.getElementById('productName').value,
        price: parseInt(document.getElementById('productPrice').value),
        category: document.getElementById('productCategory').value,
        description: document.getElementById('productDescription').value,
        image: document.getElementById('productImage').value || `https://picsum.photos/seed/${Date.now()}/300/200`,
        phone: document.getElementById('productPhone').value
    };
    
    products.push(newProduct);
    saveProducts();
    
    // Reset form
    document.getElementById('addProductForm').reset();
    
    // Show notification
    showNotification('Produk berhasil ditambahkan!');
    
    // Redirect to products page
    showPage('products');
}

// Handle HPP Calculation
function handleHppCalculation(e) {
    e.preventDefault();
    
    const rawMaterialCost = parseFloat(document.getElementById('rawMaterialCost').value) || 0;
    const laborCost = parseFloat(document.getElementById('laborCost').value) || 0;
    const operationalCost = parseFloat(document.getElementById('operationalCost').value) || 0;
    const productionQuantity = parseFloat(document.getElementById('productionQuantity').value) || 1;
    const profitMargin = parseFloat(document.getElementById('profitMargin').value) || 0;
    
    // Calculations
    const totalCost = rawMaterialCost + laborCost + operationalCost;
    const hppPerProduct = totalCost / productionQuantity;
    const recommendedPrice = hppPerProduct + (hppPerProduct * profitMargin / 100);
    
    // Display results
    document.getElementById('totalCost').textContent = formatCurrency(totalCost);
    document.getElementById('hppPerProduct').textContent = formatCurrency(hppPerProduct);
    document.getElementById('recommendedPrice').textContent = formatCurrency(recommendedPrice);
    
    // Show result section
    document.getElementById('hppResult').style.display = 'block';
    
    // Scroll to result
    document.getElementById('hppResult').scrollIntoView({ behavior: 'smooth' });
}

// Reset HPP Form
function resetHppForm() {
    document.getElementById('hppForm').reset();
    document.getElementById('hppResult').style.display = 'none';
}

// Wishlist Functions
function toggleWishlist(event, productId) {
    event.stopPropagation();
    
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const index = wishlist.findIndex(item => item.id === productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        showNotification('Produk dihapus dari wishlist');
    } else {
        wishlist.push(product);
        showNotification('Produk ditambahkan ke wishlist');
    }
    
    saveWishlist();
    updateWishlistCount();
    
    // Refresh current view
    if (currentPage === 'home') {
        loadFeaturedProducts();
    } else if (currentPage === 'products') {
        loadAllProducts();
    }
}

function updateWishlistCount() {
    document.querySelector('.wishlist-count').textContent = wishlist.length;
}

function showWishlistModal() {
    const modal = document.getElementById('wishlistModal');
    const container = document.getElementById('wishlistItems');
    
    if (wishlist.length === 0) {
        container.innerHTML = '<p style="text-align: center;">Wishlist Anda kosong.</p>';
    } else {
        container.innerHTML = wishlist.map(product => `
            <div class="product-card" style="margin-bottom: 1rem;">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-price">${formatCurrency(product.price)}</p>
                    <button class="wishlist-icon active" onclick="toggleWishlist(event, ${product.id})">
                        <i class="fas fa-heart"></i> Hapus
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    modal.classList.add('show');
}

function closeWishlistModal() {
    document.getElementById('wishlistModal').classList.remove('show');
}

// Dark Mode
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    updateDarkModeIcon();
}

function updateDarkModeIcon() {
    const icon = document.querySelector('#darkModeToggle i');
    if (document.body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// Notification
function showNotification(message) {
    const notification = document.getElementById('notification');
    document.getElementById('notificationText').textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Utility Functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
}

function getCategoryLabel(category) {
    const labels = {
        'makanan': 'Makanan',
        'minuman': 'Minuman',
        'fashion': 'Fashion',
        'kerajinan': 'Kerajinan',
        'lainnya': 'Lainnya'
    };
    return labels[category] || category;
}

// Storage Functions
function saveProducts() {
    localStorage.setItem('products', JSON.stringify(products));
}

function saveWishlist() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}
