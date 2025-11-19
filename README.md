# Anime Atlas
Anime Atlas is a React/Vite experience that guides visitors through anime-inspired destinations, food, culture, and curated genre pages. The site now includes a real-time AI chat buddy for quick recommendations and trivia.

## APIs & Endpoints
- **Groq Chat Completions (Llama 3.1 8B Instant)**  
  `POST https://api.groq.com/openai/v1/chat/completions`  
  Powers the floating Anime Atlas AI helper for recommendations and trivia.

## Setup & Run
1. Clone the repo and install packages:
   ```
   npm install
   ```
2. Create a `.env` file in the project root and add your Groq key:
   ```
   VITE_GROQ_API_KEY=your_groq_api_key
   ```
3. Start the dev server:
   ```
   npm run dev
   ```
4. Open the shown localhost URL to browse Anime Atlas. The floating red chat button launches the AI helper.

## Team Contributions
- **Aiman Qureshi** – Converted the static HTML flow to React, set up navigation, and shipped the Food, Places, and Culture pages. Also refreshed the branding by changing the logo and embedding the hero video.
- **Noor Amir** – Built the AI chat system using Groq api key, wired up the favorites experience, and integrated Firebase plus additional data/API helpers.

