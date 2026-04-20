import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function FinalCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Veuillez entrer une adresse email valide.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  return (
    <motion.section
      id="cta"
      className="py-28 relative overflow-hidden bg-gray-950"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {/* Background gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-purple-600/15 blur-3xl" />
        <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
          Prêt à reprendre le{" "}
          <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            contrôle de votre activité ?
          </span>
        </h2>
        <p className="text-gray-300 text-lg mb-10">
          Rejoignez +500 freelances qui gèrent déjà leurs clients avec
          ClientFlow. Gratuit pour commencer.
        </p>

        {submitted ? (
          <motion.div
            className="flex flex-col items-center gap-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <CheckCircle2 size={36} className="text-emerald-400" />
            </div>
            <p className="text-white text-xl font-semibold">
              Vous êtes sur la liste !
            </p>
            <p className="text-gray-400">
              On vous contacte très bientôt. Vérifiez vos emails.
            </p>
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <div className="flex-1">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                placeholder="votre@email.com"
                aria-label="Adresse email"
                className="w-full px-4 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all text-sm"
              />
              {error && (
                <p className="mt-1.5 text-red-400 text-xs text-left">{error}</p>
              )}
            </div>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-700/30 whitespace-nowrap hover:-translate-y-0.5"
            >
              Créer mon compte <ArrowRight size={16} />
            </button>
          </form>
        )}

        {!submitted && (
          <p className="mt-4 text-gray-500 text-xs">
            Aucune carte bancaire requise · Gratuit jusqu'à 3 clients ·
            Annulable à tout moment
          </p>
        )}
      </div>
    </motion.section>
  );
}
