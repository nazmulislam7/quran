/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import SurahList from './pages/SurahList';
import SurahDetail from './pages/SurahDetail';
import LearningCenter from './pages/LearningCenter';
import QuranAI from './pages/QuranAI';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/surahs" element={<SurahList />} />
            <Route path="/surah/:id" element={<SurahDetail />} />
            <Route path="/learn" element={<LearningCenter />} />
            <Route path="/ai-tutor" element={<QuranAI />} />
          </Routes>
        </main>
        <footer className="bg-emerald-900 text-white py-8 mt-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-lg font-medium mb-2">কুরআন শিক্ষা</p>
            <p className="text-emerald-200 text-sm">© ২০২৬ কুরআন শিক্ষা প্ল্যাটফর্ম। সকল অধিকার সংরক্ষিত।</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}
