import { motion } from "framer-motion";

const logos = [
  "Lumière Agency",
  "Nexus Studio",
  "Pixel Forge",
  "Consulted",
  "Vecteur Lab",
  "Orbit Media",
];

export default function SocialProof() {
  return (
    <motion.section
      className="py-14 bg-gray-50 border-y border-gray-100"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-6">
          Utilisé par +500 freelances &amp; petites agences
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4">
          {logos.map((name) => (
            <span
              key={name}
              className="text-gray-300 font-semibold text-base sm:text-lg tracking-tight select-none"
              aria-label={name}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
