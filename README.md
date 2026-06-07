# 📸 VisualVault

**VisualVault** is a premium, unified media search and curation engine that lets you explore high-quality photos, videos, and GIFs from multiple creative sources in a single, fluid interface. Built with **React 19**, **Vite**, **Redux Toolkit**, and **Tailwind CSS v4**, the app connects to the **Unsplash**, **Pexels**, and **Giphy** APIs to provide a seamless search and preview experience. It also features a client-side curation space ("My Vault") to bookmark your favorite items locally.

---

## ✨ Features

- **🔍 Unified Multi-Source Search:**
  - **Photos:** Powered by [Unsplash API](https://unsplash.com/developers).
  - **Videos:** Powered by [Pexels API](https://www.pexels.com/api/) (with hover-triggered autoplay previews).
  - **GIFs:** Powered by [Giphy API](https://developers.giphy.com/).
- **⚡ Dynamic Video Previews:** Hovering over video cards automatically plays a muted, looping preview.
- **🖼️ Premium Split-Stage Lightbox:**
  - Click any card to open a detailed view.
  - Left side showcases the high-resolution media (photos, video player, or GIF).
  - Right side hosts a curation panel displaying creator avatars, portfolio links, and action buttons.
- **💾 "My Vault" (Local Collections):**
  - Add photos, videos, or GIFs to your personal collection with a single click.
  - Stored locally in your browser (`localStorage`) using Redux state persistence.
  - Filter your vault items by type (All, Photos, Videos, or GIFs) or search through them locally.
- **🎨 Modern Glassmorphic UI:** Smooth hover animations, HSL-tailored gradients, custom spring-like buttons, and responsive grid layouts.

---

## 🛠️ Tech Stack

- **Frontend Core:** [React 19](https://react.dev/) & [Vite](https://vite.dev/) (for blazing-fast Hot Module Replacement)
- **State Management:** [Redux Toolkit](https://redux-toolkit.js.org/) (for unified query, results, and collections management)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (modern utility-first styling)
- **Icons:** [Lucide React](https://lucide.dev/) (sleek, lightweight iconography)
- **HTTP Client:** [Axios](https://axios-http.com/)

---

## 🚀 Getting Started

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) (v18+) and `npm` installed.

### 2. Obtain API Keys
You will need API keys from the following platforms:
- **Unsplash:** [Unsplash Developer Portal](https://unsplash.com/developers) (Access Key)
- **Pexels:** [Pexels API Documentation](https://www.pexels.com/api/) (API Key)
- **Giphy:** [Giphy Developers Console](https://developers.giphy.com/) (SDK/API Key)

### 3. Setup Environment Variables
Create a `.env` file in the root directory and add your API keys:

```env
VITE_UNSPLASH_KEY=your_unsplash_access_key
VITE_PEXELS_KEY=your_pexels_api_key
VITE_GIPHY_KEY=your_giphy_api_key
```

### 4. Installation
Install the project dependencies:
```bash
npm install
```

### 5. Running Locally
Launch the Vite development server:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 6. Building for Production
Create an optimized production build:
```bash
npm run build
```
Preview the built app locally:
```bash
npm run preview
```

---

## 📁 Project Structure

```text
src/
├── api/
│   └── mediaApi.js          # API callers for Unsplash, Pexels, and Giphy
├── components/
│   ├── LightboxModal.jsx    # Split-stage detailed view modal
│   ├── Navbar.jsx           # Header with branding and search entry
│   ├── ResultCard.jsx       # Individual media card handling hover states & video play
│   ├── ResultGrid.jsx       # Masonry style grid layout for items
│   ├── SearchBar.jsx        # Sleek search form linking to Redux actions
│   └── Tabs.jsx             # Category switching (Photos, Videos, GIFs, Vault)
├── pages/
│   └── CollectionPage.jsx   # Curation hub for saved vault items with filters
├── redux/
│   ├── features/
│   │   ├── collectionSlice.js  # Redux slice handling bookmarks & localStorage sync
│   │   └── searchSlice.js      # Redux slice handling API states & active search query
│   └── store.js             # Redux Store configuration
├── App.css                  # Custom styling overrides
├── App.jsx                  # Main router and shell layout
├── index.css                # Tailwind imports & baseline variables
└── main.jsx                 # React entry point
```

---

## 🔒 License

Built by [Abdullah Farooqui](https://github.com/abdullahfarooqui). This project is open-source and free to modify. Let me know if you run into any issues or want to contribute!
