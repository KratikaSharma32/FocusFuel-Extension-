# 🚀 FocusFuel – AI-Powered Productivity Tracker Chrome Extension

<p align="center">
  <img src="./extension/assets/bluecardbaord.png" width="180" alt="FocusFuel Logo">
</p>

> **FocusFuel** is a Chrome Extension built to help users stay productive by tracking website usage, blocking distracting websites during focus sessions, providing motivational reminders, and generating productivity reports through a MERN dashboard.

---

## ✨ Features

### ⏱️ Website Time Tracking
- Automatically tracks the time spent on each website.
- Records browsing activity in real time.
- Stores productivity data in MongoDB.

---

### 🎯 Focus Mode
- Users can select:
  - A website to focus on.
  - Focus duration (in minutes).
- During the session:
  - Distracting websites are blocked.
  - Only the selected website can be accessed.

---

### 🚫 Smart Website Blocking
When Focus Mode is active, popular distracting websites such as:

- YouTube
- Instagram
- Facebook
- Spotify
- Tinder

are automatically redirected to a custom **Stay Focused** page.

---

### 💡 Motivational Block Screen

Instead of opening distracting websites, users see:

- 🐧 Motivational animation
- ✨ Random productivity quotes
- 🔙 Go Back button to return to the focus website

---

### 🌞 Daily Motivation Popup

Once every day when Chrome starts, FocusFuel displays a motivational popup containing:

- Daily productivity quote
- Friendly illustration
- Positive encouragement

---

### 📊 Productivity Dashboard

The React dashboard visualizes browsing activity using:

- 📈 Bar Chart
- 🥧 Pie Chart

Features include:

- Top websites visited
- Total time spent
- Beautiful charts using Recharts

---

### ⚡ Real-Time Data Logging

Browsing data is:

- sent from the Chrome Extension
- processed by Express.js
- stored inside MongoDB
- displayed on the React dashboard

---

## 🛠️ Tech Stack

### Frontend
- React.js
- HTML5
- CSS3
- JavaScript (ES6)
- Recharts

### Chrome Extension
- Manifest V3
- Chrome Tabs API
- Chrome Storage API
- Declarative Net Request API
- Background Service Worker

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### HTTP Client
- Axios
- Fetch API

### Version Control
- Git
- GitHub

---

# 📂 Project Structure

```
FocusFuel-Extension/
│
├── client/                 # React Dashboard
│
├── server/                 # Express + MongoDB Backend
│
├── extension/              # Chrome Extension
│   ├── assets/
│   ├── background.js
│   ├── blocked.html
│   ├── blocked.js
│   ├── dailyPopup.html
│   ├── dailyPopup.js
│   ├── focus.html
│   ├── focus.js
│   └── manifest.json
│
├── README.md
└── package.json
```

---

# 📸 Screenshots

## Focus Mode

![Focus Mode](screenshots/focus-mode.png)

---

## Block Screen

![Blocked Page](screenshots/blocked-page.png)

---

## Daily Motivation Popup

![Daily Popup](screenshots/daily-popup.png)

---

## Productivity Dashboard

![Dashboard](screenshots/dashboard.png)

---

# 🎥 Demo Video

Watch the complete working demo here:

📹 **Video Demonstration**

https://github.com/user-attachments/assets/YOUR_VIDEO_LINK

*(Replace this with your uploaded GitHub video link.)*

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/KratikaSharma32/FocusFuel-Extension-.git
```

## Install Backend

```bash
cd server
npm install
```

---

## Install Frontend

```bash
cd client
npm install
```

---

## Start Backend

```bash
npm start
```

---

## Start React Dashboard

```bash
npm run dev
```

---

## Load Chrome Extension

1. Open Chrome
2. Go to

```
chrome://extensions
```

3. Enable **Developer Mode**
4. Click **Load Unpacked**
5. Select the **extension/** folder

---

# Future Improvements

- AI productivity recommendations
- Weekly productivity reports
- Dark mode
- Pomodoro timer
- User authentication
- Cloud synchronization
- Cross-browser support
- Analytics dashboard

---

# 👩‍💻 Author

**Kratika Sharma**

GitHub: https://github.com/KratikaSharma32

LinkedIn: *(Add your LinkedIn profile here.)*

---

## ⭐ If you like this project

Please consider giving it a **Star ⭐** on GitHub.
