import { motion } from "framer-motion";
import { Code, Smartphone, Layout, User, Briefcase, Award } from "lucide-react";

const skills = [
  { name: "Développement Web", level: 85 },
  { name: "Conception UI/UX", level: 80 },
  { name: "Gestion de Projet", level: 75 },
  { name: "Base de Données", level: 40 },
  { name: "Rédaction Technique", level: 80 },
  { name: "Travail d'Équipe", level: 90 },
];

const experiences = [
  {
    role: "Étudiant en Licence Professionnelle",
    company: "UATM GASA",
    period: "En cours",
    description:
      "Formation professionnelle en développement et gestion des systèmes d'information.",
    icon: <Briefcase className="w-6 h-6 text-blue-600" />,
  },
];

const About = () => {
  return (
    <section id="a-propos" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex flex-col items-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              À propos de moi
            </h2>
          </div>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <div className="flex flex-col md:flex-row items-center gap-8 max-w-5xl mx-auto mt-12">
            <div className="md:w-1/3 lg:w-1/4">
              <div className="w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 mx-auto rounded-full overflow-hidden border-4 border-white shadow-xl">
                <img
                  src="/photo.jpg"
                  className="w-full h-full object-cover object-top"
                  alt="Photo de profil"
                  style={{ objectPosition: "50% 30%" }}
                />
              </div>
            </div>
            <div className="md:w-2/3 lg:w-3/4 text-justify">
              <p className="text-lg text-gray-600">
                Passionné par la création d'expériences utilisateur
                exceptionnelles, je mets mon expertise en design au service de
                projets innovants. Mon approche allie créativité et méthodologie
                pour concevoir des interfaces à la fois esthétiques et
                fonctionnelles.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="flex items-center mb-6">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <User className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Qui suis-je ?
                </h3>
              </div>
              <p className="text-gray-600 mb-6 text-justify">
                Je suis Manséaa Osias KINSOU, actuellement en formation pour
                l'obtention d'une Licence Professionnelle à l'UATM GASA.
                Passionné par les technologies de l'information, je me
                spécialise dans le développement et la gestion des systèmes
                d'information.
              </p>
              <p className="text-gray-600 text-justify">
                Ma formation m'a permis d'acquérir des compétences solides en
                développement web, gestion de projet et conception de solutions
                numériques adaptées aux besoins des utilisateurs.
              </p>
            </div>

            <div className="mt-8">
              <h4 className="text-xl font-semibold text-gray-900 mb-6">
                Mes compétences
              </h4>
              <div className="space-y-4">
                {skills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">
                        {skill.name}
                      </span>
                      <span className="text-sm text-gray-500">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div
                        className="bg-blue-600 h-2.5 rounded-full"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white p-8 rounded-xl shadow-lg h-full">
              <div className="flex items-center mb-6">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <Award className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Mon parcours
                </h3>
              </div>

              <div className="space-y-8">
                {experiences.map((exp, index) => (
                  <div key={index} className="flex">
                    <div className="flex-shrink-0 mr-4">
                      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100">
                        {exp.icon}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">
                        {exp.role}
                      </h4>
                      <p className="text-blue-600 font-medium">
                        {exp.company} • {exp.period}
                      </p>
                      <p className="text-gray-600 mt-1">{exp.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <div className="mt-8">
                  <h4 className="text-xl font-semibold text-gray-900 mb-4">
                    Contactez-moi
                  </h4>
                  <a
                    href="https://wa.me/2290190321414?text=Bonjour%2C%20je%20suis%20Manséaa%20Osias%20KINSOU.%20Merci%20pour%20votre%20intérêt%20pour%20mon%20profil.%20Comment%20puis-je%20vous%20aider%20aujourd%27hui%20%3F"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
                  >
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.966-.273-.099-.471-.148-.67.15-.197.297-.767.963-.94 1.16-.174.196-.347.223-.644.075-.297-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.761-1.66-2.059-.173-.297-.018-.458.13-.606.136-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.005-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.016a9.57 9.57 0 01-5.011-1.43l-.361-.214-3.741.982.998-3.648-.235-.374a9.568 9.568 0 01-1.447-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.58 9.58 0 012.892 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.549 4.142 1.595 5.945L0 24l6.335-1.652a11.882 11.882 0 005.723 1.465h.006c6.554 0 11.89-5.335 11.89-11.893 0-3.176-1.24-6.165-3.495-8.411" />
                    </svg>
                    Me contacter sur WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
