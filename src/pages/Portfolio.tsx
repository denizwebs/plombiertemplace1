import { PageWrapper } from "../components/PageWrapper";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function Portfolio() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <PageWrapper>
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="text-copper font-semibold text-xs uppercase tracking-[0.2em] mb-5 block">Réalisations</span>
          <h1 className="font-display text-5xl md:text-7xl text-primary mb-8 font-bold leading-tight">L'Héritage Artisanal.</h1>
          <p className="text-xl text-on-surface-muted leading-relaxed font-light">
            Une sélection méticuleuse de nos projets les plus exigeants, démontrant la beauté cachée de l'ingénierie parfaite.
          </p>
        </motion.div>
      </section>

      {/* Parallax Grid */}
      <section ref={targetRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-48 md:pb-64 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-start">
          
          {/* Column 1 */}
          <div className="flex flex-col gap-12 lg:gap-32">
            <motion.div style={{ y: y1 }} className="relative group">
              <div className="overflow-hidden rounded-xl bg-surface-container aspect-[3/4] shadow-xl">
                 <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvlJuRUwJeTT8W2qHUJsMgUf6lmkQgVXdBMIEo8bqpkOdsHcdItgqWaYcAlT2CyW6daG-TqLvkz_8xBvapskOin7-ueQ4d04jsYMtMqUYnl6vVn44_AbnpOmJvhoG443BYVjVAUj1GRfDlo7OR8cNVinLvXfmXVbBIeTHFrE3lchxk_sFrRMgQJoi6u1hNjfKfndz7p6LzT2K4PiUGBkvSQB8NxrXK-Lg9oBIIf55ULVoVRqDA_87tOXrUAOVIU1LNpVYpqYOkjLE" 
                  alt="Industrial Vintage Renovation" 
                  className="w-full h-full object-cover filter saturate-0 contrast-125 transition-transform duration-1000 group-hover:scale-105 group-hover:saturate-50"
                />
              </div>
              <div className="pt-8">
                <span className="text-copper text-xs font-semibold tracking-widest uppercase mb-3 block">Rénovation Historique</span>
                <h3 className="font-display text-3xl text-primary mb-3">Le Domaine d'Argenteuil</h3>
                <p className="text-on-surface-muted font-light leading-relaxed">Restauration complète des réseaux hydrauliques en apparent de cuivre avec finition vieillie.</p>
              </div>
            </motion.div>

            <motion.div style={{ y: y1 }} className="relative group md:-mt-32">
              <div className="overflow-hidden rounded-xl bg-surface-container aspect-square shadow-xl">
                 <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSMlsm_-XtvRmMhnagKbfSTbcQgaeHn_uefNgs7GBfAxQo5QafIkueZXqgh87gC8-GgZomHhxJn-K1hHO_8SCVOiQ9hIZjDT7zVvM4G5yAbh4pJH58aOfFQG-9Wa8hHuV0K6SzyvnJZLGMPlhLrWAod4c8OesgMYxVQAzPbmSnhvGBXIi0rqYipm7lhdVHG-7P5bDdcCzVjVSSRqSwqRjpBCoMz1UBJLoGu2Gl6XtXIvyNrnqXvjRiX-4bMMwI9hznVOowwbvfg_Q" 
                  alt="Copper Detailing" 
                  className="w-full h-full object-cover filter contrast-125 transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
               <div className="pt-8">
                <span className="text-copper text-xs font-semibold tracking-widest uppercase mb-3 block">Détail Architectural</span>
                <h3 className="font-display text-3xl text-primary mb-3">Soudure Haute Précision</h3>
                <p className="text-on-surface-muted font-light leading-relaxed">Assemblage sur-mesure pour un raccordement de douche encastrée, une perfection invisible.</p>
              </div>
            </motion.div>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-12 lg:gap-32 md:pt-48">
             <motion.div style={{ y: y2 }} className="relative group">
              <div className="overflow-hidden rounded-xl bg-surface-container aspect-[4/5] shadow-xl">
                 <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC65NbTv7UuzoQnCplEJ6qIsW9IHeBx9nEsjszSKRf4IPwjZKrjYSSpo_dK0fQu-K7GPB3sdHCMlcgILz0cOE8eEuxhIjml2wCKHmBZD_dpKB4KkHY7YXSo42_WwKhP4kUE5okddMMChhZsWXwiEjkNrFraDgbM7go-qyDh84i91hz_xchLn8KCPeumr34Lyp3jZ3MEUjHs3SXLpREtWWuK6epFtdHhjj-16AP7kQVsV2n6LlSzi7jnti5h8T_Vai_x801LA0sc-_A" 
                  alt="Luxury Modern Bathroom" 
                  className="w-full h-full object-cover filter contrast-125 saturate-50 transition-transform duration-1000 group-hover:scale-105 group-hover:saturate-100"
                />
              </div>
               <div className="pt-8">
                <span className="text-copper text-xs font-semibold tracking-widest uppercase mb-3 block">Installation Complète</span>
                <h3 className="font-display text-3xl text-primary mb-3">Villa Minimaliste</h3>
                <p className="text-on-surface-muted font-light leading-relaxed">Intégration de sanitaires suspendus et robinetterie encastrée bord à bord pour une esthétique épurée.</p>
              </div>
            </motion.div>
            
            <motion.div className="bg-primary text-on-primary p-12 rounded-xl shadow-2xl relative overflow-hidden group">
               <div className="absolute inset-0 bg-copper/10 group-hover:bg-transparent transition-colors duration-500" />
               <div className="relative z-10 text-center py-8">
                  <h3 className="font-display text-4xl mb-6">Votre Projet</h3>
                  <p className="text-on-primary/80 mb-8 font-light italic">Chaque création est unique.</p>
                  <a href="/contact" className="inline-block border border-copper text-copper font-semibold uppercase tracking-widest text-xs px-8 py-4 rounded hover:bg-copper hover:text-white transition-colors duration-300">
                    Nous Contacter
                  </a>
               </div>
            </motion.div>
          </div>

        </div>
      </section>
    </PageWrapper>
  );
}
