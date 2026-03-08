# WorkSphere — Complete Setup Guide

## 🚀 What's New in This Update

### Three-Role Authentication System
- **Customer** — Books services, tracks requests
- **Worker** — Service provider (electrician, plumber, etc.)
- **Admin** — Full control panel, assigns workers

### Admin Access
Two emails are pre-configured as admins (auto-assigned on login/signup):
- `danish786.aps@gmail.com`
- `asdtccs@gmail.com`

---

## ⚙️ Environment Setup

Copy `.env` and fill in your credentials:

```env
# Firebase
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# Admin emails (comma-separated)
VITE_ADMIN_EMAILS=danish786.aps@gmail.com,asdtccs@gmail.com

# AI Chatbot (choose one or both)
VITE_OPENROUTER_API_KEY=your_openrouter_key   # Recommended
VITE_OPENAI_API_KEY=your_openai_key           # Alternative
```

### Getting API Keys

**Firebase:**
1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Create project → Add Web App
3. Copy the firebaseConfig values

**OpenRouter (Recommended for Chatbot):**
1. Go to [openrouter.ai](https://openrouter.ai)
2. Sign up → API Keys → Create Key
3. Add $5 credit (uses gpt-3.5-turbo)

---

## 📦 Installation

```bash
npm install
npm run dev
```

---

## 🔒 Firebase Firestore Rules

Deploy the included `firestore.rules` file:
```bash
firebase deploy --only firestore:rules
```

Or paste the contents in Firebase Console → Firestore → Rules

---

## 👤 User Flows

### Customer Flow
1. Sign up as **Customer**
2. Go to Dashboard → **Book Service**
3. Select service type, fill address, date/time
4. Submit → Wait for admin to assign worker
5. Track status in Dashboard

### Worker Flow
1. Sign up as **Worker / Service Provider**
2. Fill profile: service type, experience, skills
3. Set weekly availability
4. Wait for admin verification
5. Receive job assignments in Worker Dashboard
6. Update job status (In Progress → Completed)

### Admin Flow
1. Login with `danish786.aps@gmail.com` or `asdtccs@gmail.com`
2. View all service requests in **Requests** tab
3. Click **Assign** on pending requests
4. System suggests workers by: same city first, matching service type, verified status
5. Click worker to assign
6. Monitor all users, workers, jobs

---

## 🤖 AI Chatbot

The chatbot is available on all customer-facing pages. It:
- Uses OpenRouter (gpt-3.5-turbo) or OpenAI directly
- Falls back to rule-based responses if no API key
- Has quick reply buttons for common questions
- Is customized for WorkSphere (booking, services, worker registration)

---

## 📁 New File Structure

```
src/
├── context/
│   └── AuthContext.jsx         ← Role-based auth (customer/worker/admin)
├── routes/
│   └── AppRoutes.jsx           ← Protected role-based routing
├── pages/
│   ├── Login.jsx               ← Role-redirect on login
│   ├── Signup.jsx              ← Multi-step with role selection
│   ├── admin/
│   │   └── AdminDashboard.jsx  ← Full admin panel
│   ├── worker/
│   │   └── WorkerDashboard.jsx ← Worker hub with guide
│   └── customer/
│       ├── CustomerDashboard.jsx ← Customer requests
│       └── ServiceRequest.jsx   ← 3-step booking form
├── components/
│   ├── Chatbot.jsx             ← OpenAI/OpenRouter chatbot
│   └── Navbar.jsx              ← Role-aware navigation
└── layouts/
    └── MainLayout.jsx          ← Chatbot visibility control
```

---

## 🗄️ Firestore Collections

| Collection | Purpose |
|-----------|---------|
| `users` | All users with role field |
| `serviceRequests` | Customer service bookings |
| `jobs` | Job portal listings |
| `services` | Worker service listings |
| `gigs` | Freelance gigs |
| `reviews` | Worker reviews |

