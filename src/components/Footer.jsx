import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import LegalModal from "./LegalModal";
import PrivacyPolicyContent from "./PrivacyPolicyContent";
import LegalNoticeContent from "./LegalNoticeContent";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showLegalModal, setShowLegalModal] = useState(false);

  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-8 sm:pt-16">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-8 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
              Portfolio
            </h3>
            <p className="mb-4 sm:mb-6 max-w-md text-sm sm:text-base">
              Je crée des expériences numériques exceptionnelles qui allient
              design élégant et fonctionnalité optimale pour des résultats
              percutants.
            </p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm">
              {[
                {
                  name: "whatsapp",
                  icon: "whatsapp",
                  url: "https://wa.me/+2290190321414",
                },
                {
                  name: "instagram",
                  icon: "instagram",
                  url: "https://instagram.com/manos95477",
                },
                {
                  name: "GitHub",
                  icon: "github",
                  url: "https://github.com/osias7515",
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white hover:text-blue-400 transition-colors shadow-sm"
                  aria-label={social.name}
                >
                  <i className={`fab fa-${social.icon} text-lg sm:text-xl`}></i>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-8 md:mt-0"
          >
            <h4 className="text-lg font-semibold text-white mb-3 sm:mb-4">
              Liens rapides
            </h4>
            <ul className="space-y-2 sm:space-y-3">
              {[
                { name: "Accueil", href: "/" },
                { name: "Projets", href: "/projets" },
                { name: "À propos", href: "/a-propos" },
                { name: "Contact", href: "/contact" },
              ].map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm sm:text-base hover:text-blue-400 transition-colors inline-block py-1"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 md:mt-0"
          >
            <h4 className="text-lg font-semibold text-white mb-3 sm:mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <i className="fas fa-envelope text-blue-400 mt-1 mr-3 text-sm sm:text-base"></i>
                <a
                  href="mailto:osiaskinsou@gmail.com"
                  className="text-sm sm:text-base text-gray-300 hover:text-white transition-colors break-all"
                >
                  osiaskinsou@gmail.com
                </a>
              </li>
              <li className="flex items-start">
                <i className="fas fa-phone-alt text-blue-400 mt-1 mr-3 text-sm sm:text-base"></i>
                <a
                  href="tel:+2290190321414"
                  className="text-sm sm:text-base text-gray-300 hover:text-white transition-colors"
                >
                  +229 01 90 32 14 14
                </a>
              </li>
              <li className="flex items-start">
                <i className="fas fa-map-marker-alt text-blue-400 mt-1 mr-3 text-sm sm:text-base"></i>
                <span className="text-sm sm:text-base">Cotonou, Bénin</span>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          className="pt-6 sm:pt-8 border-t border-gray-800 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="text-xs sm:text-sm text-gray-400 mb-4 px-4">
            &copy; {currentYear} Tous droits réservés | Développé avec par
            Manséaa Osias KINSOU
          </p>
          <div className="mt-4 flex items-center justify-center space-x-6">
            <button
              onClick={() => setShowPrivacyModal(true)}
              className="text-sm font-medium text-gray-400 hover:text-blue-400 transition-colors duration-200"
            >
              Politique de confidentialité
            </button>
            <span className="text-gray-600">•</span>
            <button
              onClick={() => setShowLegalModal(true)}
              className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors duration-200"
            >
              Mentions légales
            </button>
          </div>

          {/* Modals */}
          <LegalModal
            isOpen={showPrivacyModal}
            onClose={() => setShowPrivacyModal(false)}
            title="Politique de confidentialité"
          >
            <PrivacyPolicyContent />
          </LegalModal>

          <LegalModal
            isOpen={showLegalModal}
            onClose={() => setShowLegalModal(false)}
            title="Mentions Légales"
          >
            <LegalNoticeContent />
          </LegalModal>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
