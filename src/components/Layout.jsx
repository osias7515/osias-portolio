// src/components/Layout.jsx
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const Layout = ({ isScrolled, isMenuOpen, toggleMenu }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header isScrolled={isScrolled} isMenuOpen={isMenuOpen} toggleMenu={toggleMenu} />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;