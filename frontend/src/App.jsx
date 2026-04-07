import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import BottomNav from './components/BottomNav';
import HomeScreen from './screens/HomeScreen';
import CategoryScreen from './screens/CategoryScreen';
import StepScreen from './screens/StepScreen';
import CPRScreen from './screens/CPRScreen';
import DecisionTreeScreen from './screens/DecisionTreeScreen';
import GPSScreen from './screens/GPSScreen';
import SoundScreen from './screens/SoundScreen';
import AboutScreen from './screens/AboutScreen';
import BreatheScreen from './screens/BreatheScreen';
import SubcategoryStepScreen from './screens/SubcategoryStepScreen';

function AppShell() {
  return (
    <div
      style={{ background: '#18181B' }}
      className="flex items-center justify-center min-h-screen"
    >
      <div className="mx-auto w-full max-w-[430px] min-h-screen relative shadow-2xl overflow-x-hidden flex flex-col bg-[var(--background)] text-[var(--text-primary)]">
        <div className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/category/:id" element={<CategoryScreen />} />
            <Route path="/category/:id/steps" element={<StepScreen />} />
            <Route path="/category/:id/cpr" element={<CPRScreen />} />
            <Route path="/subcategory/:subId/steps" element={<SubcategoryStepScreen />} />
            <Route path="/breathe" element={<BreatheScreen />} />
            <Route path="/decision" element={<DecisionTreeScreen />} />
            <Route path="/gps" element={<GPSScreen />} />
            <Route path="/sound" element={<SoundScreen />} />
            <Route path="/about" element={<AboutScreen />} />
          </Routes>
        </div>
        <BottomNav />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}
