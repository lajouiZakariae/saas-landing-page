import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Gratuit",
    price: "0 €",
    period: "pour toujours",
    description: "Pour démarrer et tester ClientFlow sans engagement.",
    cta: "Commencer gratuitement",
    ctaStyle: "border border-gray-300 text-gray-700 hover:bg-gray-50",
    popular: false,
    features: [
      "Jusqu'à 3 clients",
      "5 projets actifs",
      "Facturation basique",
      "Tableau de bord",
      "Support par email",
    ],
  },
  {
    name: "Pro",
    price: "19 €",
    period: "par mois",
    description: "Pour les freelances actifs qui veulent tout centraliser.",
    cta: "Essayer Pro gratuitement",
    ctaStyle:
      "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200",
    popular: true,
    features: [
      "Clients illimités",
      "Projets illimités",
      "Facturation avancée",
      "Relances automatiques",
      "Rapports & analytics",
      "Support prioritaire",
    ],
  },
  {
    name: "Agence",
    price: "49 €",
    period: "par mois",
    description: "Pour les agences et équipes multi-collaborateurs.",
    cta: "Contacter l'équipe",
    ctaStyle: "border border-gray-300 text-gray-700 hover:bg-gray-50",
    popular: false,
    features: [
      "Tout le plan Pro",
      "Jusqu'à 10 collaborateurs",
      "Multi-marques",
      "Portail client dédié",
      "Intégrations avancées",
      "Gestionnaire de compte",
    ],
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

export default function Pricing() {
  return (
    <motion.section
      id="pricing"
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
            Tarifs
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Simple, transparent, sans surprise
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Choisissez le plan qui correspond à votre activité. Changez d'avis à
            tout moment.
          </p>
        </motion.div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl p-8 bg-white ${
                plan.popular
                  ? "border-2 border-indigo-600 shadow-xl shadow-indigo-100"
                  : "border border-gray-200 shadow-sm"
              }`}
              variants={itemVariants}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-indigo-600 text-white text-xs font-bold uppercase tracking-wide">
                  Populaire
                </span>
              )}

              <div className="mb-6">
                <h3 className="font-bold text-gray-900 text-lg mb-1">
                  {plan.name}
                </h3>
                <p className="text-gray-500 text-sm mb-4">{plan.description}</p>
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-extrabold text-gray-900">
                    {plan.price}
                  </span>
                  <span className="text-gray-400 text-sm mb-1">
                    / {plan.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-gray-700"
                  >
                    <Check
                      size={16}
                      className="text-indigo-500 mt-0.5 flex-shrink-0"
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={`w-full text-center py-3 rounded-xl font-semibold text-sm transition-all ${plan.ctaStyle}`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
