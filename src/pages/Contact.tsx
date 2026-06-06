import { PageWrapper } from "../components/PageWrapper";
import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Contact() {
  return (
    <PageWrapper>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
         <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="text-copper font-semibold text-xs uppercase tracking-[0.2em] mb-5 block">Disponibilité</span>
          <h1 className="font-display text-5xl md:text-7xl text-primary mb-8 font-bold leading-tight">Prendre Contact.</h1>
          <p className="text-xl text-on-surface-muted leading-relaxed font-light">
            Pour toute demande d'intervention, de devis ou de conseil, notre équipe de maîtres artisans se tient à votre disposition.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-surface-container p-10 md:p-14 rounded-xl shadow-xl border border-surface-container-high/50 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-copper to-transparent" />
            <form className="flex flex-col gap-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-semibold uppercase tracking-widest text-primary">Nom Complet</label>
                  <input type="text" id="name" className="w-full bg-surface border-b-2 border-surface-container-high focus:border-copper focus:outline-none py-3 transition-colors text-primary" placeholder="Jean Dupont" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="company" className="text-sm font-semibold uppercase tracking-widest text-primary">Société (Optionnel)</label>
                  <input type="text" id="company" className="w-full bg-surface border-b-2 border-surface-container-high focus:border-copper focus:outline-none py-3 transition-colors text-primary" placeholder="Architecture & Co" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-semibold uppercase tracking-widest text-primary">Email</label>
                  <input type="email" id="email" className="w-full bg-surface border-b-2 border-surface-container-high focus:border-copper focus:outline-none py-3 transition-colors text-primary" placeholder="jean@exemple.com" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-sm font-semibold uppercase tracking-widest text-primary">Téléphone</label>
                  <input type="tel" id="phone" className="w-full bg-surface border-b-2 border-surface-container-high focus:border-copper focus:outline-none py-3 transition-colors text-primary" placeholder="+33 6 12 34 56 78" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="service" className="text-sm font-semibold uppercase tracking-widest text-primary">Type de Service</label>
                <select id="service" className="w-full bg-surface border-b-2 border-surface-container-high focus:border-copper focus:outline-none py-3 transition-colors text-primary appearance-none rounded-none">
                  <option value="">Sélectionnez un service...</option>
                  <option value="installation">Installation Complète</option>
                  <option value="renovation">Rénovation Architecturale</option>
                  <option value="maintenance">Contrat d'Entretien</option>
                  <option value="emergency">Urgence Classifiée</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-semibold uppercase tracking-widest text-primary">Message</label>
                <textarea id="message" rows={5} className="w-full bg-surface border-b-2 border-surface-container-high focus:border-copper focus:outline-none py-3 transition-colors text-primary resize-none" placeholder="Détaillez votre projet ou la nature de l'intervention souhaitée..."></textarea>
              </div>

              <button type="submit" className="bg-primary text-on-primary font-semibold uppercase tracking-widest text-sm px-8 py-5 rounded hover:bg-copper transition-colors mt-4 self-start shadow-md w-full md:w-auto">
                Envoyer la Demande
              </button>
            </form>
          </motion.div>

          {/* Info Side */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col gap-12"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="bg-surface-container p-8 rounded-xl shadow-sm">
                <Phone className="text-copper mb-4" size={28} />
                <h4 className="font-display text-xl text-primary mb-2">Téléphone</h4>
                <p className="text-on-surface-muted text-sm">+33 1 23 45 67 89</p>
                <p className="text-on-surface-muted text-xs mt-2 italic">Ligne d'urgence 24/7 pour les clients sous contrat.</p>
              </div>
              <div className="bg-surface-container p-8 rounded-xl shadow-sm">
                <Mail className="text-copper mb-4" size={28} />
                <h4 className="font-display text-xl text-primary mb-2">Email</h4>
                <p className="text-on-surface-muted text-sm">contact@plombierexpress.fr</p>
              </div>
              <div className="bg-surface-container p-8 rounded-xl shadow-sm sm:col-span-2">
                <Clock className="text-copper mb-4" size={28} />
                 <h4 className="font-display text-xl text-primary mb-2">Heures de Bureau</h4>
                 <div className="text-on-surface-muted text-sm flex justify-between">
                   <span>Lundi - Vendredi</span>
                   <span>08:00 - 18:00</span>
                 </div>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden h-[300px] shadow-lg border border-surface-container-high/50 relative">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwMr5nPwbeaahM9nn-RNdFwAmMPlSBio9-iNwDaMkw2denn6ATs3TO8PCUMGZFo6aB1jseM1kezhgnO5YtH0p2lp4OOFaRAI1NieoX2DgRvqFxGAtgFVP87bbgJvSDy86ep-Dla61Uz0gufj8IV1skd4naOQax0iTzhpbx3gcfLSGhHRol360plyikjB5h5yzphZtMOtkU_4qaDZqNbc054Ee4gbr4Qu4DEIABe7S_sQYFwZWSuqN6geBGHYLnYXp4Z0yEmXmkBYs"
                alt="Map Pin" 
                className="w-full h-full object-cover filter grayscale opacity-80 mix-blend-multiply dark:mix-blend-screen"
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-surface/90 backdrop-blur-md p-6 rounded-lg text-center shadow-xl border border-surface-container flex flex-col items-center">
                  <MapPin className="text-copper mb-3" size={32} />
                  <h4 className="font-display font-semibold text-primary">Studio Plombier Express</h4>
                  <p className="text-on-surface-muted text-sm mt-1">15 Avenue de l'Opéra<br/>75001 Paris, France</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
