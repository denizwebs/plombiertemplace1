import { PageWrapper } from "../components/PageWrapper";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Thermometer, Hammer, TestTube, Lightbulb } from "lucide-react";

export function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <PageWrapper>
      {/* Services Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <h1 className="font-display text-5xl md:text-7xl text-primary mb-8 font-bold leading-tight">Expertise & Précision.</h1>
          <p className="text-xl text-on-surface-muted mb-12 leading-relaxed font-light">
            Découvrez notre gamme complète de services de plomberie haut de gamme et de gestion artisanale de l'eau, conçue pour une qualité sans compromis et une fiabilité durable.
          </p>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {/* Card 1 */}
          <motion.div variants={itemVariants} className="bg-surface-container p-10 rounded-xl flex flex-col h-full group hover:-translate-y-2 transition-transform duration-500 shadow-sm border border-surface-container-high/50">
            <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center mb-8 text-primary group-hover:bg-copper group-hover:text-white transition-colors duration-500">
              <TestTube size={28} />
            </div>
            <h3 className="font-display text-3xl text-primary mb-5">Intervention d'Urgence</h3>
            <p className="text-on-surface-muted flex-grow leading-relaxed font-light">Interventions rapides et précises pour les défaillances critiques des systèmes d'eau. Nos maîtres artisans sont équipés pour diagnostiquer et résoudre des problèmes complexes avec une efficacité chirurgicale.</p>
          </motion.div>

          {/* Card 2 */}
          <motion.div variants={itemVariants} className="bg-surface-container p-10 rounded-xl flex flex-col h-full group hover:-translate-y-2 transition-transform duration-500 shadow-sm border border-surface-container-high/50">
            <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center mb-8 text-primary group-hover:bg-copper group-hover:text-white transition-colors duration-500">
              <Thermometer size={28} />
            </div>
            <h3 className="font-display text-3xl text-primary mb-5">Maîtrise Thermique</h3>
            <p className="text-on-surface-muted flex-grow leading-relaxed font-light">Solutions de chauffage avancées adaptées à votre domaine. Des systèmes de plancher rayonnant complexes aux installations de chaudières à haut rendement, nous assurons un confort absolu.</p>
          </motion.div>
        </motion.div>

        {/* Feature Layout */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 h-[600px] rounded-xl overflow-hidden shadow-2xl relative"
          >
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnsqPGE_dMKLq8yASFIEye7Fz4pYSsg-n9C-pl85FfWbc218a2PDZBB7Duuogj9wBuC_R1_f_ySzVEgeh1ZDMnZpdyZcizyWLWSzC-oBZqpvAhvw0MefQKEoMxUSW7eLKX6W5vWo3eh86MT8GxJyMJvKvsfncp8eIXXS6zKVsZ4BbM8tOSRN57_3wROrZX9ifj8E3ZGm7sNkdb9JK5Yh52-_cxWVPY3hYI0mu8HqnBlR7CzH6TYmpb7g1bThG7OCDOaWotHvEqZq0"
              alt="Copper Plumbing Architecture" 
              className="w-full h-full object-cover filter contrast-125 saturate-50"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight/40 to-transparent mix-blend-multiply" />
          </motion.div>

          <div className="lg:col-span-5 flex flex-col gap-8">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-surface-container p-10 rounded-xl group hover:-translate-y-1 transition-transform duration-300 shadow-sm border border-surface-container-high/50"
            >
              <div className="flex items-center gap-5 mb-6">
                 <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-primary group-hover:text-copper transition-colors">
                  <Hammer size={24} />
                </div>
                <h3 className="font-display text-2xl text-primary">Rénovation Architecturale</h3>
              </div>
              <p className="text-on-surface-muted leading-relaxed font-light">Transformations sur mesure de salles de bains et de cuisines. Nous intégrons harmonieusement des équipements haut de gamme et des architectures de plomberie complexes à votre vision de design d'intérieur.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-surface-container p-10 rounded-xl group hover:-translate-y-1 transition-transform duration-300 shadow-sm border border-surface-container-high/50"
            >
              <div className="flex items-center gap-5 mb-6">
                 <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-primary group-hover:text-copper transition-colors">
                  <Lightbulb size={24} />
                </div>
                <h3 className="font-display text-2xl text-primary">Entretien de Prestige</h3>
              </div>
              <p className="text-on-surface-muted leading-relaxed font-light">Plans de soins proactifs pour préserver l'intégrité de vos systèmes d'eau. Des inspections régulières et détaillées pour garantir des performances durables et une tranquillité d'esprit.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-on-primary py-32 px-4 text-center mt-auto">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
        >
          <h2 className="font-display text-4xl md:text-6xl mb-8 font-bold">Prêt à élever votre infrastructure ?</h2>
          <p className="font-sans text-lg md:text-xl text-on-primary/80 mb-12 max-w-2xl mx-auto font-light">Consultez nos maîtres artisans pour discuter de votre prochain projet ou établir un plan d'entretien de prestige.</p>
          <Link to="/contact" className="inline-block bg-copper text-white font-semibold uppercase tracking-widest text-sm px-10 py-5 rounded hover:bg-copper/90 transition-colors shadow-lg">
            Planifier une Consultation
          </Link>
        </motion.div>
      </section>
    </PageWrapper>
  );
}
