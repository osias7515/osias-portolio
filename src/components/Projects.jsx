import { motion } from "framer-motion";
import {
  Code,
  Smartphone,
  Layout,
  Palette,
  Globe,
  Smartphone as Mobile,
} from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    id: 1,
    title: "Application Mobile de Météo",
    description:
      "Conception d'une application mobile de prévisions météo avec une interface utilisateur intuitive et des animations fluides.",
    category: "UI/UX Design",
    icon: <Smartphone className="w-8 h-8 text-blue-600" />,
    image: "/project1.jpg",
  },
  {
    id: 2,
    title: "Site E-commerce Écologique",
    description:
      "Refonte complète d'une plateforme e-commerce avec une expérience utilisateur optimisée et un design durable.",
    category: "Web Design & Développement",
    icon: <Layout className="w-8 h-8 text-blue-600" />,
    image: "/project2.jpg",
  },
  {
    id: 3,
    title: "Tableau de Bord SaaS",
    description:
      "Création d'un tableau de bord d'administration avec des visualisations de données claires et une navigation intuitive.",
    category: "UI/UX & Développement",
    icon: <Code className="w-8 h-8 text-blue-600" />,
    image: "/project3.jpg",
  },
  {
    id: 4,
    title: "Système de Design",
    description:
      "Création d'un système de design complet avec une bibliothèque de composants réutilisables en React.",
    category: "Design System",
    icon: <Palette className="w-8 h-8 text-blue-600" />,
    image: "/project4.jpg",
  },
  {
    id: 5,
    title: "Portfolio d'Artiste",
    description:
      "Site web portfolio réactif pour un artiste local, mettant en valeur ses œuvres avec une galerie interactive.",
    category: "Web Design & Développement",
    icon: <Globe className="w-8 h-8 text-blue-600" />,
    image: "/project5.jpg",
  },
  {
    id: 6,
    title: "Application de Recettes",
    description:
      "Application mobile de recettes avec filtres avancés, liste de courses intégrée et mode hors-ligne.",
    category: "UI/UX & Mobile",
    icon: <Mobile className="w-8 h-8 text-blue-600" />,
    image: "/project6.jpg",
  },
];

const Projects = () => {
  return (
    <section id="projets" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Mes Projets
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez une sélection de mes projets où j'ai mis en œuvre mes
            compétences en design et en expérience utilisateur.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
            >
              <div className="h-48 bg-gray-100 flex items-center justify-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  {project.icon}
                </div>
              </div>
              <div className="p-6">
                <span className="inline-block text-sm font-medium text-blue-600 mb-2">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <Link
                  to={`/project/${project.id}`}
                  className="text-blue-600 font-medium hover:text-blue-700 transition-colors flex items-center"
                >
                  Voir le site
                  <svg
                    className="w-4 h-4 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
