🍽️ Meal Ordering Platform — React + Firebase

A full-stack React + Firebase application featuring two separate dashboards:
	•	Customer Dashboard — browse meals, place orders
	•	Chef Dashboard — manage orders, update order statuses

Built with clean architecture, authentication flow, Context API, ShadCN/UI components, and Tailwind CSS.

🚀 Features

👤 Authentication (Firebase Auth)
	•	Email + Password login/signup
	•	Persistent login
	•	Auto-redirect based on user role (customer or chef)

🧑‍🍳 Chef Dashboard
	•	View all customer orders
	•	Update order status (Pending → Preparing → Completed)
	•	Manage menu items
	•	Real-time database updates

🛍️ Customer Dashboard
	•	Explore available meals
	•	Add meals to cart
	•	Place an order
	•	View order history with live updates

🔥 Firebase Integration
	•	Firebase Authentication
	•	Firebase Realtime Database / Firestore (depending on your setup)
	•	Secure API calls through Axios wrappers

🧰 Tech Stack

Category	Tools
Frontend	React + Vite
State Management	Context API
UI	Tailwind CSS + ShadCN/UI
Backend	Firebase Auth + Firestore/Realtime Database
API	Axios

📁 Project Structure

src/
│── components/
│     ├── Navbar.jsx
│     ├── ProtectedRoute.jsx
│── context/
│     ├── AuthContext.jsx
│── pages/
│     ├── Home.jsx
│     ├── CustomerDashboard.jsx
│     ├── ChefDashboard.jsx
│     ├── Login.jsx
│     ├── Signup.jsx
│── firebase/
│     ├── config.js
│── hooks/
│── utils/
│── App.jsx
│── main.jsx


🔧 Installation & Setup

1️⃣ Clone the Repo

git clone https://github.com/your-repo.git
cd your-repo

2️⃣ Install Dependencies

npm install

3️⃣ Add Firebase Config

Create a file:

src/firebase/config.js

Paste your Firebase SDK config.

4️⃣ Start the App

npm run dev


🔑 Environment Variables

Create a .env file with:

VITE_FIREBASE_API_KEY=xxxx
VITE_FIREBASE_AUTH_DOMAIN=xxxx
VITE_FIREBASE_PROJECT_ID=xxxx
VITE_FIREBASE_STORAGE_BUCKET=xxxx
VITE_FIREBASE_MESSAGING_SENDER_ID=xxxx
VITE_FIREBASE_APP_ID=xxxx


⸻

🧭 Routing Flow

Page	Access	Redirects
/login	Public	If logged in → respective dashboard
/signup	Public	If logged in → respective dashboard
/customer	Customer	If chef → redirect to /chef
/chef	Chef	If customer → redirect to /customer


⸻

🛠️ Code Architecture

🔹 Context API for Auth

Single source of truth for user state
Used across Customer and Chef dashboards.

🔹 Firebase Services Abstracted

All Firebase reads/writes done using reusable functions.

🔹 Clean Component Separation
	•	Pages
	•	Reusable UI Components
	•	Role-based Dashboard Layouts

⸻

🧪 Future Enhancements
	•	JWT-based authentication API wrapper
	•	Admin panel for managing users
	•	Payment gateway integration
	•	Push notifications for live order updates
	•	AI-powered meal recommendations (your specialty 😉)

⸻

🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first
