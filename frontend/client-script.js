// Client homepage functionality

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const loggedUser = localStorage.getItem('chuom_logged_user');
    const userType = localStorage.getItem('chuom_user_type');
    
    if (!loggedUser || userType !== 'client') {
        window.location.href = 'login.html';
        return;
    }
    
    loadUserData();
    loadRecommendedVendors();
    loadVendors();
});

// Load user data and personalize experience
function loadUserData() {
    const userData = JSON.parse(localStorage.getItem('chuom_user_data') || '{}');
    
    if (userData.favoriteFood) {
        const foodMap = {
            'mutura': 'Mutura',
            'smocha': 'Smocha',
            'smokies': 'Smokies',
            'mahindi-choma': 'Mahindi Choma',
            'mayai': 'Mayai (Boiled Eggs)',
            'nyama-choma': 'Nyama Choma',
            'waru-choma': 'Waru Choma',
            'kebab': 'Kebab',
            'samosa': 'Samosas',
            'mandazi': 'Mandazi',
            'chapati': 'Chapati',
            'githeri': 'Githeri',
            'pilau': 'Pilau'
        };
        
        const favoriteFood = foodMap[userData.favoriteFood] || userData.favoriteFood;
        document.getElementById('personalizedMessage').textContent = 
            `Find the best ${favoriteFood} vendors near ${userData.location || 'you'}`;
    }
}

// Load recommended vendors based on user preferences
async function loadRecommendedVendors() {
    const container = document.getElementById('recommendedVendors');
    if (container) {
        showSkeletonLoaders('recommendedVendors', 3);
    }
    
    try {
        const response = await fetch('http://192.168.0.14:8000/api/vendors/');
        const data = await response.json();
        
        // Simple recommendation: show top-rated vendors
        const recommended = data.vendors
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 3);
            
        displayRecommendedVendors(recommended);
        toast.success('Vendors loaded successfully!');
    } catch (error) {
        console.error('Error loading recommended vendors:', error);
        toast.error('Failed to load vendors. Please try again.');
    }
}

// Display recommended vendors
function displayRecommendedVendors(vendors) {
    const container = document.getElementById('recommendedVendors');
    
    if (vendors.length === 0) {
        container.innerHTML = '<div class="col-12"><p class="text-center">No recommendations available yet.</p></div>';
        return;
    }

    container.innerHTML = vendors.map(vendor => `
        <div class="col-md-4 mb-4">
            <div class="card vendor-card h-100">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <h5 class="card-title">${vendor.business_name}</h5>
                        <span class="badge bg-success">Recommended</span>
                    </div>
                    <p class="card-text">${vendor.description}</p>
                    <p class="text-muted"><i class="fas fa-map-marker-alt"></i> ${vendor.address}</p>
                    <div class="rating mb-2">
                        ⭐ ${vendor.rating}/5.0
                    </div>
                    <button class="btn btn-primary" onclick="showVendorDetails(${vendor.id})">
                        View Details
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Quick search function
function quickSearch(food) {
    document.getElementById('searchInput').value = food;
    searchVendors();
}

// Logout function
function logout() {
    toast.info('Logging out...');
    setTimeout(() => {
        localStorage.removeItem('chuom_logged_user');
        localStorage.removeItem('chuom_user_data');
        localStorage.removeItem('chuom_user_type');
        window.location.href = 'login.html';
    }, 500);
}