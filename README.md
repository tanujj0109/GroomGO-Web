# ✂️ GroomGo | Agra's Smart Grooming Marketplace

**GroomGo** ek Swiggy-style hyper-local marketplace hai jo Agra ke salons ko digitalize karta hai. Ye platform users ko real-time slot booking aur salon owners ko cloud-based business management provide karta hai.

---

## 🚀 Key Features

- **📍 Hyper-Local Discovery**: Browser geolocation API ka use karke user ke sabse paas wale salons dikhata hai.
- **📅 Dynamic Slot Booking**: User-friendly bottom sheets ke saath real-time appointment scheduling.
- **🏢 Partner Portal**: Salon owners ke liye premium onboarding interface aur service management.
- **📊 Admin OS**: Ek powerful command center jahan se pura marketplace (Users & Partners) control kiya jata hai.
- **👤 User Profile**: Booking history aur personalized grooming dashboard.

---

## 🛠 Tech Stack

- **Frontend**: HTML5, Tailwind CSS (for premium UI), FontAwesome.
- **Backend**: Firebase Firestore (Real-time NoSQL Database).
- **Auth**: Firebase Authentication.
- **Logic**: Modular ES6+ JavaScript.
- **Hosting**: Netlify / Vercel.

---

## 📂 Project Structure

```text
GroomGo/
├── index.html            # User Discovery & Booking (Marketplace)
├── profile.html          # User Dashboard & History
├── register-salon.html   # Business Onboarding Portal
├── admin.html            # Command Center (Analytics & Control)
├── js/
│   ├── firebase-config.js # Database Connection
│   ├── auth.js            # Base64 Image handling & Auth logic
│   ├── location.js        # Distance & Geo-tracking
│   └── booking.js         # Slot Management logic
└── assets/               # Icons & Logos