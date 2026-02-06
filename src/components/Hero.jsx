import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { Code, Users, Clock, CheckCircle } from "lucide-react";

const statistics = [
  { id: 1, icon: <Code />, value: "05+", label: "Projets" },
  { id: 2, icon: <Users />, value: "03+", label: "Clients" },
  { id: 3, icon: <Clock />, value: "03+", label: "Années d'expérience" },
  { id: 4, icon: <CheckCircle />, value: "62%", label: "Satisfaction" },
];

const StatItem = ({ icon, value, label }) => {
  return (
    <div className="flex flex-col items-center px-4 py-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
      <div className="p-3 mb-3 bg-blue-100 rounded-full text-blue-600">
        {icon}
      </div>
      <motion.span
        className="text-3xl font-bold text-gray-900 mb-1"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {value}
      </motion.span>
      <span className="text-sm text-gray-600">{label}</span>
    </div>
  );
};

const Hero = () => {
  const controls = useAnimation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        controls.start("visible");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [controls]);
  return (
    <section
      id="accueil"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white py-20 px-4"
    >
      <div className="container mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex justify-center mb-8">
            <div className="w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 mx-auto rounded-full overflow-hidden border-4 border-white shadow-xl">
              <img
                src="/photo.jpg"
                className="w-full h-full object-cover object-top"
                alt="Photo de profil"
                style={{ objectPosition: "50% 30%" }}
              />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            <span className="block">Manséaa Osias</span>
            <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
              KINSOU
            </span>
          </h1>

          <div className="mb-6">
            <span className="inline-block bg-blue-100 text-blue-600 text-sm font-medium px-4 py-1 rounded-full mb-4">
              Étudiant en Licence Professionnelle - UATM GASA
            </span>
          </div>

          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Passionné par le développement et la gestion des systèmes
            d'information
          </p>

          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Je conçois et développe des interfaces utilisateur exceptionnelles
            qui allient esthétique et fonctionnalité pour offrir la meilleure
            expérience possible.
          </p>

          {/* Section Statistiques */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 my-12 max-w-5xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  staggerChildren: 0.2,
                },
              },
              hidden: { opacity: 0, y: 20 },
            }}
          >
            {statistics.map((stat) => (
              <StatItem key={stat.id} {...stat} />
            ))}
          </motion.div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/projets"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-4 rounded-lg transition-all transform hover:-translate-y-1 hover:shadow-lg"
            >
              Voir mes projets
            </a>
            <a
              href="/contact"
              className="bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 font-medium px-8 py-4 rounded-lg transition-all transform hover:-translate-y-1 hover:shadow-lg"
            >
              Me contacter
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
