// Vendor Dashboard Script
let isOpen = true;
let currentFilter = 'all';
const foodImages = {
    'Nyama Choma': '../nyama choma.jpeg',
    'Samosa': '../samosa.jpeg',
    'Smocha': '../smocha.jpeg',
    'Mandazi': '../mandazi.jpeg',
    'Mutura': '../mutura.jpeg',
    'Smokies': '../smokies.jpeg',
    'Chapati': '../chapati.jpeg',
    'Mahindi Choma': '../mahindi choma.jpeg',
    'Mayai': '../mayai.jpeg',
    'Bhajia': '../bhajia.jpeg',
    'Chips Mwitu': '../chips mwitu.jpeg'
};

let menuItems = [
    { id: 1, name: 'Nyama Choma', description: 'Grilled goat meat', price: 500, category: 'Grilled', tags: ['Halal'] },
    { id: 2, name: 'Samosa', description: 'Crispy fried pastry', price: 20, category: 'Fried', tags: ['Vegetarian'] },
    { id: 3, name: 'Smocha', description: 'Sausage wrapped in chapati', price: 150, category: 'Grilled', tags: [] },
    { id: 4, name: 'Mandazi', description: 'Sweet fried dough', price: 10, category: 'Baked', tags: ['Vegetarian'] }
];
let allOrders = [];

document.addEventListener('DOMContentLoaded', function() {
    loadOrdersFromStorage();
    animateNumbers();
    loadRecentOrders();
    displayOrders();
    displayMenu();
    loadReviews();
    loadBusinessStatus();
    
    // Check for new orders every 3 seconds
    setInterval(() => {
        loadOrdersFromStorage();
        loadRecentOrders();
        displayOrders();
    }, 3000);
    
    // Check for new reviews every 30 seconds (less frequent to avoid disorienting readers)
    setInterval(() => {
        loadReviews();
    }, 30000);
});

function loadOrdersFromStorage() {
    allOrders = JSON.parse(localStorage.getItem('vendor_orders') || '[]');
}

function animateNumbers() {
    animateCounter('todayOrders', 0, 12, 1000);
    animateCounter('todayRevenue', 0, 8500, 1000, 'KSh ');
    animateCounter('pendingOrders', 0, 3, 1000);
    animateCounter('rating', 0, 4.8, 1000, '', 1);
    
    // Reviews section stats
    setTimeout(() => {
        animateCounter('overallRating', 0, 4.8, 1000, '', 1);
        animateCounter('foodQualityRating', 0, 4.9, 1000, '', 1);
        animateCounter('hygieneRating', 0, 4.8, 1000, '', 1);
        animateCounter('serviceRating', 0, 4.7, 1000, '', 1);
    }, 100);
}

function animateCounter(id, start, end, duration, prefix = '', decimals = 0) {
    const element = document.querySelector(`#${id} .stat-number`);
    if (!element) return;
    
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = prefix + current.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }, 16);
}

function loadBusinessStatus() {
    const savedStatus = localStorage.getItem('vendor_business_open');
    if (savedStatus !== null) {
        isOpen = savedStatus === 'true';
        document.getElementById('statusText').textContent = isOpen ? 'Close Business' : 'Open Business';
        const banner = document.getElementById('closedBanner');
        if (!isOpen) {
            banner.classList.add('active');
        }
    }
}

function showSection(section) {
    document.querySelectorAll('.section-content').forEach(s => s.classList.remove('active'));
    document.getElementById(section).classList.add('active');
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    event.target.classList.add('active');
}

function toggleBusinessStatus() {
    isOpen = !isOpen;
    localStorage.setItem('vendor_business_open', isOpen);
    document.getElementById('statusText').textContent = isOpen ? 'Close Business' : 'Open Business';
    const banner = document.getElementById('closedBanner');
    if (isOpen) {
        banner.classList.remove('active');
    } else {
        banner.classList.add('active');
    }
}

function dismissBanner() {
    document.getElementById('closedBanner').classList.remove('active');
}

function loadRecentOrders() {
    const recentOrders = document.getElementById('recentOrders');
    const orders = allOrders.slice(0, 3);
    recentOrders.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="d-flex justify-content-between align-items-start">
                <div>
                    <h6>Order #${order.id} - ${order.customer}</h6>
                    <p class="mb-1 text-muted">${order.items}</p>
                    <small class="text-muted">${order.time}</small>
                </div>
                <div class="text-end">
                    <h5 class="mb-2">KSh ${order.amount}</h5>
                    <span class="badge bg-${getStatusColor(order.status)}">${order.status.toUpperCase()}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function displayOrders() {
    const ordersList = document.getElementById('ordersList');
    let filteredOrders = currentFilter === 'all' ? allOrders : allOrders.filter(o => o.status === currentFilter);
    
    ordersList.innerHTML = filteredOrders.map(order => `
        <div class="order-card">
            <div class="row align-items-center">
                <div class="col-md-6">
                    <h5>Order #${order.id}</h5>
                    <p class="mb-1"><strong>Customer:</strong> ${order.customer}</p>
                    <p class="mb-1"><strong>Items:</strong> ${order.items}</p>
                    <small class="text-muted">${order.time}</small>
                </div>
                <div class="col-md-3 text-center">
                    <h4 class="mb-2">KSh ${order.amount}</h4>
                    <span class="badge bg-${getStatusColor(order.status)}">${order.status.toUpperCase()}</span>
                </div>
                <div class="col-md-3">
                    ${getStatusButtons(order)}
                </div>
            </div>
        </div>
    `).join('');
}

function getStatusButtons(order) {
    if (order.status === 'pending') return `<button class="btn btn-success w-100 mb-2" onclick="updateOrderStatus(${order.id}, 'confirmed')">Confirm</button>`;
    if (order.status === 'confirmed') return `<button class="btn btn-black w-100" onclick="updateOrderStatus(${order.id}, 'ready')">Mark Ready</button>`;
    if (order.status === 'ready') return `<button class="btn btn-black w-100" onclick="updateOrderStatus(${order.id}, 'completed')">Complete</button>`;
    return '<span class="text-success">Completed</span>';
}

function getStatusColor(status) {
    const colors = { 'pending': 'warning', 'confirmed': 'info', 'ready': 'success', 'completed': 'secondary' };
    return colors[status] || 'secondary';
}

function updateOrderStatus(orderId, newStatus) {
    const order = allOrders.find(o => o.id === orderId);
    if (order) {
        order.status = newStatus;
        
        // Update in localStorage for both vendor and customer
        localStorage.setItem('vendor_orders', JSON.stringify(allOrders));
        
        const customerOrders = JSON.parse(localStorage.getItem('customer_orders') || '[]');
        const customerOrder = customerOrders.find(o => o.id === orderId);
        if (customerOrder) {
            customerOrder.status = newStatus;
            localStorage.setItem('customer_orders', JSON.stringify(customerOrders));
        }
        
        displayOrders();
        loadRecentOrders();
    }
}

function filterOrders(status) {
    currentFilter = status;
    displayOrders();
}

function displayMenu() {
    const menuList = document.getElementById('menuList');
    if (!menuList) return;
    
    if (menuItems.length === 0) {
        menuList.innerHTML = '<div class="menu-card"><p class="text-muted text-center mb-0">No menu items yet. Click "Add Menu Item" to get started.</p></div>';
        return;
    }
    
    menuList.innerHTML = menuItems.map(item => `
        <div class="menu-card">
            <div class="row align-items-center">
                <div class="col-md-2">
                    <img src="${foodImages[item.name] || '../images.jpeg'}" alt="${item.name}" 
                         style="width: 100%; height: 100px; object-fit: cover; border-radius: 8px;" loading="lazy">
                </div>
                <div class="col-md-6">
                    <h5>${item.name}</h5>
                    <p class="mb-1 text-muted">${item.description}</p>
                    <span class="badge bg-secondary">${item.category}</span>
                    ${item.tags.map(tag => `<span class="badge bg-success ms-1">${tag}</span>`).join('')}
                </div>
                <div class="col-md-2 text-center">
                    <h4 class="mb-0">KSh ${item.price}</h4>
                </div>
                <div class="col-md-2 text-end">
                    <button class="btn btn-sm btn-danger w-100" onclick="deleteMenuItem(${item.id})">Delete</button>
                </div>
            </div>
        </div>
    `).join('');
}

function saveMenuItem() {
    const name = document.getElementById('itemName').value;
    const description = document.getElementById('itemDescription').value;
    const price = document.getElementById('itemPrice').value;
    
    if (name && description && price) {
        menuItems.push({ id: menuItems.length + 1, name, description, price, category: 'Other', tags: [] });
        displayMenu();
        bootstrap.Modal.getInstance(document.getElementById('addMenuModal')).hide();
        document.getElementById('itemName').value = '';
        document.getElementById('itemDescription').value = '';
        document.getElementById('itemPrice').value = '';
    }
}

function deleteMenuItem(id) {
    if (confirm('Delete this item?')) {
        menuItems = menuItems.filter(item => item.id !== id);
        displayMenu();
    }
}

function loadReviews() {
    const customerReviews = JSON.parse(localStorage.getItem('vendor_reviews') || '[]');
    
    const sampleReviews = [
        { customer: 'Mary Wanjiku', rating: 5, comment: 'Best nyama choma in town!', time: '2024-01-14' },
        { customer: 'Peter Omondi', rating: 4, comment: 'Good food and very hygienic.', time: '2024-01-13' },
        { customer: 'Sarah Njeri', rating: 5, comment: 'Amazing service! Very friendly staff.', time: '2024-01-12' }
    ];
    
    const allReviews = [...customerReviews, ...sampleReviews];
    
    const reviewsList = document.getElementById('reviewsList');
    
    if (allReviews.length === 0) {
        reviewsList.innerHTML = '<div class="review-card"><p class="text-muted text-center mb-0">No reviews yet</p></div>';
        return;
    }
    
    reviewsList.innerHTML = allReviews.map((review, index) => `
        <div class="review-card" style="animation: slideIn 0.5s ease ${index * 0.1}s both;">
            <div class="d-flex justify-content-between align-items-start mb-3">
                <div>
                    <h6 class="mb-1">
                        ${review.customer}
                        <span class="badge bg-success ms-2" style="font-size: 0.7rem;">
                            <i class="fas fa-check-circle"></i> Verified
                        </span>
                    </h6>
                    <small class="text-muted"><i class="far fa-clock"></i> ${review.time}</small>
                </div>
                <div class="text-end">
                    <div class="text-warning mb-1" style="font-size: 1.2rem;">${'⭐'.repeat(review.rating)}</div>
                    <small class="text-muted"><strong>${review.rating}.0</strong>/5.0</small>
                </div>
            </div>
            <p class="mb-0" style="line-height: 1.6;">
                <i class="fas fa-quote-left text-muted me-2"></i>
                ${review.comment}
                <i class="fas fa-quote-right text-muted ms-2"></i>
            </p>
        </div>
    `).join('');
    
    // Add animation styles
    if (!document.getElementById('reviewAnimationStyle')) {
        const style = document.createElement('style');
        style.id = 'reviewAnimationStyle';
        style.textContent = `
            @keyframes slideIn {
                from { opacity: 0; transform: translateX(-20px); }
                to { opacity: 1; transform: translateX(0); }
            }
        `;
        document.head.appendChild(style);
    }
}
