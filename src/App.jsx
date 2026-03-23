import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { RecipeProvider } from './context/RecipeContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Search from './pages/Search';
import Favorites from './pages/Favorites';
import RecipeDetails from './pages/RecipeDetails';
import About from './pages/About'; // નવી ફાઈલ ઈમ્પોર્ટ કરી

// Global Styles
import './App.css';

function App() {
  return (
    <RecipeProvider>
      <Router>
        <div className="app-wrapper">
          <Navbar />
          
          <main className="content-area">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<Search />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/recipe/:id" element={<RecipeDetails />} />
              <Route path="/about" element={<About />} /> {/* નવી રૂટ એડ કરી */}
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </RecipeProvider>
  );
}

export default App;