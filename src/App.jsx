import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RegistryProvider } from './context/RegistryContext';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';

// Import original CSS styling
import './css/style.css';
import './css/form.css';
import './css/components.css';
import './css/responsive.css';

export default function App() {
  return (
    <RegistryProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/registrations" element={<Dashboard />} />
        </Routes>
      </BrowserRouter>
    </RegistryProvider>
  );
}
