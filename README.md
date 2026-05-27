# 💍 Aryan & Priya — Wedding Website

A premium, fully animated wedding website built with **React + Vite + Tailwind CSS + Framer Motion**.

**Theme:** Celestial Dark Luxury — midnight navy, champagne gold, glassmorphism.

---

## ✨ Features

- 🌌 **Celestial dark luxury** design — totally unique, zero template vibes
- 🎬 Animated loading screen with entrance transitions
- ⏱ Real-time countdown timer to the wedding date
- 🌟 Canvas-based animated star field background
- 📖 Zig-zag alternating love story timeline
- 🎉 4-event cards with hover glow + tilt effects
- 🖼 Masonry gallery + Swiper slider with lightbox
- 📝 RSVP form with floating labels + confetti celebration
- 🗺 Google Maps embed with dark filter
- 🎵 Music toggle button (animated bars)
- 🖱 Custom animated cursor (desktop)
- 📱 Fully mobile responsive
- 🚀 Vercel deploy-ready

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
cd wedding-website
npm install
```

### 2. Start dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production

```bash
npm run build
```

---

## 🛠 Customization

### Couple & Event Details
Edit **`src/utils/constants.js`** to update:
- Couple names and wedding date
- Event details (Haldi, Mehendi, Wedding, Reception)
- Love story timeline
- Gallery images
- Venue details

### EmailJS Setup (RSVP)
1. Sign up at [emailjs.com](https://emailjs.com)
2. Create a service + email template
3. Update in `src/utils/constants.js`:
```js
export const EMAILJS_CONFIG = {
  serviceId: "your_service_id",
  templateId: "your_template_id",
  publicKey: "your_public_key",
};
```
4. In `src/sections/RSVP.jsx`, uncomment the `emailjs.sendForm(...)` call

### Gallery Images
Replace the Unsplash URLs in `GALLERY_IMAGES` with your real photos.

### Background Music
Place an MP3 at `public/music.mp3` and update `MusicToggle.jsx` to load and play it.

### Colors
All colors are defined in CSS variables in `src/index.css`:
```css
:root {
  --gold: #d4a96a;
  --gold-light: #e8c99a;
  --midnight: #08081a;
}
```

---

## 📁 Folder Structure

```
src/
├── components/
│   ├── AnimatedCursor.jsx    # Custom mouse cursor
│   ├── CountdownTimer.jsx    # Live countdown
│   ├── LoadingScreen.jsx     # Entrance animation
│   ├── MusicToggle.jsx       # Audio player button
│   ├── Navbar.jsx            # Sticky navigation
│   ├── StarField.jsx         # Canvas star animation
│   └── WaveDivider.jsx       # SVG section dividers
├── sections/
│   ├── Hero.jsx              # Fullscreen hero
│   ├── LoveStory.jsx         # Timeline section
│   ├── Events.jsx            # 4-event cards
│   ├── Gallery.jsx           # Masonry + Swiper
│   ├── RSVP.jsx              # Form + EmailJS
│   ├── Location.jsx          # Map + venue details
│   └── Footer.jsx            # Footer + WhatsApp
├── hooks/
│   ├── useCountdown.js       # Countdown logic
│   └── useScrollAnimation.js # Framer Motion helpers
├── utils/
│   └── constants.js          # All data & config
├── App.jsx
├── main.jsx
└── index.css
```

---

## ☁️ Deploy to Vercel

### Option A — Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option B — GitHub + Vercel Dashboard
1. Push to GitHub
2. Import repo at [vercel.com](https://vercel.com)
3. Framework: **Vite**, Build: `npm run build`, Output: `dist`
4. Click Deploy ✓

---

## 📦 Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 18 | UI framework |
| Vite | 5 | Build tool |
| Tailwind CSS | 3 | Styling |
| Framer Motion | 11 | Animations |
| Swiper.js | 11 | Gallery slider |
| EmailJS | 4 | RSVP emails |
| react-confetti | 6 | RSVP success |
| react-hot-toast | 2 | Notifications |

---

## 📱 Responsive Breakpoints

- Mobile: `< 640px` — vertical layout, no custom cursor
- Tablet: `640px–1024px` — 2-column grid
- Desktop: `> 1024px` — full layout with all effects

---

## 💎 Credits

Designed & built with love. Powered by Unsplash images (placeholder — replace with actual couple photos).

*Made with ♡ for Aryan & Priya*
