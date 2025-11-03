import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { BottomNavigation } from './components/layout/BottomNavigation';
import { AddDealModal } from './components/deals/AddDealModal';
import { Deals } from './pages/Deals';
import { Search } from './pages/Search';

function App() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-white dark:bg-black">
          <Routes>
            <Route path="/" element={<Deals />} />
            <Route path="/deals" element={<Deals />} />
            <Route path="/search" element={<Search />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <BottomNavigation onAddClick={() => setIsAddModalOpen(true)} />
          <AddDealModal
            isOpen={isAddModalOpen}
            onClose={() => setIsAddModalOpen(false)}
          />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;