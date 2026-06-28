import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingWhatsApp from './FloatingWhatsApp';
import { HelmetProvider } from 'react-helmet-async';
import './Layout.css';

const Layout = ({ children }) => {
  return (
    <HelmetProvider>
      <div className="layout">
        <Navbar />
        <main className="main-content">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </HelmetProvider>
  );
};

export default Layout;
