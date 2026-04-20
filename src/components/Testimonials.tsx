import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "ClientFlow m'a fait gagner un temps énorme dans la gestion de mes clients. J'ai enfin une vision claire de mon activité sans jongler entre dix outils différents.",
    name: "Sophie Marchand",
    role: "Designer freelance",
    initials: "SM",
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    quote:
      "La facturation était ma bête noire. Maintenant je génère une facture en 30 secondes et je suis payé plus vite. Vraiment bluffant.",
    name: "Thomas Renard",
    role: "Développeur web indépendant",
    initials: "TR",
    color: "bg-purple-100 text-purple-700",
  },
  {
    quote:
      "On a adopté ClientFlow à 4 dans notre petite agence. Le plan Agence nous permet de tout partager et nos clients adorent le portail dédié.",
    name: "Amira Benali",
    role: "Co-fondatrice, Studio Nexus",
    initials: "AB",
    color: "bg-emerald-100 text-emerald-700",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Testimonials() {
  return (
    <motion.section
      id="testimonials"
      className="py-24 bg-white"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={containerVariants}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <p className="text-indigo-600 font-semibold text-sm uppercase tracking-widest mb-3">
            Témoignages
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Ils ont dit adieu aux outils dispersés
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              className="bg-gray-50 rounded-2xl p-8 border border-gray-100 flex flex-col"
              variants={itemVariants}
            >
              {/* Quote mark */}
              <span className="text-5xl text-indigo-200 font-serif leading-none mb-4 select-none">
                "
              </span>
              <p className="text-gray-700 text-base leading-relaxed flex-1 mb-6">
                {t.quote}
              </p>
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${t.color}`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">
                    {t.name}
                  </p>
                  <p className="text-gray-400 text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
