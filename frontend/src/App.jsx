// fronted/src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer'; // ensure this file exists (assistant ne pehle suggest kiya tha)
import Home from './pages/Home';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

export default function App(){
  return (
    <div className="app-root">
      {/* Skip link for keyboard users */}
      <a href="#content" className="skip-link" style={{
        position: 'absolute',
        left: -9999,
        top: 'auto',
        width: 1,
        height: 1,
        overflow: 'hidden'
      }}>Skip to content</a>

      <Navbar />

      <main id="content" className="container" role="main" style={{paddingTop:20, paddingBottom:40}}>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/projects" element={<Projects/>} />
          <Route path="/contact" element={<Contact/>} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
