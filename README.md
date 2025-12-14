# Chuom - Street Food Platform

**"Where Flavor Meets the Street!"**

A modern platform connecting street food lovers with verified vendors across Kenya. Built with Django backend and vanilla JavaScript frontend.

---

## 🚀 Quick Start

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)
- Modern web browser (Chrome, Firefox, Edge)

### Installation & Setup

1. **Navigate to project directory**
   ```bash
   cd C:\Users\ADMIN\Desktop\Chuom
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Setup database**
   ```bash
   cd backend
   python manage.py migrate
   python update_sample_data.py
   ```

4. **Start the server**
   
   **Option A: Using batch file (Recommended)**
   ```bash
   # Double-click START_SERVER.bat
   # OR run from command line:
   START_SERVER.bat
   ```
   
   **Option B: Manual start**
   ```bash
   cd backend
   python manage.py runserver 192.168.0.14:8000
   ```

5. **Access the application**
   - Open browser and go to: `http://192.168.0.14:8000/login`
   - Or use: `http://localhost:8000/login`

---

## 🎯 Features Overview

### For Customers
- **Browse Vendors** - Discover verified street food vendors with ratings and reviews
- **Search & Filter** - Find food by name, dietary preferences (vegetarian, vegan, halal, gluten-free)
- **Location-Based** - Find vendors near you with distance calculator
- **Pre-ordering** - Schedule orders for future pickup
- **Order History** - Track all past orders with status updates
- **Price Comparison** - Compare menu items across different vendors
- **Reviews & Ratings** - Rate vendors on food quality, hygiene, and service
- **Photo Reviews** - Upload images with your reviews
- **AI Assistant** - 24/7 chatbot support in English and Swahili

### For Vendors
- **Dashboard** - View orders, revenue, and ratings at a glance
- **Order Management** - Accept, confirm, and track orders in real-time
- **Menu Management** - Add, edit, and remove menu items
- **Business Hours** - Set opening/closing times and business status
- **Reviews Management** - View and respond to customer reviews
- **Analytics** - Track daily orders, revenue, and customer ratings

### Payment Options
- **M-Pesa** - Instant STK push payment (mock implementation)
- **Credit/Debit Card** - Secure card payments (mock implementation)
- **Cash on Pickup** - Pay when collecting your order

---

## 📱 User Guide

### First Time Users

1. **Login Page** (`/login`)
   - Demo credentials:
     - Customer: `john` / `password123`
     - Vendor: `mama_njeri` / `password123`
   - Or use "Continue with Google" (mock login)
   - Click "Forgot Password?" to reset (mock flow with styled modal)

2. **Welcome Survey** (`/welcome`)
   - Select your role: Customer or Vendor
   - Answer preference questions
   - Get personalized experience

3. **Customer Homepage** (`/client-homepage`)
   - Browse trending foods and vendors
   - Use search bar or quick food chips
   - Click vendor cards to view details
   - Navigate using top navbar

4. **Placing Orders** (`/my-orders`)
   - Select a vendor
   - Choose menu items
   - Schedule pickup time (optional)
   - Choose payment method
   - Track order status

5. **Vendor Dashboard** (`/vendor-homepage`)
   - View today's stats (orders, revenue, ratings)
   - Manage incoming orders
   - Update menu items
   - Set business hours
   - View customer reviews

### Key Pages

| Page | URL | Description |
|------|-----|-------------|
| Login | `/login` | User authentication |
| Welcome | `/welcome` | Role selection survey |
| Client Home | `/client-homepage` | Customer dashboard |
| Vendor Home | `/vendor-homepage` | Vendor dashboard |
| My Orders | `/my-orders` | Order placement & history |
| Help Center | `/help-center` | FAQ and support |

---

## 🎨 Features in Detail

### AI Chat Assistant
- **Location**: Bottom-right corner (all pages)
- **Languages**: English & Swahili
- **Capabilities**:
  - Answer questions about vendors, food, and orders
  - Provide food recommendations
  - Compare prices
  - Explain how to use the platform
  - Switch languages on request

**Example queries:**
- "Can you speak Swahili?" → Switches to Swahili
- "Find me Nyama Choma" → Shows vendor recommendations
- "How do I place an order?" → Step-by-step guide
- "Compare samosa prices" → Price comparison

### Search & Filters
- **Text Search**: Search by food name or vendor name
- **Quick Food Chips**: One-click search for popular items
- **Dietary Filters**: Vegetarian, Vegan, Halal, Gluten-free
- **Location Filter**: Find vendors near you (requires location permission)

### Order Management
**Customer Side:**
1. Browse vendors → Select vendor → Choose items
2. Schedule pickup time (optional)
3. Select payment method
4. Receive order confirmation
5. Track status: Pending → Confirmed → Ready → Completed

**Vendor Side:**
1. Receive order notification
2. Confirm order
3. Prepare food
4. Mark as ready for pickup
5. Complete order after customer pickup

### Reviews & Ratings
- **Overall Rating**: 1-5 stars
- **Detailed Ratings**:
  - Food Quality
  - Hygiene
  - Service
- **Photo Upload**: Add images to reviews
- **Written Reviews**: Share detailed feedback

---

## 🛠️ Technical Details

### Tech Stack
- **Backend**: Django 4.x + Django REST Framework
- **Frontend**: HTML5, CSS3, Bootstrap 5, Vanilla JavaScript
- **Database**: SQLite3
- **Icons**: Font Awesome 6
- **Maps**: Google Maps Embed API

### Project Structure
```
Chuom/
├── backend/
│   ├── chuom/              # Django project settings
│   ├── vendors/            # Vendor app
│   ├── orders/             # Orders app
│   ├── reviews/            # Reviews app
│   ├── frontend_views.py   # Frontend routing
│   ├── manage.py           # Django management
│   └── db.sqlite3          # Database
├── frontend/
│   ├── client-homepage.html
│   ├── vendor-homepage.html
│   ├── my-orders.html
│   ├── login.html
│   ├── welcome.html
│   ├── help-center.html
│   ├── ai-chat-mock.js     # AI chatbot
│   ├── login-script.js     # Login logic
│   ├── client-script.js    # Client functionality
│   ├── vendor-script.js    # Vendor functionality
│   └── my-orders-script.js # Order management
├── [food images].jpeg      # Food photos
├── START_SERVER.bat        # Quick start script
└── README.md               # This file
```

### API Endpoints

**Vendors**
- `GET /api/vendors/` - List all vendors
- `GET /api/vendors/{id}/` - Get vendor details
- `GET /api/vendors/{id}/menu/` - Get vendor menu
- `GET /api/vendors/{id}/reviews/` - Get vendor reviews

**Orders**
- `POST /api/orders/create/` - Create new order
- `GET /api/orders/history/{user_id}/` - Get order history

**Menu**
- `GET /api/menu/compare/?item={name}` - Compare prices

---

## 🎭 Demo Accounts

### Customers
| Username | Password | Description |
|----------|----------|-------------|
| john | password123 | Regular customer |
| mary | password123 | Regular customer |

### Vendors
| Username | Password | Business |
|----------|----------|----------|
| mama_njeri | password123 | Mama Njeri's Kitchen |

### Google Login (Mock)
- Click "Continue with Google"
- Randomly assigns: john.doe@gmail.com, mary.wanjiku@gmail.com, etc.

---

## 🔧 Configuration

### Change Server Address
Edit `backend/chuom/settings.py`:
```python
ALLOWED_HOSTS = ['192.168.0.14', 'localhost', '127.0.0.1']
```

Edit `START_SERVER.bat`:
```batch
python manage.py runserver 192.168.0.14:8000
```

### Add Sample Data
```bash
cd backend
python update_sample_data.py
```

---

## 🎨 Customization

### Color Scheme
Primary color: Black (#000)
- All buttons, navbars, and primary elements use black
- Hover effects: #333 (dark gray)
- Success: #00b894 (green)
- Warning: #ffc107 (yellow)

### Logo
- Location: `frontend/chuom-logo.svg`
- Design: Street food cart with "C" shape, wheels, steam, and food
- Used as favicon on all pages

### Catchphrases
- Main: "Where Flavor Meets the Street!"
- Secondary: "Street. Eat. Repeat."

---

## 🐛 Troubleshooting

### Server won't start
```bash
# Check if port is in use
netstat -ano | findstr :8000

# Kill process if needed
taskkill /PID [process_id] /F

# Try different port
python manage.py runserver 8001
```

### Database errors
```bash
# Reset database
cd backend
del db.sqlite3
python manage.py migrate
python update_sample_data.py
```

### Static files not loading
```bash
# Collect static files
cd backend
python manage.py collectstatic --noinput
```

### Images not showing
- Ensure food images are in project root: `C:\Users\ADMIN\Desktop\Chuom\`
- Check `backend/chuom/urls.py` for static file configuration

---

## 📝 Sample Data

### Vendors
1. **Mama Njeri's Kitchen** - Nairobi CBD (4.8★)
2. **Smocha King** - Westlands (4.9★)
3. **Samosa Palace** - River Road (4.9★)
4. **Mandazi Corner** - Kilimani (4.6★)
5. **Mutura Master** - Eastleigh (4.8★)
6. **Chips Mwitu Zone** - Ngong Road (4.7★)
7. **Mahindi Choma Hub** - Thika Road (4.5★)
8. **Smokie Hub** - Various locations (4.5★)

### Popular Foods
- Nyama Choma (KSh 500)
- Smocha (KSh 150)
- Samosa (KSh 20)
- Mandazi (KSh 10)
- Mutura (KSh 50)
- Smokies (KSh 30)
- Bhajia (KSh 40)
- Chapati (KSh 15)
- Chips Mwitu (KSh 100)
- Mahindi Choma (KSh 50)
- Mayai (KSh 40)

---

## 🚀 Future Enhancements

### Planned Features
- [ ] Real-time order notifications
- [ ] Delivery option (currently pickup only)
- [ ] Multiple payment gateway integration
- [ ] Vendor analytics dashboard
- [ ] Customer loyalty program
- [ ] Push notifications
- [ ] Mobile app (React Native)
- [ ] Advanced search filters
- [ ] Vendor verification badges
- [ ] Social media integration

### Known Limitations
- Mock payment implementation (no real transactions)
- Mock AI chatbot (keyword-based, not ML)
- Mock Google OAuth (no real authentication)
- Single-language support (English/Swahili only)
- No email/SMS notifications

---

## 📞 Support

### Help Center
Visit `/help-center` for:
- Frequently Asked Questions
- Step-by-step guides
- Contact information
- Live chat with AI assistant

### Contact
- **Email**: info@chuom.co.ke
- **Phone**: +254 700 000 000
- **Hours**: Mon-Fri, 8AM - 8PM EAT

---

## 📄 License

This project is for educational and demonstration purposes.

---

## 👥 Credits

**Developed by**: Chuom Team
**Version**: 1.0.0
**Last Updated**: 2025

---

## 🎉 Getting Started Checklist

- [ ] Install Python 3.8+
- [ ] Install dependencies (`pip install -r requirements.txt`)
- [ ] Run migrations (`python manage.py migrate`)
- [ ] Load sample data (`python update_sample_data.py`)
- [ ] Start server (`START_SERVER.bat` or `python manage.py runserver`)
- [ ] Open browser to `http://192.168.0.14:8000/login`
- [ ] Login with demo credentials (`john` / `password123`)
- [ ] Explore features and have fun! 🍖🥟🍟

---

**Ready to discover amazing street food? Let's go! 🚀**
