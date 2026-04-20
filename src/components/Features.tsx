import { motion } from "framer-motion";
import { Users, BarChart2, FileText, MessageSquare } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Gestion centralisée",
    description:
      "Regroupez tous vos clients, leurs projets et leurs informations dans un espace unique. Fini les fichiers éparpillés.",
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    icon: BarChart2,
    title: "Suivi des projets en temps réel",
    description:
      "Visualisez l'avancement de chaque projet, définissez des jalons et ne ratez plus jamais une échéance.",
    color: "bg-purple-50 text-purple-600",
  },
  {
    icon: FileText,
    title: "Facturation simplifiée",
    description:
      "Créez des factures professionnelles en quelques clics, suivez les paiements et relancez automatiquement.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: MessageSquare,
    title: "Collaboration client fluide",
    description:
      "Partagez des mises à jour, recevez des retours et gardez une trace de toutes les communications.",
    color: "bg-emerald-50 text-emerald-600",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Features() {
  return (
    <motion.section
      id="features"
      className="py-24 bg-gray-50"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={containerVariants}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <p className="text-indigo-600 font-semibold text-sm uppercase tracking-widest mb-3">
            Fonctionnalités
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Tout ce dont vous avez besoin, rien de plus
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            ClientFlow se concentre sur l'essentiel pour vous permettre de vous
            concentrer sur votre travail.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat) => (
            <motion.div
              key={feat.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
              variants={itemVariants}
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${feat.color}`}
              >
                <feat.icon size={22} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{feat.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {feat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
