import { PageWrapper } from "../components/PageWrapper";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Wrench, Droplet, Container } from "lucide-react";

export function Home() {
  return (
    <PageWrapper>
      {/* Hero Section */}
      <section className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden pt-32 pb-24">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtRK6M_9ItBuf14sb7xfLkWB4bQoFCIR7095cT8ef3nfgtHLxBPrNWuFzSZCeWCSMfttWaKGfRSTajA0EEzN5rJD6HU9bUn0lMpQj2XnyjRpS-PoSFb_Js_iwUCeJuGetmaVddkrk9FSqVr7PMXaHhXLjsj2pQw0uXJZ-mQyy4IHMeIwJsvMsEFDBNe2mip3LSIU77P8hCzgi2Kbfl8DgLg9MFJHQM8Ej0fwRxeia1GSFdQB0c6Y9HuXpurxV-LycR1UGbD1-Pwk4" 
            alt="Hero Background" 
            className="w-full h-full object-cover filter brightness-90 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-midnight/90 to-midnight/30 dark:from-black/90 dark:to-transparent z-10" />
        </div>
        
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="inline-block py-1.5 px-4 bg-surface/10 backdrop-blur-md border border-surface/20 text-white text-xs font-semibold uppercase tracking-[0.2em] mb-8 rounded backdrop-saturate-150">
                Excellence & Précision
              </span>
              <h1 className="font-display text-5xl md:text-7xl text-white mb-6 leading-tight font-bold drop-shadow-lg">
                L'Art de la Plomberie,<br/>l'Excellence du Geste
              </h1>
              <p className="font-sans text-lg md:text-xl text-white/90 mb-10 max-w-xl font-light leading-relaxed">
                L'excellence artisanale pour vos installations sanitaires. Un mariage parfait entre ingénierie moderne et fiabilité absolue.
              </p>
              <div className="flex flex-col sm:flex-row gap-5">
                <Link to="/portfolio" className="bg-white text-midnight font-semibold uppercase tracking-widest text-sm px-8 py-4 rounded hover:bg-surface-container transition-colors shadow-xl text-center">
                  Découvrir notre savoir-faire
                </Link>
                <Link to="/contact" className="border border-white text-white font-semibold uppercase tracking-widest text-sm px-8 py-4 rounded hover:bg-white/10 transition-colors backdrop-blur text-center">
                  Prendre rendez-vous
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-20"
        >
          <h2 className="font-display text-4xl md:text-5xl text-primary mb-6">Notre Expertise</h2>
          <p className="font-display text-xl text-on-surface-muted max-w-2xl mx-auto leading-relaxed italic">
            Chaque intervention est traitée avec la rigueur d'un artisan d'art, garantissant une finition irréprochable et une durabilité exceptionnelle.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[320px]">
          {/* Main Bento */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.5 }}
            className="col-span-1 md:col-span-8 row-span-2 relative group overflow-hidden rounded-xl bg-surface-container shadow-sm"
          >
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoxcpPO8QiC4xiPjrXb3v2uWGKxAEwmDk3u2cnl_tj2Zf7dtk6eR-QdAu-KxhBtCjTa6AvCLf4vsRhge5oyIWflPiZEG-qUlypFp9FoyRLkIRBLhbRpZPdOMdK0rjoc_ejLjRZQTLouW4Ssd74x8y1zietarcdn8ewsLqWN-nxj8JK5VIFB_WB9kTI_gbxZVZTmc76iYBfbOW1CWUVDrE_52fkV22kZpE3NcUhNt6Q7VNscmosHUvKnJ_RyF7yDc7aOoDea2lfLfA"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 filter contrast-125 saturate-50"
              alt="Installations Sur Mesure"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-midnight/40 to-transparent" />
            <div className="absolute bottom-0 left-0 p-10 w-full">
              <Wrench className="text-copper mb-5" size={40} strokeWidth={1.5} />
              <h3 className="font-display text-3xl text-white mb-3">Installations Sur Mesure</h3>
              <p className="text-white/80 max-w-md leading-relaxed font-light">De la conception à la réalisation, nous créons des réseaux hydrauliques invisibles et performants.</p>
            </div>
          </motion.div>

          {/* Secondary Bento 1 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="col-span-1 md:col-span-4 row-span-1 relative flex items-center justify-center p-8 text-center bg-surface-container rounded-xl border border-surface-container-high/50 hover:border-copper transition-colors duration-500 shadow-sm"
          >
            <div>
              <Droplet className="text-copper mx-auto mb-5" size={36} strokeWidth={1.5} />
              <h3 className="font-display text-2xl text-primary mb-3">Traitement de l'Eau</h3>
              <p className="text-on-surface-muted text-sm leading-relaxed">Pureté et adoucissement pour le respect de vos équipements de luxe.</p>
            </div>
          </motion.div>

          {/* Secondary Bento 2 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="col-span-1 md:col-span-4 row-span-1 relative flex items-center justify-center p-8 text-center bg-primary text-on-primary rounded-xl overflow-hidden group"
          >
            <div className="absolute inset-0 bg-midnight/20 group-hover:bg-transparent transition-colors duration-500" />
            <div className="relative z-10">
              <Container className="text-copper mx-auto mb-5" size={36} strokeWidth={1.5} />
              <h3 className="font-display text-2xl mb-3">Maintenance</h3>
              <p className="text-on-primary/80 text-sm leading-relaxed font-light">Un suivi méticuleux pour prévenir toute défaillance avec des contrats de prestige.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-32 bg-surface-container overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-copper font-semibold text-xs uppercase tracking-[0.2em] mb-5 block">Témoignages</span>
              <h2 className="font-display text-5xl text-primary mb-12">La Confiance de nos Clients</h2>
              
              <div className="relative bg-surface p-12 rounded-xl shadow-2xl shadow-midnight/5 border border-surface-container-high">
                <p className="font-display text-2xl text-primary italic relative z-10 mb-8 leading-snug">
                  "Une intervention d'une propreté clinique et d'une précision horlogère. L'équipe de Plombier Express a transformé notre salle de bain en un véritable spa de luxe, avec un souci du détail rarement vu dans cette profession."
                </p>
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-full bg-surface-container-high flex items-center justify-center text-primary font-bold text-lg font-display">
                    EJ
                  </div>
                  <div>
                    <h4 className="font-bold text-primary">Élise J.</h4>
                    <span className="text-on-surface-muted text-sm">Propriétaire Résidence Privée</span>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-[650px] rounded-xl overflow-hidden hidden md:block shadow-2xl"
            >
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUPsWbQmttVfmsG0KQ-P8_5svoXGhahu5MjeNjlnViWF-NngFLWCIU8-nFrTlMXifNjbk7vYw4UcN64AuBSwHfaE2dcAqFD70Eh0u6xstM9yVnFoF-ISbgba-lxhhfb89z8YdnROoDyKwLgsyvhrhCAnDu-tYsWHVL-zfXF9CKKu5wrIQ_39G4eaMShYM2NPyhOivRf3fNka5tm8BW-U5T3OUQfR4r0ZJol6WIXXPnmL_N73EJF6lE6zAR-5DaH8-_J6sb5VvT-rg"
                className="w-full h-full object-cover filter saturate-50 contrast-125"
                alt="Luxury Bathroom"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
