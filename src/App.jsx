import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Items from './pages/Items.jsx';
import Movies from './pages/Movies.jsx';
import Series from './pages/Series.jsx';
import ItemDetails from './pages/ItemDetails.jsx';
import Diary from './pages/Diary.jsx';
import About from './pages/About.jsx';
import NotFound from './pages/NotFound.jsx';

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/items" element={<Items />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/series" element={<Series />} />
        <Route path="/items/:id" element={<ItemDetails />} />
        <Route path="/diary" element={<Diary />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <footer className="site-footer">
        <div className="footer-brand">lemonade<span>.</span></div>
        <p>A little corner for the stories that stay.</p>
        <span>Made with a little love · 2026</span>
      </footer>
    </div>
  );
}

export default App;
