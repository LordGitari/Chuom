const API_BASE = 'http://192.168.0.14:8000/api';
let currentCart = [];
let selectedVendor = null;

// Load page data
document.addEventListener('DOMContentLoaded', function() {
    loadFeaturedVendor();
    loadVendors();
    loadOrderHistory();
    
    // Check for ready orders every 5 seconds
    setInterval(() => {
        const orders = JSON.parse(localStorage.getItem('customer_orders') || '[]');
        checkForReadyOrders(orders);
    }, 5000);
});

function loadFeaturedVendor() {
    const isVendorOpen = localStorage.getItem('vendor_business_open') !== 'false';
    const featuredVendor = document.getElementById('featuredVendor');
    
    featuredVendor.innerHTML = `
        <div class="order-card" style="cursor: pointer; transition: all 0.3s;" 
             onmouseover="this.style.transform='translateY(-3px)'; this.style.boxShadow='0 4px 12px rgba(0,0,0,0.15)'"
             onmouseout="this.style.transform=''; this.style.boxShadow=''">
            <div class="d-flex justify-content-between align-items-start">
                <div>
                    <h5 class="mb-2">Mama Njeri's Kitchen</h5>
                    <p class="text-muted mb-2">Nairobi CBD • Authentic Kenyan Street Food</p>
                    <div>
                        <span class="badge ${isVendorOpen ? 'bg-success' : 'bg-danger'} me-2">
                            ${isVendorOpen ? 'Open Now' : 'Closed for the day'}
                        </span>
                        <span class="text-warning">⭐ 4.8/5.0</span>
                        <span class="text-muted ms-2">(127 reviews)</span>
                    </div>
                </div>
                <div class="text-end">
                    <button class="btn btn-black" onclick="selectVendor(1, 'Mama Njeris Kitchen', ${isVendorOpen})">
                        View Menu
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Load vendors for selection
function loadVendors() {
    const isVendorOpen = localStorage.getItem('vendor_business_open') !== 'false';
    
    const vendors = [
        { id: 1, name: "Mama Njeri's Kitchen", address: 'Nairobi CBD', rating: 4.8, isOpen: isVendorOpen }
    ];
    
    const vendorList = document.getElementById('vendorList');
    vendorList.innerHTML = vendors.map(vendor => `
        <div class="col-md-6 mb-3">
            <div class="vendor-select-card" onclick="selectVendor(${vendor.id}, '${vendor.name}', ${vendor.isOpen})">
                <h6>${vendor.name}</h6>
                <small class="text-muted">${vendor.address}</small>
                <div class="mt-2">
                    <span class="badge ${vendor.isOpen ? 'bg-success' : 'bg-danger'}">
                        ${vendor.isOpen ? 'Open' : 'Closed for the day'}
                    </span>
                    <span class="ms-2">⭐ ${vendor.rating}/5.0</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Select vendor and load menu
function selectVendor(vendorId, vendorName, isOpen) {
    if (!isOpen) {
        alert('This vendor is closed for the day. Please try again later.');
        return;
    }
    
    selectedVendor = { id: vendorId, name: vendorName };
    
    const menuItems = [
        { id: 1, name: 'Nyama Choma', description: 'Grilled goat meat', price: 500, image: '../nyama choma.jpeg' },
        { id: 2, name: 'Samosa', description: 'Crispy fried pastry', price: 20, image: '../samosa.jpeg' },
        { id: 3, name: 'Smocha', description: 'Sausage wrapped in chapati', price: 150, image: '../smocha.jpeg' },
        { id: 4, name: 'Mandazi', description: 'Sweet fried dough', price: 10, image: '../mandazi.jpeg' }
    ];
    
    document.getElementById('menuModalTitle').textContent = `${vendorName} - Menu`;
    
    const menuItemsContainer = document.getElementById('menuItems');
    menuItemsContainer.innerHTML = menuItems.map(item => `
        <div class="menu-item">
            <div class="d-flex align-items-center gap-3">
                <img src="${item.image}" alt="${item.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px;" loading="lazy">
                <div class="flex-grow-1">
                    <strong>${item.name}</strong>
                    <p class="mb-0 text-muted small">${item.description}</p>
                </div>
                <div class="text-end">
                    <div class="mb-2"><strong>KSh ${item.price}</strong></div>
                    <input type="number" class="form-control form-control-sm" 
                           style="width: 70px;" min="0" value="0" 
                           id="qty-${item.id}" data-item='${JSON.stringify(item)}'>
                </div>
            </div>
        </div>
    `).join('');
    
    bootstrap.Modal.getInstance(document.getElementById('vendorModal')).hide();
    new bootstrap.Modal(document.getElementById('menuModal')).show();
}

// Add items to cart
function addToCart() {
    const menuItems = document.querySelectorAll('[id^="qty-"]');
    let itemsAdded = false;
    
    menuItems.forEach(input => {
        const qty = parseInt(input.value);
        if (qty > 0) {
            const item = JSON.parse(input.dataset.item);
            currentCart.push({
                ...item,
                quantity: qty,
                vendor: selectedVendor
            });
            itemsAdded = true;
        }
    });
    
    if (itemsAdded) {
        updateCartDisplay();
        bootstrap.Modal.getInstance(document.getElementById('menuModal')).hide();
    } else {
        alert('Please select at least one item');
    }
}

// Update cart display
function updateCartDisplay() {
    const currentOrder = document.getElementById('currentOrder');
    const orderTotal = document.getElementById('orderTotal');
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    
    if (currentCart.length === 0) {
        currentOrder.innerHTML = '<p class="text-muted text-center">No items in cart</p>';
        orderTotal.textContent = 'KSh 0';
        placeOrderBtn.disabled = true;
        return;
    }
    
    let total = 0;
    currentOrder.innerHTML = currentCart.map((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        return `
            <div class="d-flex justify-content-between align-items-center mb-2">
                <div>
                    <small><strong>${item.name}</strong></small><br>
                    <small class="text-muted">x${item.quantity} @ KSh ${item.price}</small>
                </div>
                <div class="text-end">
                    <div>KSh ${itemTotal}</div>
                    <button class="btn btn-sm btn-danger" onclick="removeFromCart(${index})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    orderTotal.textContent = `KSh ${total}`;
    placeOrderBtn.disabled = false;
}

// Remove item from cart
function removeFromCart(index) {
    currentCart.splice(index, 1);
    updateCartDisplay();
}

// Place order
function placeOrder() {
    if (currentCart.length === 0) return;
    
    const pickupTime = document.getElementById('pickupTime').value;
    const total = currentCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Show payment modal
    document.getElementById('paymentAmount').textContent = total;
    new bootstrap.Modal(document.getElementById('paymentModal')).show();
}

let currentPaymentData = null;

async function processPayment(method) {
    const total = currentCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const pickupTime = document.getElementById('pickupTime').value;
    const vendorName = currentCart[0].vendor.name;
    
    if (method === 'mpesa') {
        const phone = prompt('Enter M-Pesa phone number (254XXXXXXXXX):\n\nSafaricom Test Numbers:\n• 254708374149\n• 254711111111\n• 254722222222\n\nYou can also use your own number!');
        if (!phone) return;
        
        currentPaymentData = { phone, total, pickupTime, vendorName };
        await sendSTKPush(phone, total, vendorName, pickupTime);
    } else {
        completeOrder(total, pickupTime, method === 'cash' ? 'Cash on Pickup' : 'Card');
    }
}

async function sendSTKPush(phone, total, vendorName, pickupTime) {
    document.getElementById('paymentOptions').style.display = 'none';
    document.getElementById('stkPush').style.display = 'block';
    document.getElementById('stkPush').innerHTML = `
        <div class="text-center">
            <div class="spinner-border text-success mb-3" role="status"></div>
            <p><strong>Sending payment request...</strong></p>
            <p class="text-muted">Pay KSh ${total} to ${vendorName}</p>
        </div>
    `;
    
    try {
        console.log('Sending STK Push request...');
        const response = await fetch('http://192.168.0.14:8000/api/mpesa/stk-push/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                phone: phone,
                amount: total,
                account_reference: `Order${Date.now()}`,
                vendor_name: vendorName
            })
        });
        
        console.log('Response status:', response.status);
        const data = await response.json();
        console.log('Response data:', data);
        
        if (data.ResponseCode === '0' || data.ResponseCode === 0) {
            document.getElementById('stkPush').innerHTML = `
                <div class="text-center">
                    <div class="text-success mb-3"><i class="fas fa-mobile-alt fa-3x"></i></div>
                    <h5>Check Your Phone</h5>
                    <p>Enter M-Pesa PIN to pay <strong>KSh ${total}</strong> to <strong>${vendorName}</strong></p>
                    <div class="spinner-border spinner-border-sm text-success" role="status"></div>
                    <p class="text-muted mt-2">Waiting for payment confirmation...</p>
                    <button class="btn btn-outline-danger btn-sm mt-3" onclick="cancelPayment()">Cancel Payment</button>
                </div>
            `;
            
            // Wait 30 seconds for payment
            setTimeout(() => checkPaymentStatus(), 30000);
        } else {
            showPaymentError(data.ResponseDescription || data.errorMessage || 'Payment request failed');
        }
    } catch (error) {
        console.error('Payment error:', error);
        showPaymentError('Backend not running. Using demo mode.');
        setTimeout(() => completeOrder(total, pickupTime, 'M-Pesa (Demo)'), 3000);
    }
}

function checkPaymentStatus() {
    document.getElementById('stkPush').innerHTML = `
        <div class="text-center">
            <div class="text-warning mb-3"><i class="fas fa-exclamation-triangle fa-3x"></i></div>
            <h5>Payment Not Confirmed</h5>
            <p>Did you enter your M-Pesa PIN?</p>
            <div class="d-grid gap-2 mt-3">
                <button class="btn btn-success" onclick="retryPayment()">Resend STK Push</button>
                <button class="btn btn-outline-secondary" onclick="resetPayment()">Choose Another Method</button>
            </div>
        </div>
    `;
}

function retryPayment() {
    if (currentPaymentData) {
        sendSTKPush(currentPaymentData.phone, currentPaymentData.total, currentPaymentData.vendorName, currentPaymentData.pickupTime);
    }
}

function cancelPayment() {
    resetPayment();
}

function resetPayment() {
    document.getElementById('paymentOptions').style.display = 'block';
    document.getElementById('stkPush').style.display = 'none';
    document.getElementById('stkPush').innerHTML = `
        <div class="text-center">
            <div class="spinner-border text-success mb-3" role="status"></div>
            <p>Processing payment...</p>
        </div>
    `;
    currentPaymentData = null;
}

function showPaymentError(message) {
    document.getElementById('stkPush').innerHTML = `
        <div class="text-center">
            <div class="text-danger mb-3"><i class="fas fa-times-circle fa-3x"></i></div>
            <h5>Payment Failed</h5>
            <p>${message}</p>
            <div class="d-grid gap-2 mt-3">
                <button class="btn btn-success" onclick="retryPayment()">Try Again</button>
                <button class="btn btn-outline-secondary" onclick="resetPayment()">Choose Another Method</button>
            </div>
        </div>
    `;
}

function completeOrder(total, pickupTime, paymentMethod) {
    const orderId = Date.now();
    const order = {
        id: orderId,
        vendor: currentCart[0].vendor.name,
        vendorId: currentCart[0].vendor.id,
        customer: 'John Kamau',
        items: currentCart.map(item => `${item.name} x${item.quantity}`).join(', '),
        amount: total,
        status: 'pending',
        time: new Date().toLocaleString(),
        scheduledTime: pickupTime || null,
        paymentMethod: paymentMethod
    };
    
    // Save to localStorage for vendor to see
    const vendorOrders = JSON.parse(localStorage.getItem('vendor_orders') || '[]');
    vendorOrders.unshift(order);
    localStorage.setItem('vendor_orders', JSON.stringify(vendorOrders));
    
    // Save to customer orders
    const customerOrders = JSON.parse(localStorage.getItem('customer_orders') || '[]');
    customerOrders.unshift(order);
    localStorage.setItem('customer_orders', JSON.stringify(customerOrders));
    
    bootstrap.Modal.getInstance(document.getElementById('paymentModal')).hide();
    alert(`Order placed successfully! Payment via ${paymentMethod}`);
    
    currentCart = [];
    currentPaymentData = null;
    updateCartDisplay();
    loadOrderHistory();
    
    // Reset payment modal
    resetPayment();
}

// Load order history
function loadOrderHistory() {
    const orders = JSON.parse(localStorage.getItem('customer_orders') || '[]');
    const orderHistory = document.getElementById('orderHistory');
    
    if (orders.length === 0) {
        orderHistory.innerHTML = '<div class="order-card"><p class="text-muted text-center">No orders yet</p></div>';
        return;
    }
    
    orderHistory.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="d-flex justify-content-between align-items-start mb-3">
                <div>
                    <h6>Order #${order.id}</h6>
                    <small class="text-muted">${order.vendor}</small><br>
                    <small class="text-muted">${order.time}</small>
                    ${order.status === 'ready' ? '<div class="alert alert-success mt-2 mb-0 p-2"><small><strong>Your order is ready for pickup!</strong></small></div>' : ''}
                </div>
                <div class="text-end">
                    <span class="badge badge-${order.status}">${order.status.toUpperCase()}</span>
                    <h5 class="mt-2 mb-0">KSh ${order.amount}</h5>
                    <small class="text-muted">${order.paymentMethod}</small>
                </div>
            </div>
            <p class="mb-0 text-muted"><strong>Items:</strong> ${order.items}</p>
            ${order.scheduledTime ? `
                <div class="alert alert-info mt-2 mb-0 p-2">
                    <small><i class="fas fa-clock"></i> Scheduled: ${order.scheduledTime}</small>
                </div>
            ` : ''}
            ${order.status === 'completed' && !order.reviewed ? `
                <button class="btn btn-outline-dark btn-sm mt-3 w-100" onclick="openReviewModal(${order.id}, '${order.vendor}')">
                    <i class="fas fa-star"></i> Rate & Review
                </button>
            ` : ''}
            ${order.reviewed ? `
                <div class="alert alert-success mt-2 mb-0 p-2">
                    <small><i class="fas fa-check-circle"></i> You reviewed this order</small>
                </div>
            ` : ''}
        </div>
    `).join('');
    
    // Check for ready orders and show notification
    checkForReadyOrders(orders);
}

function checkForReadyOrders(orders) {
    const readyOrders = orders.filter(o => o.status === 'ready' && !o.notified);
    if (readyOrders.length > 0) {
        showNotification(`You have ${readyOrders.length} order(s) ready for pickup!`);
        // Mark as notified
        readyOrders.forEach(o => o.notified = true);
        localStorage.setItem('customer_orders', JSON.stringify(orders));
    }
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = 'position: fixed; top: 80px; right: 20px; background: #28a745; color: white; padding: 20px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.3); z-index: 9999;';
    notification.innerHTML = `<strong>${message}</strong>`;
    document.body.appendChild(notification);
    
    setTimeout(() => notification.remove(), 5000);
}

let currentReviewOrderId = null;

function openReviewModal(orderId, vendorName) {
    currentReviewOrderId = orderId;
    
    const modalHtml = `
        <div class="modal fade" id="reviewModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Rate ${vendorName}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label">Overall Rating</label>
                            <div class="star-rating" id="starRating">
                                <i class="far fa-star" data-rating="1" onclick="setRating(1)"></i>
                                <i class="far fa-star" data-rating="2" onclick="setRating(2)"></i>
                                <i class="far fa-star" data-rating="3" onclick="setRating(3)"></i>
                                <i class="far fa-star" data-rating="4" onclick="setRating(4)"></i>
                                <i class="far fa-star" data-rating="5" onclick="setRating(5)"></i>
                            </div>
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Your Review</label>
                            <textarea class="form-control" id="reviewComment" rows="4" placeholder="Share your experience with this vendor..."></textarea>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-black" onclick="submitReview()">Submit Review</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Remove existing modal if any
    const existingModal = document.getElementById('reviewModal');
    if (existingModal) existingModal.remove();
    
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    
    // Add star rating styles
    const style = document.createElement('style');
    style.textContent = `
        .star-rating { font-size: 2rem; cursor: pointer; }
        .star-rating i { color: #ddd; transition: color 0.2s; margin: 0 5px; }
        .star-rating i:hover, .star-rating i.active { color: #ffc107; }
    `;
    document.head.appendChild(style);
    
    new bootstrap.Modal(document.getElementById('reviewModal')).show();
}

let selectedRating = 0;

function setRating(rating) {
    selectedRating = rating;
    const stars = document.querySelectorAll('#starRating i');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.remove('far');
            star.classList.add('fas', 'active');
        } else {
            star.classList.remove('fas', 'active');
            star.classList.add('far');
        }
    });
}

function submitReview() {
    const comment = document.getElementById('reviewComment').value.trim();
    
    if (selectedRating === 0) {
        alert('Please select a rating');
        return;
    }
    
    if (!comment) {
        alert('Please write a review');
        return;
    }
    
    // Save review
    const orders = JSON.parse(localStorage.getItem('customer_orders') || '[]');
    const orderIndex = orders.findIndex(o => o.id === currentReviewOrderId);
    
    if (orderIndex !== -1) {
        orders[orderIndex].reviewed = true;
        orders[orderIndex].rating = selectedRating;
        orders[orderIndex].reviewComment = comment;
        localStorage.setItem('customer_orders', JSON.stringify(orders));
        
        // Also save to vendor reviews
        const reviews = JSON.parse(localStorage.getItem('vendor_reviews') || '[]');
        reviews.unshift({
            id: Date.now(),
            orderId: currentReviewOrderId,
            vendor: orders[orderIndex].vendor,
            customer: orders[orderIndex].customer,
            rating: selectedRating,
            comment: comment,
            time: new Date().toLocaleString()
        });
        localStorage.setItem('vendor_reviews', JSON.stringify(reviews));
        
        bootstrap.Modal.getInstance(document.getElementById('reviewModal')).hide();
        alert('Thank you for your review!');
        loadOrderHistory();
        selectedRating = 0;
    }
}
