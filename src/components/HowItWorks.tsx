import { motion } from "framer-motion";
import { UserPlus, Kanban, CreditCard } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Ajoutez vos clients",
    description:
      "Créez une fiche client en moins d'une minute. Ajoutez leurs informations, contacts et préférences.",
  },
  {
    number: "02",
    icon: Kanban,
    title: "Suivez vos projets",
    description:
      "Associez des projets à vos clients, définissez des jalons et suivez l'avancement en temps réel.",
  },
  {
    number: "03",
    icon: CreditCard,
    title: "Gérez vos paiements",
    description:
      "Émettez des factures, suivez les règlements et obtenez une vision claire de vos revenus.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function HowItWorks() {
  return (
    <motion.section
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
            Comment ça marche
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Opérationnel en 3 étapes
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Pas de formation nécessaire. Commencez à gérer vos clients dès
            aujourd'hui.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative grid md:grid-cols-3 gap-8">
          {/* Connector line — desktop only */}
          <div className="hidden md:block absolute top-10 left-[calc(16.66%+1.5rem)] right-[calc(16.66%+1.5rem)] h-0.5 bg-gradient-to-r from-indigo-200 via-indigo-300 to-indigo-200" />

          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              className="flex flex-col items-center text-center relative"
              variants={itemVariants}
            >
              {/* Step circle */}
              <div className="relative mb-6 z-10">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-200">
                  <step.icon size={28} className="text-white" />
                </div>
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border-2 border-indigo-600 text-indigo-600 text-[10px] font-bold flex items-center justify-center">
                  {index + 1}
                </span>
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">
                {step.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
