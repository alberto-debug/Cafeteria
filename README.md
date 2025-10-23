# Trizabel Restaurant - Booking & Menu Management System

A modern, professional web-based restaurant management system for Africa Nazarene University with real-time menu management, student booking portal, staff dashboard, and comprehensive analytics.

## ✨ Features

### 1. **Administrative Portal** (`admin.html`)
- Upload, update, and manage daily menus in real-time
- Add menu items with name, description, and price
- Edit or delete existing menu items
- Date-based menu organization

### 2. **Student Portal** (`student.html`)
- View today's available menu items
- Mobile-responsive design for easy access
- Book meals with student ID and name
- Receive unique booking code for meal pickup

### 3. **Bookings Management** (`bookings.html`)
- Real-time monitoring of today's bookings
- Confirm, cancel, or mark bookings as served
- Validate booking codes at pickup
- Support accurate demand forecasting

### 4. **Analytics & Reports** (`reports.html`)
- Booking trends visualization with modern charts
- Top menu items analysis
- Fulfillment rate tracking
- Date-wise booking summary

### 5. **Dashboard** (`index.html`)
- KPI cards showing key metrics (bookings, meals served, revenue)
- Interactive charts (ApexCharts)
- Recent bookings table
- Quick actions and demo data seeder

## 🎨 Design

- **Clean white background** with professional enterprise UI
- **Modern blue accent colors** (#2563eb) for better visual hierarchy
- **Responsive layout** that works on desktop, tablet, and mobile
- **Sidebar navigation** for easy page switching
- **Interactive charts** using ApexCharts library
- **Consistent spacing and typography** for professional appearance

## 📁 Project Structure

```
├── login.html          # Login page (entry point)
├── index.html          # Dashboard (Admin)
├── admin.html          # Menu management portal
├── student.html        # Student booking interface
├── bookings.html       # Staff bookings management
├── reports.html        # Analytics and reports
├── css/
│   └── styles.css      # Unified design system
├── js/
│   └── app.js          # Core application logic
└── README.md           # This file
```

## 🚀 How to Run

### Option 1: Direct File Opening
Simply open `login.html` in a modern browser (Chrome, Edge, Firefox, Safari).

### Option 2: Local Server (Recommended)
For better ES module support and to avoid CORS issues:

```fish
cd /home/ajunior/Desktop/MyProjects/Project-1
python3 -m http.server 8000
```

Then visit:
- **http://localhost:8000/login.html** (Start here - Login Page)
- http://localhost:8000/index.html (Dashboard - Admin)
- http://localhost:8000/admin.html (Menu Management)
- http://localhost:8000/student.html (Student Portal)
- http://localhost:8000/bookings.html (Bookings - Staff)
- http://localhost:8000/reports.html (Analytics)

## 🎲 Demo Data

Click the **"🎲 Load Demo Data"** button on the Dashboard to populate the system with:
- 7 days of sample menus (5-6 items per day)
- 8-15 bookings per day from sample students
- Realistic booking statuses (consumed, confirmed, booked, cancelled)

## 💾 Data Storage

Currently uses **localStorage** to simulate a backend:
- Data persists across browser sessions
- Real-time updates across open tabs via Storage API
- Click "🗑️ Clear All Data" to reset

## 📊 Technology Stack

- **Frontend**: Pure HTML5, CSS3, JavaScript (ES6 modules)
- **Charts**: ApexCharts (modern, responsive charts)
- **Storage**: Browser localStorage
- **Real-time**: Storage API events for cross-tab updates

## 🔄 User Workflows

### Login
1. Open `login.html`
2. Select your role (Student/Admin/Staff)
3. Enter any User ID and Password (demo mode - no validation)
4. Click Login to access your portal

### Admin Workflow
1. Login as Admin → Redirects to Dashboard
2. Navigate to Menu Management
3. Select a date and add menu items
4. Edit or delete items as needed
5. View analytics and reports

### Student Workflow
1. Login as Student → Redirects to Student Portal
2. View today's menu
3. Enter Student ID and Name
4. Select menu item and book
5. Receive booking code for pickup
6. View "My Bookings" history

### Staff Workflow
1. Login as Staff → Redirects to Bookings page
2. View today's bookings in real-time
3. Validate booking codes at pickup
4. Mark bookings as served or cancelled
5. Track fulfillment rates

## 🔮 Future Enhancements

- [ ] Backend API with Node.js/Express or Python/Flask
- [ ] PostgreSQL or MongoDB for persistent storage
- [ ] WebSocket for true real-time updates
- [ ] User authentication (Admin/Staff/Student roles)
- [ ] Email/SMS notifications for booking confirmations
- [ ] CSV/PDF export for reports
- [ ] Advanced filtering and date range selection
- [ ] Mobile app (React Native or Flutter)
- [ ] Payment integration
- [ ] Dietary restrictions and allergen information

## ⚠️ Limitations

- **Client-side only**: No backend, data stored in browser
- **No authentication**: Anyone can access all pages
- **Single-device**: Data doesn't sync across devices
- **Demo purpose**: Not production-ready security

## 📝 License

© 2025 Africa Nazarene University — Educational prototype

## 🤝 Support

For questions or issues, contact the development team.
