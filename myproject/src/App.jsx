import React from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Connect from "./Connect";
import Game from "./Game";
import  "./Nav.css";


function App() {
  return (
    <BrowserRouter>
      {/* Navigation Menu */}
      <nav className="nav-bar">
        <div className="nav-title">Galaxy Flower yarn</div>
        <div className="nav-link">
        <NavLink to="/" className="nav-item">Home</NavLink> | 
        <NavLink to="/about" className="nav-item">About</NavLink> | 
        <NavLink to="/contact" className="nav-item">Contact</NavLink>|
        <NavLink to="/game" className="nav-item">Game</NavLink>
        </div>
      </nav>

      {/* Pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Connect />} />
        <Route path="game" element={<Game />} />
      </Routes>

      {/* Optional Card display */}
    
    </BrowserRouter>
  );
}

export default App;
