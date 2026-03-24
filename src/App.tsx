import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Instagram, Facebook, Phone, MapPin, Clock, 
  ChevronRight, Star, Scissors, Sparkles, Heart, CheckCircle2,
  Calendar, ArrowRight, User, Mail, MessageSquare
} from 'lucide-react';
import { cn, TREATMENTS, REVIEWS } from './lib/utils';

// --- Components ---

const Navbar = ({ activePage, setActivePage }: { activePage: string, setActivePage: (p: string) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'behandelingen', label: 'Behandelingen' },
    { id: 'over-ons', label: 'Over Ons' },
    { id: 'galerij', label: 'Galerij' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500 py-4 px-6 md:px-12",
      isScrolled ? "glass-nav py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div 
          className="cursor-pointer group"
          onClick={() => setActivePage('home')}
        >
          <h1 className="text-2xl md:text-3xl font-serif tracking-widest uppercase">
            Hairroom <span className="text-gold">UNO</span>
          </h1>
          <div className="h-px w-0 group-hover:w-full bg-gold transition-all duration-500" />
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => setActivePage(link.id)}
              className={cn(
                "text-xs uppercase tracking-[0.2em] font-medium transition-colors hover:text-gold",
                activePage === link.id ? "text-gold" : "text-charcoal"
              )}
            >
              {link.label}
            </button>
          ))}
          <button 
            onClick={() => setActivePage('afspraak')}
            className="btn-premium py-3 px-6 text-[10px]"
          >
            Afspraak Maken
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-charcoal"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-beige border-b border-charcoal/5 p-8 md:hidden flex flex-col space-y-6 items-center shadow-xl"
          >
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => {
                  setActivePage(link.id);
                  setIsMobileMenuOpen(false);
                }}
                className={cn(
                  "text-sm uppercase tracking-widest font-medium",
                  activePage === link.id ? "text-gold" : "text-charcoal"
                )}
              >
                {link.label}
              </button>
            ))}
            <button 
              onClick={() => {
                setActivePage('afspraak');
                setIsMobileMenuOpen(false);
              }}
              className="btn-premium w-full"
            >
              Afspraak Maken
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = ({ setActivePage }: { setActivePage: (p: string) => void }) => (
  <footer className="bg-charcoal text-beige pt-20 pb-10 px-6 md:px-12">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
      <div className="col-span-1 md:col-span-2">
        <h2 className="text-3xl font-serif mb-6 tracking-widest">HAIRROOM <span className="text-gold">UNO</span></h2>
        <p className="text-beige/60 max-w-md mb-8 leading-relaxed font-light">
          Jouw premium dameskapper in Boortmeerbeek. Wij geloven in persoonlijke aandacht, 
          hoogwaardige verzorging en een resultaat dat jouw natuurlijke schoonheid versterkt.
        </p>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-gold transition-colors"><Instagram size={20} /></a>
          <a href="#" className="hover:text-gold transition-colors"><Facebook size={20} /></a>
        </div>
      </div>
      
      <div>
        <h3 className="text-xs uppercase tracking-[0.3em] font-semibold mb-8 text-gold">Navigatie</h3>
        <ul className="space-y-4 text-sm font-light">
          <li><button onClick={() => setActivePage('home')} className="hover:text-gold transition-colors">Home</button></li>
          <li><button onClick={() => setActivePage('behandelingen')} className="hover:text-gold transition-colors">Behandelingen</button></li>
          <li><button onClick={() => setActivePage('over-ons')} className="hover:text-gold transition-colors">Over Ons</button></li>
          <li><button onClick={() => setActivePage('galerij')} className="hover:text-gold transition-colors">Galerij</button></li>
        </ul>
      </div>

      <div>
        <h3 className="text-xs uppercase tracking-[0.3em] font-semibold mb-8 text-gold">Contact</h3>
        <ul className="space-y-4 text-sm font-light">
          <li className="flex items-center space-x-3">
            <MapPin size={16} className="text-gold" />
            <span>Boortmeerbeek, België</span>
          </li>
          <li className="flex items-center space-x-3">
            <Phone size={16} className="text-gold" />
            <span>+32 000 00 00 00</span>
          </li>
          <li className="flex items-center space-x-3">
            <Clock size={16} className="text-gold" />
            <span>Di - Za: 09:00 - 18:00</span>
          </li>
        </ul>
      </div>
    </div>
    
    <div className="max-w-7xl mx-auto pt-10 border-t border-beige/10 flex flex-col md:row justify-between items-center space-y-4 md:space-y-0 text-[10px] uppercase tracking-widest text-beige/40">
      <p>&copy; 2026 Hairroom UNO. Alle rechten voorbehouden.</p>
      <div className="flex space-x-8">
        <a href="#" className="hover:text-beige transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-beige transition-colors">Algemene Voorwaarden</a>
      </div>
    </div>
  </footer>
);

// --- Pages ---

const HomePage = ({ setActivePage }: { setActivePage: (p: string) => void }) => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1920" 
            alt="Hair Salon" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-beige via-transparent to-beige" />
        </div>

        <div className="relative z-10 text-center max-w-4xl">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-xs uppercase tracking-[0.5em] font-semibold text-gold mb-6 block"
          >
            Welkom bij Hairroom UNO
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-8xl font-serif mb-8 leading-tight"
          >
            Jouw Dameskapper in <br /> <span className="italic">Boortmeerbeek</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl font-light text-charcoal/70 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Voor prachtige kapsels, professionele kleuring en een moment van pure ontspanning.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col md:flex-row items-center justify-center gap-6"
          >
            <button onClick={() => setActivePage('afspraak')} className="btn-premium w-full md:w-auto">
              Afspraak Maken
            </button>
            <button onClick={() => setActivePage('behandelingen')} className="btn-outline w-full md:w-auto">
              Ontdek Behandelingen
            </button>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-charcoal/30"
        >
          <div className="w-px h-12 bg-charcoal/20 mx-auto mb-2" />
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        </motion.div>
      </section>

      {/* Salon Experience */}
      <section className="py-32 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
          <div className="w-full md:w-1/2 relative">
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-beige -z-10" />
            <img 
              src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=1000" 
              alt="Salon Interior" 
              className="w-full aspect-[4/5] object-cover shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -right-10 bg-charcoal p-10 text-beige hidden md:block">
              <h3 className="text-4xl font-serif mb-2 italic">10+ Jaar</h3>
              <p className="text-[10px] uppercase tracking-widest opacity-60">Ervaring in Hairstyling</p>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-gold mb-6 block">De Ervaring</span>
            <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">Een oase van rust en <span className="italic">stijl</span></h2>
            <p className="text-lg font-light text-charcoal/70 mb-8 leading-relaxed">
              Bij Hairroom UNO draait alles om jou. In onze moderne salon in Boortmeerbeek 
              ontsnap je even aan de dagelijkse drukte. Wij nemen de tijd om naar je wensen 
              te luisteren en adviseren je op basis van jouw haarconditie en persoonlijke stijl.
            </p>
            <ul className="space-y-6 mb-12">
              {[
                'Persoonlijke aandacht voor elke klant',
                'Gebruik van premium haarproducten',
                'Gespecialiseerd in moderne kleurtechnieken',
                'Een warme en gastvrije sfeer'
              ].map((item, i) => (
                <li key={i} className="flex items-center space-x-4">
                  <div className="w-6 h-6 rounded-full bg-beige flex items-center justify-center text-gold">
                    <CheckCircle2 size={14} />
                  </div>
                  <span className="text-sm font-medium tracking-wide">{item}</span>
                </li>
              ))}
            </ul>
            <button onClick={() => setActivePage('over-ons')} className="btn-outline">
              Lees Ons Verhaal
            </button>
          </div>
        </div>
      </section>

      {/* Popular Treatments */}
      <section className="py-32 px-6 md:px-12 bg-beige">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-gold mb-6 block">Onze Services</span>
            <h2 className="text-4xl md:text-6xl font-serif mb-6">Populaire Behandelingen</h2>
            <div className="w-24 h-px bg-gold mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TREATMENTS.map((t, i) => (
              <motion.div 
                key={t.id}
                whileHover={{ y: -10 }}
                className="bg-white p-10 flex flex-col h-full shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <div className="mb-8 text-gold">
                  {i === 0 && <Scissors size={32} />}
                  {i === 1 && <Sparkles size={32} />}
                  {i === 2 && <Heart size={32} />}
                  {i === 3 && <User size={32} />}
                </div>
                <h3 className="text-2xl font-serif mb-4">{t.title}</h3>
                <p className="text-sm font-light text-charcoal/60 mb-8 flex-grow leading-relaxed">
                  {t.description}
                </p>
                <div className="pt-8 border-t border-beige flex justify-between items-center">
                  <span className="text-lg font-serif italic">{t.price}</span>
                  <button 
                    onClick={() => setActivePage('afspraak')}
                    className="text-gold hover:text-charcoal transition-colors"
                  >
                    <ArrowRight size={20} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <button onClick={() => setActivePage('behandelingen')} className="btn-outline">
              Bekijk Alle Prijzen
            </button>
          </div>
        </div>
      </section>

      {/* Results / Gallery */}
      <section className="py-32 bg-charcoal text-beige overflow-hidden">
        <div className="px-6 md:px-12 max-w-7xl mx-auto mb-20 flex flex-col md:flex-row justify-between items-end gap-8">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-gold mb-6 block">Portfolio</span>
            <h2 className="text-4xl md:text-6xl font-serif">Onze Resultaten</h2>
          </div>
          <button onClick={() => setActivePage('galerij')} className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold flex items-center gap-3 hover:gap-5 transition-all">
            Bekijk Volledige Galerij <ChevronRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 px-2">
          {[
            'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1516914915600-91f7d99ecf61?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&q=80&w=800',
          ].map((img, i) => (
            <div key={i} className="aspect-square overflow-hidden group relative">
              <img 
                src={img} 
                alt="Hair Style" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <Instagram size={32} className="text-gold" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="py-32 px-6 md:px-12 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-gold mb-6 block">Testimonials</span>
            <h2 className="text-4xl md:text-6xl font-serif">Wat klanten zeggen</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {REVIEWS.map((r, i) => (
              <div key={i} className="relative p-10 border border-beige">
                <div className="flex mb-6 text-gold">
                  {[...Array(r.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-lg font-serif italic mb-8 leading-relaxed text-charcoal/80">
                  "{r.text}"
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-beige flex items-center justify-center text-gold font-serif">
                    {r.name.charAt(0)}
                  </div>
                  <span className="text-xs uppercase tracking-widest font-bold">{r.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 md:px-12 bg-beige text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-7xl font-serif mb-8 italic">Klaar voor een nieuw kapsel?</h2>
          <p className="text-xl font-light text-charcoal/70 mb-12">
            Boek vandaag nog je afspraak en ervaar professionele haarverzorging in een luxe omgeving.
          </p>
          <button onClick={() => setActivePage('afspraak')} className="btn-premium px-12 py-6 text-sm">
            Maak Nu Een Afspraak
          </button>
        </div>
      </section>
    </div>
  );
};

const TreatmentsPage = ({ setActivePage }: { setActivePage: (p: string) => void }) => {
  const categories = ['Dames', 'Kleuring', 'Kinderen'];
  
  return (
    <div className="pt-32 pb-32 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-xs uppercase tracking-[0.5em] font-semibold text-gold mb-6 block">Onze Diensten</span>
          <h1 className="text-5xl md:text-7xl font-serif mb-8">Behandelingen & <span className="italic">Prijzen</span></h1>
          <p className="text-lg font-light text-charcoal/60 max-w-2xl mx-auto">
            Wij werken uitsluitend met hoogwaardige producten om de gezondheid en glans van je haar te garanderen.
          </p>
        </div>

        {categories.map(cat => (
          <div key={cat} className="mb-20">
            <h2 className="text-3xl font-serif mb-10 border-b border-gold/20 pb-4 italic">{cat}</h2>
            <div className="space-y-8">
              {TREATMENTS.filter(t => t.category === cat).map(t => (
                <div key={t.id} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 group">
                  <div className="flex-grow">
                    <h3 className="text-xl font-serif mb-1 group-hover:text-gold transition-colors">{t.title}</h3>
                    <p className="text-sm font-light text-charcoal/50">{t.description}</p>
                  </div>
                  <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end">
                    <span className="text-xs uppercase tracking-widest text-charcoal/40">{t.duration}</span>
                    <span className="text-xl font-serif italic">{t.price}</span>
                    <button 
                      onClick={() => setActivePage('afspraak')}
                      className="btn-premium py-2 px-4 text-[10px]"
                    >
                      Boek
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        
        <div className="bg-white p-12 text-center shadow-sm border border-beige">
          <h3 className="text-2xl font-serif mb-4 italic">Speciale wensen?</h3>
          <p className="text-sm font-light text-charcoal/60 mb-8">
            Heb je een specifieke behandeling in gedachten die niet in de lijst staat? 
            Neem gerust contact met ons op voor een adviesgesprek op maat.
          </p>
          <button onClick={() => setActivePage('contact')} className="btn-outline">
            Contacteer Ons
          </button>
        </div>
      </div>
    </div>
  );
};

const AppointmentPage = () => {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    treatment: '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: ''
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  return (
    <div className="pt-32 pb-32 px-6 md:px-12 bg-beige min-h-screen">
      <div className="max-w-3xl mx-auto bg-white p-8 md:p-16 shadow-2xl">
        <div className="flex justify-between mb-16 relative">
          <div className="absolute top-1/2 left-0 w-full h-px bg-beige -z-0" />
          {[1, 2, 3, 4].map(i => (
            <div 
              key={i} 
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold z-10 transition-all duration-500",
                step >= i ? "bg-charcoal text-beige" : "bg-beige text-charcoal/40"
              )}
            >
              {i}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-3xl font-serif mb-8">Kies een behandeling</h2>
              <div className="grid grid-cols-1 gap-4">
                {TREATMENTS.map(t => (
                  <button
                    key={t.id}
                    onClick={() => {
                      setBookingData({...bookingData, treatment: t.title});
                      nextStep();
                    }}
                    className={cn(
                      "p-6 text-left border transition-all duration-300 flex justify-between items-center group",
                      bookingData.treatment === t.title ? "border-gold bg-beige/30" : "border-beige hover:border-gold"
                    )}
                  >
                    <div>
                      <h3 className="font-serif text-xl">{t.title}</h3>
                      <p className="text-xs text-charcoal/50">{t.duration}</p>
                    </div>
                    <span className="font-serif italic text-gold">{t.price}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-3xl font-serif mb-8">Kies datum en tijd</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold mb-3 block">Datum</label>
                  <input 
                    type="date" 
                    className="w-full p-4 border border-beige focus:border-gold outline-none transition-colors"
                    onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold mb-3 block">Tijd</label>
                  <select 
                    className="w-full p-4 border border-beige focus:border-gold outline-none transition-colors"
                    onChange={(e) => setBookingData({...bookingData, time: e.target.value})}
                  >
                    <option value="">Selecteer tijd</option>
                    <option value="09:00">09:00</option>
                    <option value="10:00">10:00</option>
                    <option value="11:00">11:00</option>
                    <option value="14:00">14:00</option>
                    <option value="15:00">15:00</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-between">
                <button onClick={prevStep} className="text-xs uppercase tracking-widest font-bold text-charcoal/40 hover:text-charcoal transition-colors">Terug</button>
                <button 
                  onClick={nextStep} 
                  disabled={!bookingData.date || !bookingData.time}
                  className="btn-premium disabled:opacity-50"
                >
                  Volgende
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-3xl font-serif mb-8">Jouw gegevens</h2>
              <div className="space-y-6 mb-12">
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold mb-3 block text-charcoal/60">Naam</label>
                  <input 
                    type="text" 
                    placeholder="Je volledige naam"
                    className="w-full p-4 border border-beige focus:border-gold outline-none transition-colors"
                    onChange={(e) => setBookingData({...bookingData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold mb-3 block text-charcoal/60">E-mail</label>
                  <input 
                    type="email" 
                    placeholder="je@email.com"
                    className="w-full p-4 border border-beige focus:border-gold outline-none transition-colors"
                    onChange={(e) => setBookingData({...bookingData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold mb-3 block text-charcoal/60">Telefoon</label>
                  <input 
                    type="tel" 
                    placeholder="0400 00 00 00"
                    className="w-full p-4 border border-beige focus:border-gold outline-none transition-colors"
                    onChange={(e) => setBookingData({...bookingData, phone: e.target.value})}
                  />
                </div>
              </div>
              <div className="flex justify-between">
                <button onClick={prevStep} className="text-xs uppercase tracking-widest font-bold text-charcoal/40 hover:text-charcoal transition-colors">Terug</button>
                <button 
                  onClick={nextStep} 
                  disabled={!bookingData.name || !bookingData.email || !bookingData.phone}
                  className="btn-premium disabled:opacity-50"
                >
                  Bevestigen
                </button>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div 
              key="step4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center text-gold mx-auto mb-8">
                <CheckCircle2 size={40} />
              </div>
              <h2 className="text-4xl font-serif mb-4">Afspraak Bevestigd!</h2>
              <p className="text-charcoal/60 mb-12 leading-relaxed">
                Bedankt {bookingData.name}. We hebben je afspraak voor <strong>{bookingData.treatment}</strong> op <strong>{bookingData.date}</strong> om <strong>{bookingData.time}</strong> ontvangen. Je ontvangt spoedig een bevestiging per e-mail.
              </p>
              <button onClick={() => window.location.reload()} className="btn-premium">
                Terug naar Home
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const AboutPage = () => (
  <div className="pt-32 pb-32">
    <div className="px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row gap-20 items-center mb-32">
        <div className="w-full md:w-1/2">
          <span className="text-xs uppercase tracking-[0.5em] font-semibold text-gold mb-6 block">Ons Verhaal</span>
          <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">Passie voor <br /><span className="italic">Hairstyling</span></h1>
          <p className="text-lg font-light text-charcoal/70 mb-8 leading-relaxed">
            Hairroom UNO is ontstaan uit een diepe passie voor het kappersvak en de wens om een plek te creëren waar kwaliteit en ontspanning samenkomen. In het hart van Boortmeerbeek bieden wij een persoonlijke ervaring die verder gaat dan alleen een knipbeurt.
          </p>
          <p className="text-lg font-light text-charcoal/70 mb-12 leading-relaxed">
            Onze aanpak is gebaseerd op vakmanschap, continue bijscholing in de nieuwste technieken en een oprechte interesse in onze klanten. Of je nu komt voor een subtiele verandering of een complete transformatie, wij zorgen ervoor dat je met een glimlach en vol zelfvertrouwen onze salon verlaat.
          </p>
          <div className="grid grid-cols-2 gap-12">
            <div>
              <h3 className="text-3xl font-serif italic text-gold mb-2">100%</h3>
              <p className="text-[10px] uppercase tracking-widest opacity-60">Klanttevredenheid</p>
            </div>
            <div>
              <h3 className="text-3xl font-serif italic text-gold mb-2">Premium</h3>
              <p className="text-[10px] uppercase tracking-widest opacity-60">Producten</p>
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2 relative">
          <img 
            src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=1000" 
            alt="Stylist at work" 
            className="w-full aspect-[3/4] object-cover shadow-2xl"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 border-2 border-gold -z-10 hidden md:block" />
        </div>
      </div>
    </div>
  </div>
);

const GalleryPage = () => {
  const images = [
    'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1516914915600-91f7d99ecf61?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=800',
  ];

  return (
    <div className="pt-32 pb-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-xs uppercase tracking-[0.5em] font-semibold text-gold mb-6 block">Inspiratie</span>
          <h1 className="text-5xl md:text-7xl font-serif mb-8">Onze <span className="italic">Galerij</span></h1>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="aspect-[4/5] overflow-hidden group"
            >
              <img 
                src={img} 
                alt="Hair Portfolio" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ContactPage = () => (
  <div className="pt-32 pb-32 px-6 md:px-12">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
        <div>
          <span className="text-xs uppercase tracking-[0.5em] font-semibold text-gold mb-6 block">Contact</span>
          <h1 className="text-5xl md:text-7xl font-serif mb-12">Neem <span className="italic">Contact</span> op</h1>
          
          <div className="space-y-12 mb-16">
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-white border border-beige flex items-center justify-center text-gold">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-widest font-bold mb-2">Adres</h3>
                <p className="text-charcoal/60 font-light">Boortmeerbeek, België</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-white border border-beige flex items-center justify-center text-gold">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-widest font-bold mb-2">Telefoon</h3>
                <p className="text-charcoal/60 font-light">+32 000 00 00 00</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-white border border-beige flex items-center justify-center text-gold">
                <Clock size={24} />
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-widest font-bold mb-2">Openingsuren</h3>
                <ul className="text-charcoal/60 font-light space-y-1">
                  <li>Di - Vr: 09:00 - 18:30</li>
                  <li>Za: 08:30 - 17:00</li>
                  <li>Zo - Ma: Gesloten</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-10 md:p-16 shadow-2xl border border-beige">
          <h2 className="text-3xl font-serif mb-8 italic">Stuur ons een bericht</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="text" placeholder="Naam" className="w-full p-4 bg-beige/30 border border-beige outline-none focus:border-gold transition-colors" />
              <input type="email" placeholder="E-mail" className="w-full p-4 bg-beige/30 border border-beige outline-none focus:border-gold transition-colors" />
            </div>
            <input type="text" placeholder="Onderwerp" className="w-full p-4 bg-beige/30 border border-beige outline-none focus:border-gold transition-colors" />
            <textarea placeholder="Je bericht" rows={5} className="w-full p-4 bg-beige/30 border border-beige outline-none focus:border-gold transition-colors resize-none"></textarea>
            <button type="submit" className="btn-premium w-full">Verstuur Bericht</button>
          </form>
        </div>
      </div>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [activePage, setActivePage] = useState('home');

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Simulated SEO
    const titles: Record<string, string> = {
      home: 'Hairroom UNO | Jouw Dameskapper in Boortmeerbeek',
      behandelingen: 'Behandelingen & Prijzen | Hairroom UNO',
      'over-ons': 'Ons Verhaal | Hairroom UNO',
      galerij: 'Portfolio & Inspiratie | Hairroom UNO',
      contact: 'Contact & Locatie | Hairroom UNO',
      afspraak: 'Maak een Afspraak | Hairroom UNO'
    };
    document.title = titles[activePage] || 'Hairroom UNO';
  }, [activePage]);

  return (
    <div className="min-h-screen selection:bg-gold selection:text-charcoal">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {activePage === 'home' && <HomePage setActivePage={setActivePage} />}
            {activePage === 'behandelingen' && <TreatmentsPage setActivePage={setActivePage} />}
            {activePage === 'over-ons' && <AboutPage />}
            {activePage === 'galerij' && <GalleryPage />}
            {activePage === 'contact' && <ContactPage />}
            {activePage === 'afspraak' && <AppointmentPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer setActivePage={setActivePage} />
      
      {/* Fixed Appointment Button for Mobile */}
      <div className="fixed bottom-6 right-6 z-40 md:hidden">
        <button 
          onClick={() => setActivePage('afspraak')}
          className="w-16 h-16 bg-charcoal text-gold rounded-full shadow-2xl flex items-center justify-center animate-bounce"
        >
          <Calendar size={24} />
        </button>
      </div>
    </div>
  );
}
