import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Loader2 } from "lucide-react";

const ProjectDetail = () => {
  const navigate = useNavigate();
  const canvasRef = useRef(null);

  // Pas de délai de chargement, le loader reste affiché

  useEffect(() => {
    // Animation Aviator
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Configuration de la taille du canvas
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // Paramètres de l'animation
    const particles = [];
    const particleCount = 100;

    // Création des particules
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        speedX: Math.random() * 2 - 1,
        speedY: Math.random() * 2 - 1,
        color: `rgba(59, 130, 246, ${Math.random() * 0.5 + 0.2})`,
      });
    }

    // Animation loop
    let animationId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Mise à jour et dessin des particules
      particles.forEach((particle) => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        // Rebond sur les bords
        if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;

        // Dessin de la particule
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.fill();

        // Dessin des lignes entre particules proches
        particles.forEach((otherParticle) => {
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(59, 130, 246, ${1 - distance / 100})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.stroke();
          }
        });
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    // Nettoyage
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 relative overflow-hidden">
      {/* Animation de fond */}
      <canvas ref={canvasRef} className="fixed inset-0 w-full h-full z-0" />

      <motion.button
        onClick={() => navigate(-1)}
        className="fixed top-6 left-6 z-20 flex items-center px-4 py-2.5 bg-white/90 hover:bg-white transition-all duration-300 rounded-full shadow-lg backdrop-blur-sm border border-blue-100 hover:border-blue-200"
        whileHover={{
          scale: 1.05,
          boxShadow:
            "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
        }}
        whileTap={{ scale: 0.98 }}
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4, type: "spring", stiffness: 100 }}
      >
        <div className="flex items-center justify-center w-8 h-8 mr-2 rounded-full bg-blue-50">
          <ArrowLeft className="w-4 h-4 text-blue-600" />
        </div>
        <span className="text-blue-700 font-medium text-sm">
          Retour aux projets
        </span>
      </motion.button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed inset-0 flex items-center justify-center z-10"
      >
        <div className="p-8 max-w-md mx-4 bg-white/90 rounded-2xl shadow-xl backdrop-blur-sm border border-blue-100 text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Maintenance en cours
          </h2>
          <p className="text-gray-600 mb-6">
            Nos projets sont en cours de mise à jour pour une meilleure
            expérience.
          </p>

          <div className="flex items-center justify-center space-x-2 mb-6">
            <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
            <span className="text-sm text-gray-500">
              Disponible prochainement
            </span>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <p className="text-sm text-blue-700">
              Merci de votre compréhension pendant cette période de maintenance.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectDetail;
