# Anime Atlas - React Project

A React-based anime discovery website converted from a static HTML/CSS project.

## Features

- ✅ 6 Pages: Home, About, Contact, Fantasy, Slice of Life, Thriller
- ✅ React Router for navigation
- ✅ Tailwind CSS for styling
- ✅ Search/Filter functionality
- ✅ Theme Toggle with Local Storage
- ✅ Firebase Contact Form
- ✅ Public API Integration (Jikan API for anime data)
- ✅ Video Section (YouTube embed)
- ✅ AI Chat Box on Homepage
- ✅ All static data loaded from JSON files

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Copy Assets

**Option 1: Use the PowerShell script (Windows)**
```powershell
.\copy-assets.ps1
```

**Option 2: Manual copy**
Copy your images and fonts to the appropriate folders:
- Copy `images/` folder contents to `public/images/`
- Copy `pics/` folder contents to `public/pics/`
- Copy `fonts/` folder contents to `public/fonts/`

### 3. Firebase Configuration

1. Create a Firebase project at https://firebase.google.com
2. Enable Firestore Database
3. Update `src/services/firebase.js` with your Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-auth-domain",
  projectId: "your-project-id",
  storageBucket: "your-storage-bucket",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
}
```

### 4. AI Chat Configuration (Optional)

The AI chat uses Hugging Face API. To enable it:
1. Get a free token from https://huggingface.co
2. Update the token in `src/components/AIChatBox.jsx` (line 30)

### 5. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### 6. Build for Production

```bash
npm run build
```

## Project Structure

```
/src
  /components      # Reusable components (Header, Footer, Cards, etc.)
  /pages           # Page components
  /data            # JSON data files
  /services        # Firebase and other services
  /assets          # Local assets (if needed)
  /hooks           # Custom React hooks
/public
  /images          # Static images
  /pics            # Anime pictures
  /fonts           # Custom fonts
```

## Pages

- **Home** (`/`) - Main landing page with discover banner, cards, video, and AI chat
- **About** (`/about`) - About page
- **Contact** (`/contact`) - Contact form with Firebase integration
- **Fantasy** (`/fantasy`) - Fantasy anime genre page
- **Slice of Life** (`/slice-of-life`) - Slice of life anime genre page
- **Thriller** (`/thriller`) - Thriller anime genre page

## Technologies Used

- React 19
- React Router DOM
- Vite
- Tailwind CSS
- Firebase (Firestore)
- Jikan API (for anime data)

## Notes

- All original design, colors, fonts, and layout have been preserved
- All static data is loaded from JSON files in `/src/data`
- Images should be placed in `/public` folder for proper Vite handling

