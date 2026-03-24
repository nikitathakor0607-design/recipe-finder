import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { RecipeProvider } from './context/RecipeContext';
import { Toaster } from 'react-hot-toast'; // Import Toaster

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Search from './pages/Search';
import Favorites from './pages/Favorites';
import RecipeDetails from './pages/RecipeDetails';
import About from './pages/About';

// Global Styles
import './App.css';

// ScrollToTop Helper Component
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <RecipeProvider>
      <Router>
        {/* ScrollToTop ensures every page starts from the header */}
        <ScrollToTop />
        
        {/* Global Toast Configuration with Luxury Gold Theme */}
        <Toaster 
          position="top-right"
          reverseOrder={false}
          gutter={8}
          toastOptions={{
            duration: 3000,
            style: {
              background: '#1a1a1a',
              color: '#fff',
              border: '1px solid #d4af37',
              borderRadius: '8px',
              fontFamily: "'Poppins', sans-serif",
              fontSize: '14px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
            },
            success: {
              iconTheme: {
                primary: '#d4af37',
                secondary: '#000',
              },
            },
          }}
        />

        <div className="app-wrapper">
          <Navbar />
          
          <main className="content-area">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<Search />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/recipe/:id" element={<RecipeDetails />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </RecipeProvider>
  );
}

export default App;