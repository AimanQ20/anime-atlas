# Quick Setup Guide

## Step-by-Step Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Copy assets:**
   ```powershell
   .\copy-assets.ps1
   ```
   Or manually copy:
   - `images/` → `public/images/`
   - `pics/` → `public/pics/`
   - `fonts/` → `public/fonts/`

3. **Configure Firebase** (optional, for contact form):
   - Edit `src/services/firebase.js`
   - Add your Firebase config

4. **Configure AI Chat** (optional):
   - Edit `src/components/AIChatBox.jsx`
   - Add your Hugging Face token (line 30)

5. **Start development server:**
   ```bash
   npm run dev
   ```

6. **Open browser:**
   Navigate to `http://localhost:3000`

## Important Notes

- All images must be in the `public/` folder for Vite to serve them correctly
- The contact form requires Firebase configuration to work
- The AI chat requires a Hugging Face token (or will use fallback responses)
- All original design, colors, and layout have been preserved exactly

## Troubleshooting

**Images not showing?**
- Make sure you copied images to `public/images/` and `public/pics/`
- Check that image paths in JSON files start with `/images/` or `/pics/`

**Firebase errors?**
- Make sure Firestore is enabled in your Firebase project
- Check that your Firebase config is correct

**Build errors?**
- Run `npm install` again
- Check that all dependencies are installed

