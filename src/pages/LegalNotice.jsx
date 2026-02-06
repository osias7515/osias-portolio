import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Home, Mail, MapPin, Phone } from "lucide-react";

const LegalNotice = () => {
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
            Mentions Légales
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
              Mentions Légales
            </h1>

            <div className="prose max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  1. Éditeur du site
                </h2>
                <p className="text-gray-700 mb-2">Manséaa Osias KINSOU</p>
                <p className="text-gray-700 mb-2">
                  Étudiant en Licence Professionnelle
                </p>
                <p className="text-gray-700 mb-2">UATM GASA</p>
                <p className="text-gray-700 mb-4">Cotonou, Bénin</p>
                <p className="text-gray-700">
                  Email:{" "}
                  <a
                    href="mailto:osiaskinsou@gmail.com"
                    className="text-blue-600 hover:underline"
                  >
                    osiaskinsou@gmail.com
                  </a>
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  2. Hébergement
                </h2>
                <p className="text-gray-700 mb-2">Ce site est hébergé par :</p>
                <p className="text-gray-700">[Vercel]</p>
                <p className="text-gray-700">
                  https://vercel.com/ site de l'hebégeur
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  3. Propriété intellectuelle
                </h2>
                <p className="text-gray-700 mb-4">
                  L'ensemble des éléments constituant le présent site (textes,
                  images, logos, vidéos, sons, etc.) est la propriété exclusive
                  de Manséaa Osias KINSOU ou de ses partenaires. Toute
                  reproduction, représentation, utilisation ou adaptation, sous
                  quelque forme que ce soit, de tout ou partie des éléments du
                  site sans l'accord préalable et écrit de l'éditeur est
                  strictement interdite et constituerait un acte de contrefaçon
                  sanctionné par les articles L.335-2 et suivants du Code de la
                  propriété intellectuelle.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  4. Responsabilité
                </h2>
                <p className="text-gray-700 mb-4">
                  Malgré tout le soin apporté à la réalisation de ce site et à
                  son actualisation régulière, des erreurs peuvent s'être
                  glissées dans les informations et/ou documents présents.
                  L'utilisateur du site reconnaît utiliser ces informations sous
                  sa responsabilité exclusive.
                </p>
                <p className="text-gray-700">
                  L'éditeur ne peut être tenu pour responsable des dommages
                  directs ou indirects qui pourraient résulter de l'accès ou de
                  l'utilisation du site, y compris l'inaccessibilité, les pertes
                  de données, détériorations, destructions ou virus qui
                  pourraient affecter l'équipement informatique de
                  l'utilisateur.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  5. Liens hypertextes
                </h2>
                <p className="text-gray-700 mb-4">
                  Le site peut contenir des liens hypertextes vers d'autres
                  sites sur Internet. L'éditeur ne peut exercer aucun contrôle
                  sur ces sites et décline toute responsabilité quant à leur
                  contenu.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  6. Droit applicable et juridiction compétente
                </h2>
                <p className="text-gray-700 mb-4">
                  Les présentes mentions légales sont soumises au droit
                  béninois. En cas de litige, les tribunaux béninois seront
                  seuls compétents.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  7. Crédits
                </h2>
                <p className="text-gray-700 mb-2">
                  Création du site : Manséaa Osias KINSOU
                </p>
                <p className="text-gray-700">
                  Icônes :{" "}
                  <a
                    href="https://lucide.dev/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    Lucide Icons
                  </a>
                </p>
              </section>
            </div>
          </motion.div>
        </div>
      </motion.main>

      {/* Footer */}
      <footer className="bg-gray-900/50 border-t border-gray-800 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-6 mb-4 md:mb-0">
              <a
                href="mailto:osiaskinsou@gmail.com"
                className="flex items-center text-gray-400 hover:text-blue-400 transition-colors"
              >
                <Mail className="w-5 h-5 mr-2" />
                osiaskinsou@gmail.com
              </a>
              <a
                href="tel:+2290190321414"
                className="flex items-center text-gray-400 hover:text-blue-400 transition-colors"
              >
                <Phone className="w-5 h-5 mr-2" />
                +229 01 90 32 14 14
              </a>
              <div className="flex items-center text-gray-400">
                <MapPin className="w-5 h-5 mr-2" />
                Cotonou, Bénin
              </div>
            </div>

            <div className="flex flex-col items-center md:items-end">
              <div className="flex space-x-6 mb-2">
                <Link
                  to="/mentions-legales"
                  className="text-blue-400 font-medium"
                >
                  Mentions légales
                </Link>
                <Link
                  to="/politique-de-confidentialite"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  Politique de confidentialité
                </Link>
              </div>
              <p className="text-sm text-gray-500">
                {new Date().getFullYear()} Manséaa Osias KINSOU. Tous droits
                réservés.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LegalNotice;
