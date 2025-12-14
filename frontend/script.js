// Chuom JavaScript Functions

const API_BASE = 'http://192.168.0.14:8000/api';

// Load vendors on page load
document.addEventListener('DOMContentLoaded', function() {
    checkAuthStatus();
    loadVendors();
});

// Check authentication status
function checkAuthStatus() {
    const user = localStorage.getItem('chuom_user') || sessionStorage.getItem('chuom_user');
    const authSection = document.getElementById('authSection');
    
    if (user) {
        authSection.innerHTML = `
            <span class="nav-link">Welcome, ${user}!</span>
            <a class="nav-link" href="#" onclick="logout()">Logout</a>
        `;
    }
}

// Logout function
function logout() {
    localStorage.removeItem('chuom_user');
    sessionStorage.removeItem('chuom_user');
    location.reload();
}

// Load all vendors
async function loadVendors() {
    const vendorsList = document.getElementById('vendorsList');
    if (vendorsList && typeof showSkeletonLoaders === 'function') {
        showSkeletonLoaders('vendorsList', 6);
    }
    
    try {
        const response = await fetch(`${API_BASE}/vendors/`);
        const data = await response.json();
        displayVendors(data.vendors);
        loadTrendingFood();
        if (typeof toast !== 'undefined') {
            toast.success('Vendors loaded!');
        }
    } catch (error) {
        console.error('Error loading vendors:', error);
        if (vendorsList) {
            vendorsList.innerHTML = 
                '<div class="col-12"><div class="alert alert-danger">Error loading vendors. Please try again.</div></div>';
        }
        if (typeof toast !== 'undefined') {
            toast.error('Failed to load vendors');
        }
    }
}

// Load trending food with all 11 foods and lazy loading
function loadTrendingFood() {
    const trendingContainer = document.getElementById('trendingFood');
    
    const trendingFoods = [
        { name: 'Nyama Choma', image: '../nyama choma.jpeg', vendor: "Mama Njeri's", price: 500, rating: 4.8 },
        { name: 'Smocha', image: '../smocha.jpeg', vendor: 'Smocha King', price: 150, rating: 4.9 },
        { name: 'Samosa', image: '../samosa.jpeg', vendor: 'Samosa Palace', price: 20, rating: 4.7 },
        { name: 'Mandazi', image: '../mandazi.jpeg', vendor: 'Mandazi Corner', price: 10, rating: 4.6 },
        { name: 'Mutura', image: '../mutura.jpeg', vendor: 'Mutura Master', price: 50, rating: 4.8 },
        { name: 'Smokies', image: '../smokies.jpeg', vendor: 'Smokie Hub', price: 30, rating: 4.5 }
    ];
    
    trendingContainer.innerHTML = trendingFoods.map(item => `
        <div class="col-lg-3 col-md-4 col-sm-6 mb-4">
            <div class="food-card" onclick="showVendorDetails(1)">
                <img loading="lazy" src="${item.image}" class="food-img" alt="${item.name}">
                <div class="food-info">
                    <div class="food-name">${item.name}</div>
                    <small class="text-muted">${item.vendor}</small>
                    <div class="d-flex justify-content-between align-items-center mt-2">
                        <span class="food-price">KSh ${item.price}</span>
                        <small class="text-warning">⭐ ${item.rating}</small>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Display vendors in the grid
function displayVendors(vendors) {
    const vendorsList = document.getElementById('vendorsList');
    
    if (vendors.length === 0) {
        vendorsList.innerHTML = '<div class="col-12"><div class="alert alert-info">No vendors found.</div></div>';
        return;
    }

    vendorsList.innerHTML = vendors.map(vendor => `
        <div class="col-md-6 col-lg-4">
            <div class="vendor-card">
                <div class="d-flex justify-content-between align-items-start mb-3">
                    <h5 class="mb-0">${vendor.business_name}</h5>
                    <span class="badge ${vendor.is_open ? 'badge-open' : 'badge-closed'}">
                        ${vendor.is_open ? 'Open' : 'Closed'}
                    </span>
                </div>
                <p class="text-muted mb-2"><i class="fas fa-map-marker-alt"></i> ${vendor.address}</p>
                <div class="d-flex justify-content-between align-items-center">
                    <span>⭐ ${vendor.rating}/5.0</span>
                    ${vendor.opening_time ? `<small class="text-muted">${vendor.opening_time} - ${vendor.closing_time}</small>` : ''}
                </div>
                <button class="btn btn-primary w-100 mt-3" onclick="showVendorDetails(${vendor.id})">
                    View Menu
                </button>
            </div>
        </div>
    `).join('');
}

// Search food
async function searchFood() {
    const query = document.getElementById('searchInput').value.trim();
    
    if (!query) {
        loadVendors();
        return;
    }

    if (typeof toast !== 'undefined') {
        toast.info(`Searching for "${query}"...`);
    }

    try {
        const response = await fetch(`${API_BASE}/vendors/`);
        const data = await response.json();
        
        const filtered = data.vendors.filter(vendor => 
            vendor.business_name.toLowerCase().includes(query.toLowerCase()) ||
            vendor.description.toLowerCase().includes(query.toLowerCase())
        );
        
        displayVendors(filtered);
        
        if (typeof toast !== 'undefined') {
            toast.success(`Found ${filtered.length} results`);
        }
        
        const vendorsSection = document.getElementById('vendors');
        if (vendorsSection) {
            vendorsSection.scrollIntoView({ behavior: 'smooth' });
        }
    } catch (error) {
        console.error('Error searching:', error);
        if (typeof toast !== 'undefined') {
            toast.error('Search failed. Please try again.');
        }
    }
}

// Quick search
function quickSearch(term) {
    document.getElementById('searchInput').value = term;
    searchFood();
}

// Show vendor details in modal
async function showVendorDetails(vendorId) {
    try {
        const vendorResponse = await fetch(`${API_BASE}/vendors/${vendorId}/`);
        const vendor = await vendorResponse.json();
        
        const reviewsResponse = await fetch(`${API_BASE}/vendors/${vendorId}/reviews/`);
        const reviewsData = await reviewsResponse.json();
        
        const menuResponse = await fetch(`${API_BASE}/vendors/${vendorId}/menu/`);
        const menuData = await menuResponse.json();
        
        document.getElementById('vendorModalTitle').textContent = vendor.business_name;
        document.getElementById('vendorModalBody').innerHTML = `
            <div class="row">
                <div class="col-md-6">
                    <h6>Business Information</h6>
                    <p><strong>Description:</strong> ${vendor.description}</p>
                    <p><strong>Address:</strong> ${vendor.address}</p>
                    <p><strong>Phone:</strong> ${vendor.phone_number}</p>
                    <p><strong>Status:</strong> 
                        <span class="badge bg-${vendor.is_open ? 'success' : 'danger'}">
                            ${vendor.is_open ? 'Open' : 'Closed'}
                        </span>
                    </p>
                    ${vendor.opening_time ? `<p><strong>Hours:</strong> ${vendor.opening_time} - ${vendor.closing_time}</p>` : ''}
                    ${vendor.dietary_options && vendor.dietary_options.length > 0 ? 
                        `<p><strong>Dietary Options:</strong><br>
                        ${vendor.dietary_options.map(opt => `<span class="badge bg-success me-1">${opt}</span>`).join('')}
                        </p>` : ''}
                    <div class="rating mb-3">
                        <strong>Rating:</strong> ⭐ ${vendor.rating}/5.0
                    </div>
                </div>
                <div class="col-md-6">
                    <h6>Location</h6>
                    <div class="map-placeholder">
                        📍 Map Location<br>
                        <small>Lat: ${vendor.latitude}, Lng: ${vendor.longitude}</small>
                    </div>
                </div>
            </div>
            
            <hr>
            
            ${menuData.menu_items && menuData.menu_items.length > 0 ? `
                <h6>Menu Items</h6>
                <div class="row mb-3">
                    ${menuData.menu_items.map(item => `
                        <div class="col-md-6 mb-2">
                            <div class="card">
                                <div class="card-body p-2">
                                    <div class="d-flex justify-content-between">
                                        <strong>${item.name}</strong>
                                        <span class="text-success">KSh ${item.price}</span>
                                    </div>
                                    <small class="text-muted">${item.description}</small>
                                    ${item.dietary_tags && item.dietary_tags.length > 0 ? 
                                        `<div class="mt-1">
                                            ${item.dietary_tags.map(tag => `<span class="badge bg-success" style="font-size: 0.7rem;">${tag}</span>`).join(' ')}
                                        </div>` : ''}
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <hr>
            ` : ''}
            
            ${reviewsData.ratings_breakdown ? `
                <h6>Ratings Breakdown</h6>
                <div class="row text-center mb-3">
                    <div class="col-4">
                        <h4 class="text-warning">${reviewsData.ratings_breakdown.avg_food_quality}</h4>
                        <small>Food Quality</small>
                    </div>
                    <div class="col-4">
                        <h4 class="text-info">${reviewsData.ratings_breakdown.avg_hygiene}</h4>
                        <small>Hygiene</small>
                    </div>
                    <div class="col-4">
                        <h4 class="text-success">${reviewsData.ratings_breakdown.avg_service}</h4>
                        <small>Service</small>
                    </div>
                </div>
                <hr>
            ` : ''}
            
            <h6>Customer Reviews (${reviewsData.reviews.length})</h6>
            <div class="reviews-container">
                ${reviewsData.reviews.length > 0 ? 
                    reviewsData.reviews.map(review => `
                        <div class="review-item mb-3">
                            <div class="d-flex justify-content-between">
                                <strong>${review.user}</strong>
                                <span class="rating">⭐ ${review.rating}/5</span>
                            </div>
                            <div class="mb-1">
                                <span class="badge bg-warning">Food: ${review.food_quality}</span>
                                <span class="badge bg-info">Hygiene: ${review.hygiene_rating}</span>
                                <span class="badge bg-success">Service: ${review.service_rating}</span>
                            </div>
                            <p class="mb-1">${review.comment}</p>
                            ${review.photo ? `<img src="http://192.168.0.14:8000${review.photo}" class="img-thumbnail" style="max-width: 200px;">` : ''}
                            <small class="text-muted">${review.created_at}</small>
                        </div>
                    `).join('') : 
                    '<p class="text-muted">No reviews yet.</p>'
                }
            </div>
        `;
        
        const modal = new bootstrap.Modal(document.getElementById('vendorModal'));
        modal.show();
        
        if (typeof toast !== 'undefined') {
            toast.success(`Viewing ${vendor.business_name}`);
        }
        
    } catch (error) {
        console.error('Error loading vendor details:', error);
        if (typeof toast !== 'undefined') {
            toast.error('Failed to load vendor details');
        } else {
            alert('Error loading vendor details. Please try again.');
        }
    }
}



// Show order history
async function showOrderHistory() {
    const userId = 1; // Default user for demo
    
    try {
        const response = await fetch(`${API_BASE}/orders/history/${userId}/`);
        const data = await response.json();
        
        const modalBody = document.getElementById('orderHistoryBody');
        
        if (data.orders.length === 0) {
            modalBody.innerHTML = '<div class="alert alert-info">No orders yet</div>';
        } else {
            modalBody.innerHTML = data.orders.map(order => `
                <div class="card mb-3">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-start">
                            <div>
                                <h6>Order #${order.id} - ${order.vendor_name}</h6>
                                <small class="text-muted">${order.created_at}</small>
                                <div class="mt-2">
                                    <span class="badge bg-${getStatusColor(order.status)}">${order.status}</span>
                                </div>
                            </div>
                            <div class="text-end">
                                <h5 class="text-success">KSh ${order.total_amount}</h5>
                                <small>${order.items_count} items</small>
                            </div>
                        </div>
                        ${order.scheduled_time ? `
                            <div class="mt-2">
                                <small><i class="fas fa-clock"></i> Scheduled: ${new Date(order.scheduled_time).toLocaleString()}</small>
                            </div>
                        ` : ''}
                    </div>
                </div>
            `).join('');
        }
        
        const modal = new bootstrap.Modal(document.getElementById('orderHistoryModal'));
        modal.show();
    } catch (error) {
        console.error('Error loading order history:', error);
        alert('Error loading order history. Please try again.');
    }
}

function getStatusColor(status) {
    const colors = {
        'pending': 'warning',
        'confirmed': 'info',
        'preparing': 'primary',
        'ready': 'success',
        'completed': 'secondary',
        'cancelled': 'danger'
    };
    return colors[status] || 'secondary';
}