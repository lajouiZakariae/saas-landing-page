import { useState } from "react";
import { motion } from "framer-motion";
import DashboardMockup from "./DashboardMockup";

const tabs = [
  { id: "clients", label: "Clients" },
  { id: "projets", label: "Projets" },
  { id: "factures", label: "Factures" },
] as const;

type Tab = (typeof tabs)[number]["id"];

const descriptions: Record<Tab, { title: string; body: string }> = {
  clients: {
    title: "Tous vos clients en un coup d'œil",
    body: "Retrouvez l'historique complet de chaque client : projets, factures et communications — sans fouiller vos emails.",
  },
  projets: {
    title: "Suivez vos projets en temps réel",
    body: "Visualisez l'avancement, les échéances et les priorités de chaque projet depuis un seul tableau de bord.",
  },
  factures: {
    title: "Facturation simplifiée",
    body: "Créez et envoyez des factures professionnelles en quelques clics. Suivez les paiements et relancez automatiquement.",
  },
};

export default function ProductPreview() {
  const [active, setActive] = useState<Tab>("clients");

  return (
    <motion.section
      id="product"
      className="py-24 bg-white"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-indigo-600 font-semibold text-sm uppercase tracking-widest mb-3">
            Le produit
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Un tableau de bord conçu pour les freelances
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Simple à prendre en main. Puissant pour votre quotidien.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                active === tab.id
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Description */}
        <motion.div
          key={active}
          className="text-center mb-10"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            {descriptions[active].title}
          </h3>
          <p className="text-gray-500 max-w-lg mx-auto">
            {descriptions[active].body}
          </p>
        </motion.div>

        {/* Mockup */}
        <motion.div
          key={`mockup-${active}`}
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
        >
          <DashboardMockup activeTab={active} />
        </motion.div>
      </div>
    </motion.section>
  );
}
