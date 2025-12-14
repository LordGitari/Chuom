const foods = [
    {name: 'Nyama Choma', image: '/nyama choma.jpeg'},
    {name: 'Samosa', image: '/samosa.jpeg'},
    {name: 'Smocha', image: '/smocha.jpeg'},
    {name: 'Mandazi', image: '/mandazi.jpeg'},
    {name: 'Mutura', image: '/mutura.jpeg'},
    {name: 'Smokies', image: '/smokies.jpeg'},
    {name: 'Bhajia', image: '/bhajia.jpeg'},
    {name: 'Chapati', image: '/chapati.jpeg'},
    {name: 'Chips Mwitu', image: '/chips mwitu.jpeg'},
    {name: 'Mahindi Choma', image: '/mahindi choma.jpeg'},
    {name: 'Mayai', image: '/mayai.jpeg'}
];

let selectedFood = '';
let userRole = '';

function selectRole(role) {
    userRole = role;
    document.getElementById('roleSelection').style.display = 'none';
    
    if (role === 'client') {
        document.getElementById('clientSurvey').style.display = 'block';
        loadFoodGrid('clientFoodGrid');
    } else {
        document.getElementById('vendorSurvey').style.display = 'block';
        loadFoodGrid('vendorFoodGrid');
    }
}

function loadFoodGrid(gridId) {
    const grid = document.getElementById(gridId);
    grid.innerHTML = foods.map(food => `
        <div class="food-option" onclick="selectFood('${food.name}', '${gridId}')">
            <img src="${food.image}" alt="${food.name}">
            <p>${food.name}</p>
        </div>
    `).join('');
}

function selectFood(foodName, gridId) {
    selectedFood = foodName;
    document.querySelectorAll(`#${gridId} .food-option`).forEach(el => {
        el.classList.remove('selected');
    });
    event.currentTarget.classList.add('selected');
}

function submitClientSurvey() {
    const frequency = document.getElementById('frequency').value;
    const priority = document.getElementById('priority').value;
    
    if (!selectedFood || !frequency || !priority) {
        alert('Please answer all questions');
        return;
    }

    localStorage.setItem('chuom_user_role', 'client');
    localStorage.setItem('chuom_favorite_food', selectedFood);
    window.location.href = 'client-homepage.html';
}

function submitVendorSurvey() {
    const businessName = document.getElementById('businessName').value;
    const location = document.getElementById('location').value;
    const experience = document.getElementById('experience').value;
    
    if (!selectedFood || !businessName || !location || !experience) {
        alert('Please answer all questions');
        return;
    }

    localStorage.setItem('chuom_user_role', 'vendor');
    localStorage.setItem('chuom_business_name', businessName);
    window.location.href = 'vendor-homepage.html';
}

function goBack() {
    document.getElementById('clientSurvey').style.display = 'none';
    document.getElementById('vendorSurvey').style.display = 'none';
    document.getElementById('roleSelection').style.display = 'flex';
    selectedFood = '';
}
