# Global Rescue Guide — PRD

## Original Problem Statement
Build a professional, offline-first mobile application titled "Global Rescue Guide" developed by "Jafar Electronic Office".

## Core Requirements
- Comprehensive medical-grade first-aid instructions (Cardiovascular, Bleeding, Respiratory, Environmental, Bites, Disasters)
- Haptic/Visual CPR Metronome (100-120 BPM) with screen flash
- Offline GPS coordinates dashboard with Share (WhatsApp/SMS)
- 3-tap Smart Decision Tree
- Emergency sounds / sirens
- 100% offline (local JSON data)
- 4 languages (Arabic, English, Spanish, French) with auto-detect and manual switch
- Light/Dark/High-Contrast modes
- Android APK/iOS IPA output (implemented as offline PWA with install guide)

## Tech Stack
- React + Vite (PWA)
- Tailwind CSS
- React Router v6
- Local JSON (zero backend)
- HTML5 Geolocation API
- HTML5 Vibration API

## Architecture
```
/app/frontend/src/
├── components/
│   ├── BottomNav.jsx
│   ├── CategoryIcons.jsx
│   ├── EmergencySound.jsx
│   └── Metronome.jsx (with onBeat callback for CPR flash)
├── contexts/
│   ├── LanguageContext.jsx (4 langs)
│   └── ThemeContext.jsx (light/dark + isHighContrast + toggleContrast)
├── data/
│   ├── decisionTree.js
│   ├── emergencyData.js (6 categories with full medical steps)
│   ├── subcategoryData.js (8 detailed scenario guides)
│   └── translations.js (EN/AR/ES/FR - complete)
├── screens/
│   ├── AboutScreen.jsx (PWA install guide + high contrast toggle + Jafar branding)
│   ├── BreatheScreen.jsx (NEW - breathing animation 4-2-6 pattern)
│   ├── CPRScreen.jsx (with beat flash overlay)
│   ├── CategoryScreen.jsx (subcategory clickable buttons)
│   ├── DecisionTreeScreen.jsx
│   ├── GPSScreen.jsx (real geolocation + WhatsApp/SMS share)
│   ├── HomeScreen.jsx (Decision Tree card + Breathe button + 6 categories)
│   ├── SoundScreen.jsx
│   ├── StepScreen.jsx
│   └── SubcategoryStepScreen.jsx (NEW - uses subcategoryData)
├── App.jsx (routes including /breathe, /subcategory/:subId/steps)
├── index.css (CSS vars, high-contrast class, breathe animations)
└── main.jsx
```

## Subcategory Data (8 detailed scenario guides)
- `choking_adult` - Heimlich maneuver adult
- `choking_infant` - Infant back blows
- `drowning` - Water rescue + CPR
- `burns` - Thermal burns classification
- `heatstroke` - Heat emergency cooling
- `snakebite` - Venom first aid
- `fractures` - Bone fracture + splinting (NEW)
- `spider_bite` - Spider/scorpion sting (NEW)

## What's Implemented ✅
- [2025] Full app scaffolding, PWA config, routing
- [2025] 4-language system (AR/EN/ES/FR) with RTL
- [2025] Dark/Light theme toggle with localStorage
- [2025] 6 category screens with medical-grade content
- [2025] CPR Metronome with Vibration API + screen flash
- [2025] GPS Screen with real Geolocation API + WhatsApp/SMS share
- [2025] Smart Decision Tree screen
- [2025] Emergency sound/siren screen
- [2025] BreatheScreen (NEW) - calming breathing animation
- [2025] High Contrast mode toggle (isHighContrast CSS class)
- [2025] PWA Install Guide in About page (iOS/Android/APK)
- [2025] Jafar Electronic Office professional branding
- [2025] Subcategory clickable navigation (8 detailed guides)
- [2025] Fractures & Spider/Scorpion detailed medical content (NEW)
- [2025] Complete translations for all new keys in 4 languages

## P0 Remaining
- None critical

## P1 Upcoming
- Sound screen could have more variety (currently uses Web Audio API tones)
- Decision tree could have more branches/depth

## P2 Backlog / Future
- Service Worker offline caching improvements
- Add bookmark/favorites for emergency guides
- PWA manifest icon polish
- Animated page transitions
- Add more subcategory detail content (frostbite, poisoning, earthquake, flood, fire)
