// src/components/Header.jsx
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Home, Code, User, Mail, ArrowRight } from "lucide-react";

const Header = ({ isScrolled, isMenuOpen, toggleMenu }) => {
  const [mounted, setMounted] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  const navLinks = [
    { name: "Accueil", href: "/", icon: <Home size={20} className="mr-3" /> },
    {
      name: "Projets",
      href: "/projets",
      icon: <Code size={20} className="mr-3" />,
    },
    {
      name: "À propos",
      href: "/a-propos",
      icon: <User size={20} className="mr-3" />,
    },
    {
      name: "Contact",
      href: "/contact",
      icon: <Mail size={20} className="mr-3" />,
    },
  ];

  return (
    <>
      <header
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-md shadow-md py-2"
            : "bg-transparent py-4"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-center">
            {mounted && (
              <Link to="/" className="flex items-center">
                {/* Logo texte en desktop */}
                <span className="hidden md:block text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
                  Portfolio
                </span>

                {/* Logo image en mobile */}
                <img
                  src="/photo.jpg"
                  alt="Portfolio"
                  className="md:hidden w-12 h-12 rounded-full object-cover ring-2 ring-blue-500 ring-offset-2"
                />
              </Link>
            )}

            <nav className="hidden md:block">
              <ul className="flex space-x-8">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className={`font-medium transition-colors duration-200 ${
                        location.pathname === link.href
                          ? "text-blue-600"
                          : "text-gray-700 hover:text-blue-600"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              className="md:hidden p-2 text-gray-700 hover:text-blue-600 transition-colors"
              onClick={toggleMenu}
              aria-label="Menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Overlay et menu mobile */}
      {mounted && (
        <>
          {/* Overlay sombre */}
          <div
            className={`md:hidden fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
              isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            onClick={toggleMenu}
          />

          {/* Menu latéral */}
          <div
            className={`md:hidden fixed inset-y-0 left-0 w-72 bg-gradient-to-b from-gray-900 to-gray-800 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
              isMenuOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            {/* En-tête du menu */}
            <div className="h-20 flex items-center px-6 border-b border-gray-700">
              <div className="flex items-center">
                <img
                  src="/photo.jpg"
                  alt="Portfolio"
                  className="w-10 h-10 rounded-full object-cover mr-3"
                />
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  Menu
                </span>
              </div>
            </div>

            {/* Navigation */}
            <nav className="p-4">
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className={`group flex items-center py-3 px-4 rounded-xl transition-all duration-200 ${
                        location.pathname === link.href
                          ? "bg-gradient-to-r from-blue-600/20 to-cyan-500/20 text-white"
                          : "text-gray-300 hover:bg-gray-700/50 hover:text-white"
                      }`}
                      onClick={() => toggleMenu()}
                    >
                      <span
                        className={`transition-transform duration-200 ${
                          location.pathname === link.href
                            ? "text-blue-400"
                            : "text-gray-400 group-hover:text-blue-400"
                        }`}
                      >
                        {link.icon}
                      </span>
                      <span className="font-medium">{link.name}</span>
                      <ArrowRight
                        size={16}
                        className={`ml-auto transition-transform duration-200 ${
                          location.pathname === link.href
                            ? "opacity-100"
                            : "opacity-0 group-hover:opacity-100"
                        }`}
                      />
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Pied de page du menu */}
              <div className="mt-8 pt-6 border-t border-gray-700">
                <p className="text-center text-sm text-gray-400">
                  © {new Date().getFullYear()} Portfolio
                </p>
              </div>
            </nav>
          </div>
        </>
      )}
    </>
  );
};

export default Header;
