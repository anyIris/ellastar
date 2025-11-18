import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './i18n';
import './App.css';

// Layout Components
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';

// Page Components
import Home from './pages/Home';
import Innovation from './pages/Innovation';
import ProductDetail from './pages/ProductDetail';
import Business from './pages/Business';
import BusinessDetail from './pages/BusinessDetail';
import Support from './pages/Support';
import About from './pages/About';
import ContactUs from './pages/ContactUs';
import Academy from './pages/Academy';
import Events from './pages/Events';
import Financing from './pages/Financing';
import Partners from './pages/Partners';

function App() {
  const { i18n } = useTranslation();

  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/innovation" element={<Innovation />} />
            <Route path="/innovation/:productId" element={<ProductDetail />} />
            <Route path="/business" element={<Business />} />
            <Route path="/business/:businessType" element={<BusinessDetail />} />
            <Route path="/support" element={<Support />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/academy" element={<Academy />} />
            <Route path="/events" element={<Events />} />
            <Route path="/financing" element={<Financing />} />
            <Route path="/partners" element={<Partners />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
