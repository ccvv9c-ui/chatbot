# Global Rescue Guide - PRD

## App Overview
**App Name**: Global Rescue Guide / دليل الإنقاذ العالمي  
**Developer**: Jafar Al-Sadiq Al-Abadi / جعفر الصادق العبادي  
**Company**: Jafar Electronic Office  
**Version**: 1.0.0  
**Date Created**: April 2026

## Architecture
- **Frontend**: React 18 + Vite 8 (web app, mobile-first 430px)
- **Backend**: FastAPI (minimal health endpoint)
- **Storage**: 100% Offline - all content in JS constants (no database)
- **Routing**: React Router v7
- **Styling**: Tailwind CSS v3 + CSS custom properties
- **Fonts**: IBM Plex Sans (Latin) + Cairo (Arabic/RTL)

## Core Requirements (Static)
1. ✅ 100% Offline - no internet required for any feature
2. ✅ Multi-Language: English, Arabic (RTL), Spanish, French
3. ✅ Dark/Light Mode with auto-detect + manual toggle
4. ✅ Mobile-First Design (430px max-width)
5. ✅ High-contrast accessible design
6. ✅ CPR Haptic Metronome at 100 BPM
7. ✅ Smart Decision Tree (3-tap path)
8. ✅ Progressive Step-by-Step guides
9. ✅ Offline GPS Coordinates
10. ✅ Emergency Sound (Siren/Whistle/SOS)
11. ✅ About Developer page (Jafar Electronic Office)

## Emergency Categories
1. **CPR** (Cardiovascular) - 8 steps + metronome
2. **Bleeding & Trauma** - 5 steps
3. **Respiratory** (Choking/Drowning) - 4 steps
4. **Environmental** (Burns/Heatstroke/Frostbite/Poisoning) - 4 steps
5. **Bites & Stings** (Snake/Spider/Insect) - 4 steps
6. **Natural Disasters** (Earthquake/Flood/Fire) - 4 steps

## What's Been Implemented (April 2026)
- Complete React + Vite project setup at /app/frontend
- All 6 emergency categories with comprehensive content in 4 languages
- CPR Metronome component (100 BPM, beat count, timer, cycle counter, haptic)
- Smart Decision Tree with 3-level navigation
- Progressive Step Guide with CRITICAL badges, tip toggles, dot navigation
- GPS Screen using navigator.geolocation API
- Emergency Sound using Web Audio API (Siren, Whistle, SOS morse)
- Multi-language context (auto-detect device language)
- Dark/Light theme context (auto-detect system preference)
- RTL support for Arabic using CSS logical properties
- Bottom navigation (5 tabs)
- About Developer page with Jafar Electronic Office details

## Testing Status (April 2026)
- All 18 test scenarios PASSED (100% success rate)
- Home screen: ✅
- Language switching (EN/AR/ES/FR): ✅
- Dark mode toggle: ✅
- CPR Metronome: ✅
- Decision Tree: ✅
- Step guides navigation: ✅
- GPS screen: ✅
- Emergency sound: ✅
- About page: ✅

## File Structure
```
/app/frontend/
├── src/
│   ├── App.jsx (Router + AppShell)
│   ├── main.jsx
│   ├── index.css (CSS variables + base styles)
│   ├── contexts/
│   │   ├── ThemeContext.jsx
│   │   └── LanguageContext.jsx
│   ├── data/
│   │   ├── translations.js (UI strings × 4 languages)
│   │   ├── emergencyData.js (all emergency content × 4 languages)
│   │   └── decisionTree.js (3-level decision structure)
│   ├── components/
│   │   ├── CategoryIcons.jsx (SVG icons)
│   │   ├── BottomNav.jsx
│   │   ├── Metronome.jsx (CPR 100 BPM)
│   │   └── EmergencySound.jsx (Web Audio API)
│   └── screens/
│       ├── HomeScreen.jsx
│       ├── CategoryScreen.jsx
│       ├── StepScreen.jsx
│       ├── CPRScreen.jsx
│       ├── DecisionTreeScreen.jsx
│       ├── GPSScreen.jsx
│       ├── SoundScreen.jsx
│       └── AboutScreen.jsx
/app/backend/
└── server.py (minimal FastAPI health endpoint)
```

## Prioritized Backlog

### P0 - Done
- All core features implemented and tested

### P1 - Next Phase
- Expo React Native mobile version for APK/IPA build
- App store submission guide
- Offline maps integration (static city maps)

### P2 - Future
- Video tutorials embedded offline
- First aid quizzes
- Emergency contacts list
- Nearby hospital finder (offline pre-loaded data)
- Print-friendly emergency cards
- SMS/WhatsApp location sharing

## Notes
- The app runs on port 3000 via `yarn start` → `vite --port 3000 --host 0.0.0.0`
- No authentication required
- All content served from local JS constants
- GPU/device language: navigator.language → auto-select from [en, ar, es, fr]
