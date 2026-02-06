import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-gray-100">
      {/* Header */}
      <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link
            to="/"
            className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors"
          >
            <Home className="w-5 h-5" />
            <span>Retour à l'accueil</span>
          </Link>
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Politique de confidentialité
          </h1>
        </div>
      </header>

      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="py-12 px-4"
      >
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-md p-8"
          >
            <h1 className="text-3xl font-bold text-gray-900 mb-8">
              Politique de confidentialité
            </h1>

            <div className="prose max-w-none">
              <p className="text-gray-700 mb-6">
                Dernière mise à jour : 30/01/2024
              </p>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  1. Introduction
                </h2>
                <p className="text-gray-700 mb-4">
                  Manséaa Osias KINSOU (« nous », « notre » ou « nos ») s'engage
                  à protéger et respecter votre vie privée. Cette politique de
                  confidentialité explique comment nous recueillons, utilisons
                  et protégeons vos données personnelles.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  2. Données que nous collectons
                </h2>
                <p className="text-gray-700 mb-4">
                  Nous pouvons collecter et traiter les données suivantes :
                </p>
                <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
                  <li>
                    Les informations que vous nous fournissez via le formulaire
                    de contact (nom, adresse e-mail, message)
                  </li>
                  <li>
                    Les données de navigation et d'utilisation de notre site web
                  </li>
                  <li>
                    Les informations techniques, y compris l'adresse IP, le type
                    de navigateur, la localisation
                  </li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  3. Utilisation de vos données
                </h2>
                <p className="text-gray-700 mb-4">
                  Nous utilisons vos données pour :
                </p>
                <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
                  <li>Répondre à vos demandes de contact</li>
                  <li>Améliorer notre site web et nos services</li>
                  <li>
                    Vous envoyer des informations relatives à nos services
                    (uniquement avec votre consentement)
                  </li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  4. Partage de vos données
                </h2>
                <p className="text-gray-700 mb-4">
                  Nous ne partageons pas vos données personnelles avec des
                  tiers, sauf :
                </p>
                <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
                  <li>Avec votre consentement explicite</li>
                  <li>Lorsque la loi l'exige</li>
                  <li>
                    Pour protéger nos droits ou la sécurité de nos utilisateurs
                  </li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  5. Sécurité des données
                </h2>
                <p className="text-gray-700 mb-4">
                  Nous mettons en œuvre des mesures de sécurité techniques et
                  organisationnelles appropriées pour protéger vos données
                  contre tout accès non autorisé, altération, divulgation ou
                  destruction.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  6. Vos droits
                </h2>
                <p className="text-gray-700 mb-4">
                  Conformément à la réglementation sur la protection des
                  données, vous disposez des droits suivants :
                </p>
                <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
                  <li>Droit d'accès à vos données personnelles</li>
                  <li>Droit de rectification de vos données</li>
                  <li>Droit à l'effacement de vos données</li>
                  <li>Droit à la limitation du traitement</li>
                  <li>Droit à la portabilité des données</li>
                  <li>Droit d'opposition</li>
                </ul>
                <p className="text-gray-700">
                  Pour exercer ces droits, veuillez nous contacter à l'adresse :
                  osiaskinsou@gmail.com
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  7. Modifications de la politique de confidentialité
                </h2>
                <p className="text-gray-700">
                  Nous nous réservons le droit de modifier cette politique de
                  confidentialité à tout moment. Les modifications prendront
                  effet dès leur publication sur cette page.
                </p>
              </section>
            </div>
          </motion.div>
        </div>
      </motion.main>

      {/* Footer */}
      <footer className="bg-gray-900/50 border-t border-gray-800 py-6">
        <div className="container mx-auto px-4 text-center text-gray-400 text-sm">
          <div className="flex justify-center space-x-6 mb-4">
            <Link
              to="/mentions-legales"
              className="hover:text-blue-400 transition-colors"
            >
              Mentions légales
            </Link>
            <span>•</span>
            <Link
              to="/politique-de-confidentialite"
              className="text-blue-400 font-medium"
            >
              Politique de confidentialité
            </Link>
          </div>
          <p>
            {" "}
            {new Date().getFullYear()} Manséaa Osias KINSOU. Tous droits
            réservés.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default PrivacyPolicy;
