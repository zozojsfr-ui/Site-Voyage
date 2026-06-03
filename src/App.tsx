/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { CURATED_DESTINATIONS, BespokeServices, TESTIMONIALS } from "./data";
import { Destination } from "./types";
import Navigation from "./components/Navigation";
import DestinationDetails from "./components/DestinationDetails";
import TripPlanner from "./components/TripPlanner";
import { 
  Compass, MapPin, ArrowRight, Star, Globe, 
  ChevronLeft, ChevronRight, Quote, Heart, Sparkles, 
  ShieldCheck, ArrowUpRight, Check, CheckCircle2 
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"all" | "spiritual" | "tradition" | "luxe" | "aventure">("all");
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null);
  const [isPlannerOpen, setIsPlannerOpen] = useState(false);
  const [plannerPreselectedDestId, setPlannerPreselectedDestId] = useState<string | undefined>(undefined);
  
  // Custom slider logic for reviews
  const [currentReviewIdx, setCurrentReviewIdx] = useState(0);

  // Active section tracking on scroll
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "destinations", "services", "philosophy", "testimonials"];
      const scrollPos = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNextReview = () => {
    setCurrentReviewIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrevReview = () => {
    setCurrentReviewIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  // Triggered from details panel "Concevoir mon voyage"
  const handleConceiveTrip = (destId: string) => {
    setPlannerPreselectedDestId(destId);
    setSelectedDest(null); // turn off details
    setIsPlannerOpen(true);
  };

  const handleLaunchPlanner = () => {
    setPlannerPreselectedDestId(undefined); // default
    setIsPlannerOpen(true);
  };

  const handleScrollToDestinations = () => {
    const el = document.getElementById("destinations");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Get filtered items for interactive categories
  const filteredDestinations = activeTab === "all" 
    ? CURATED_DESTINATIONS 
    : CURATED_DESTINATIONS.filter(d => d.category === activeTab);

  return (
    <div className="min-h-screen flex flex-col bg-background-warm selection:bg-primary-fixed selection:text-on-primary-fixed relative">
      
      {/* Sticky Premium Nav */}
      <Navigation 
        onPlanTripClick={handleLaunchPlanner} 
        activeSection={activeSection} 
      />

      <main className="flex-grow pt-0">
        
        {/* HERO SECTION */}
        <section
          id="hero"
          className="relative h-[92vh] flex items-center justify-center overflow-hidden"
        >
          {/* Cover backdrop */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoaDTwy0zV8d2vsdH2wM5BwhCueunuxnKUDiMqgJ66l1UCoTXHeipf8anAhzFzg9L2IQbstR2kBc-_uyrK-YMjDkRyXLXVXiLuf_tnJB0Bg5qA5CHv_aJAfjBQ20DQ_zq93HMXGWwFaJcaG-lpoKAdqWKyBi3AnbKcw_-eCaGPEF40lRi_u3Ez_fpUL6mUaVGEeWKvYdquedT-GYylNj1440yFEDRCRoa5V214q5TvNXABrLHH_zSsCsn0RQ6fc1WvslJnNjGV6vfq"
              alt="Terrasses de riz d'Asie du Sud-Est"
              className="w-full h-full object-cover brightness-[0.82] transition-transform duration-1000 scale-100 hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background-warm via-transparent to-neutral-charcoal/30" />
          </div>

          {/* Intimate Luxury Glass Card layout */}
          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full flex justify-start items-center select-none pt-12">
            <div className="max-w-2xl bg-white/10 backdrop-blur-md p-8 md:p-14 rounded-2xl border border-white/20 shadow-2xl animate-fade-in-up">
              <h1 className="font-serif text-5xl md:text-6xl text-white mb-6 leading-tight tracking-tight">
                Vivez l'Inoubliable
              </h1>
              <p className="font-sans text-white/90 text-sm md:text-lg mb-10 max-w-lg leading-relaxed font-light">
                Découvrez des horizons lointains à travers des voyages conçus avec une attention méticuleuse aux plus infimes détails.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleScrollToDestinations}
                  className="bg-white text-primary hover:bg-neutral-charcoal hover:text-white px-8 py-4 rounded-full font-serif font-bold text-sm transition-all duration-300 shadow-lg cursor-pointer"
                >
                  Explorer nos Destinations
                </button>
                <button
                  onClick={handleLaunchPlanner}
                  className="bg-primary hover:bg-neutral-charcoal text-white px-8 py-4 rounded-full font-serif text-sm transition-all duration-300 border border-primary/20 cursor-pointer shadow-lg"
                >
                  Concevoir mon voyage
                </button>
              </div>
            </div>
          </div>

          {/* Elegant down arrow scroll helper */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-1.5 animate-bounce">
            <span className="text-xxs tracking-widest text-white/90 uppercase font-sans">Défiler</span>
            <div className="w-1 h-1.5 bg-white rounded-full" />
          </div>
        </section>


        {/* NOS SERVICES EXCLUSIFS */}
        <section
          id="services"
          className="py-24 md:py-32 max-w-7xl mx-auto px-6 md:px-12 scroll-mt-20"
        >
          <div className="text-center max-w-xl mx-auto mb-16 md:mb-24 select-none">
            <span className="font-sans text-xs uppercase tracking-[0.2em] text-secondary font-semibold block mb-3">Expertise & Luxe</span>
            <h2 className="font-serif text-3.5xl md:text-4xl text-neutral-charcoal tracking-tight leading-tight">
              Nos Services Exclusifs
            </h2>
            <div className="w-12 h-0.5 bg-primary mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BespokeServices.map((service, index) => {
              return (
                <div 
                  key={service.id}
                  className="group p-8 md:p-10 bg-surface-low rounded-2xl hover:bg-white hover:shadow-2xl hover:shadow-primary/5 hover:border-primary/20 border border-surface-container/35 transition-all duration-500"
                >
                  <div className="mb-8 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    {service.id === "custom" && <Sparkles className="w-5 h-5" />}
                    {service.id === "exclusive" && <ShieldCheck className="w-5 h-5" />}
                    {service.id === "support" && <Compass className="w-5 h-5" />}
                  </div>
                  <h3 className="font-serif text-xl md:text-2xl text-neutral-charcoal mb-4 tracking-tight group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="font-sans text-muted-grey text-sm md:text-base leading-relaxed">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>


        {/* DESTINATIONS INSPIRANTES */}
        <section
          id="destinations"
          className="py-24 md:py-32 bg-surface-high/20 border-y border-surface-container/40 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            
            {/* Header description */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16 select-none">
              <div className="max-w-md">
                <span className="font-sans text-xs uppercase tracking-[0.2em] text-secondary font-semibold block mb-3">Inspiration</span>
                <h2 className="font-serif text-3.5xl md:text-4xl text-neutral-charcoal tracking-tight leading-tight">
                  Destinations Inspirantes
                </h2>
                <div className="w-12 h-0.5 bg-primary mt-4" />
              </div>

              {/* Dynamic Interactive Category Selector tabs */}
              <div className="flex flex-wrap gap-2 scrollbar-none">
                {[
                  { key: "all", label: "Tous" },
                  { key: "spiritual", label: "Spiritualité" },
                  { key: "tradition", label: "Tradition" },
                  { key: "luxe", label: "Luxe d'exception" },
                  { key: "aventure", label: "Nature & Aventure" }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key as any)}
                    className={`px-4.5 py-2.5 rounded-full text-xs font-sans tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                      activeTab === tab.key
                        ? "bg-primary text-white shadow-sm font-medium"
                        : "bg-surface-low hover:bg-surface-high text-neutral-charcoal"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid display layout matching requested exact visual assets */}
            {filteredDestinations.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                
                {/* Bali - Featured Destination on left (col-span-7) with elegant top arch! */}
                <div className="md:col-span-7 group cursor-pointer flex flex-col" onClick={() => setSelectedDest(CURATED_DESTINATIONS[0])}>
                  <div className="relative overflow-hidden arch-image aspect-[4/5] shadow-lg">
                    <img
                      src={CURATED_DESTINATIONS[0].image}
                      alt={CURATED_DESTINATIONS[0].title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-charcoal/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                    
                    <div className="absolute top-6 left-6 bg-white/20 backdrop-blur-md text-white border border-white/20 py-1.5 px-4 rounded-full text-xxs font-sans tracking-widest uppercase">
                      L'or ancestral
                    </div>
                  </div>

                  <div className="mt-6 flex justify-between items-start">
                    <div>
                      <h4 className="font-serif text-2xl text-neutral-charcoal group-hover:text-primary transition-colors">
                        {CURATED_DESTINATIONS[0].title}
                      </h4>
                      <p className="text-secondary font-sans text-xs tracking-widest uppercase mt-1.5 font-semibold">
                        {CURATED_DESTINATIONS[0].subtitle}
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Subdestinations Stacked on right (col-span-5) */}
                <div className="md:col-span-5 flex flex-col gap-10">
                  
                  {/* Kyoto - Aspect-square card */}
                  <div className="group cursor-pointer flex flex-col" onClick={() => setSelectedDest(CURATED_DESTINATIONS[1])}>
                    <div className="relative overflow-hidden rounded-2xl aspect-[1.1] shadow-md">
                      <img
                        src={CURATED_DESTINATIONS[1].image}
                        alt={CURATED_DESTINATIONS[1].title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-neutral-charcoal/40 via-transparent to-transparent opacity-60" />
                    </div>

                    <div className="mt-5 flex justify-between items-start">
                      <div>
                        <h4 className="font-serif text-xl text-neutral-charcoal group-hover:text-primary transition-colors">
                          {CURATED_DESTINATIONS[1].title}
                        </h4>
                        <p className="text-secondary font-sans text-xs tracking-widest uppercase mt-1.5 font-semibold">
                          {CURATED_DESTINATIONS[1].subtitle}
                        </p>
                      </div>
                      <div className="w-9 h-9 rounded-full border border-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>

                  {/* Maldives - Aspect 16/9 card */}
                  <div className="group cursor-pointer flex flex-col" onClick={() => setSelectedDest(CURATED_DESTINATIONS[2])}>
                    <div className="relative overflow-hidden rounded-2xl aspect-[1.65] shadow-md">
                      <img
                        src={CURATED_DESTINATIONS[2].image}
                        alt={CURATED_DESTINATIONS[2].title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-neutral-charcoal/40 via-transparent to-transparent opacity-60" />
                    </div>

                    <div className="mt-5 flex justify-between items-start">
                      <div>
                        <h4 className="font-serif text-xl text-neutral-charcoal group-hover:text-primary transition-colors">
                          {CURATED_DESTINATIONS[2].title}
                        </h4>
                        <p className="text-secondary font-sans text-xs tracking-widest uppercase mt-1.5 font-semibold">
                          {CURATED_DESTINATIONS[2].subtitle}
                        </p>
                      </div>
                      <div className="w-9 h-9 rounded-full border border-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            ) : (
              <div className="text-center py-20 bg-surface-low rounded-2xl border border-dashed">
                <p className="font-serif text-lg text-primary">Aucun joyau ne correspond à ce filtre actuellement.</p>
                <button onClick={() => setActiveTab("all")} className="text-xs text-secondary underline mt-2">Réinitialiser les filtres</button>
              </div>
            )}

            {/* Extended Extra Curations Grid for secondary filtered options (Bhoutan, Rajasthan) */}
            {activeTab !== "all" && activeTab !== "spiritual" && activeTab !== "tradition" && filteredDestinations.length > 1 && (
              <div className="mt-16 pt-12 border-t border-surface-container/40">
                <h4 className="font-serif text-xl text-neutral-charcoal mb-6">Curations Additionnelles</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {filteredDestinations.slice(1).map((dest) => (
                    <div 
                      key={dest.id}
                      onClick={() => setSelectedDest(dest)}
                      className="bg-white rounded-xl overflow-hidden border border-surface-container/60 hover:shadow-lg hover:border-primary/40 transition-all p-4 flex gap-4 cursor-pointer items-center"
                    >
                      <img src={dest.image} alt={dest.title} className="w-24 h-24 rounded-lg object-cover" />
                      <div>
                        <span className="text-xxs text-primary font-semibold font-sans tracking-wider uppercase">{dest.categoryLabel}</span>
                        <h5 className="font-serif text-base text-neutral-charcoal mt-1">{dest.title}</h5>
                        <p className="text-xs text-muted-grey mt-0.5 line-clamp-1">{dest.subtitle}</p>
                        <p className="text-xs text-secondary mt-2 font-medium">{dest.priceEstimate}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Horizontal full grid overview for "Tous" tab showing secondary list */}
            {activeTab === "all" && (
              <div className="mt-16 pt-12 border-t border-surface-container/40">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="font-serif text-2xl text-neutral-charcoal">La Collection complète</h3>
                  <span className="text-xs text-muted-grey font-sans">{CURATED_DESTINATIONS.length} Échappées uniques</span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {CURATED_DESTINATIONS.slice(3).map((dest) => (
                    <div 
                      key={dest.id} 
                      onClick={() => setSelectedDest(dest)}
                      className="group bg-white rounded-2xl overflow-hidden border border-surface-container/50 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col"
                    >
                      <div className="relative h-48 w-full overflow-hidden">
                        <img 
                          src={dest.image} 
                          alt={dest.title} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                        />
                      </div>
                      <div className="p-6 flex-grow flex flex-col">
                        <span className="text-xxs text-secondary uppercase font-semibold font-sans tracking-wider">{dest.subtitle}</span>
                        <h4 className="font-serif text-xl text-neutral-charcoal mt-2 group-hover:text-primary transition-colors">{dest.title}</h4>
                        <p className="text-xs text-neutral-charcoal font-serif mt-2 line-clamp-2 leading-relaxed">{dest.description}</p>
                        <div className="mt-6 pt-4 border-t border-surface-container/40 flex justify-between items-center text-xs">
                          <span className="text-muted-grey font-sans">{dest.duration}</span>
                          <span className="text-primary font-serif font-semibold">{dest.priceEstimate}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </section>


        {/* POURQUOI EVASIA - IMMERSIVE NARRATIVE */}
        <section
          id="philosophy"
          className="py-24 md:py-32 max-w-7xl mx-auto px-6 md:px-12 scroll-mt-20 select-none"
        >
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            
            {/* Block copy and statistics */}
            <div className="lg:w-1/2 space-y-8">
              <div className="space-y-4">
                <span className="font-sans text-xs uppercase tracking-[0.2em] text-secondary font-semibold block">La Haute Couture du Voyage</span>
                <h2 className="font-serif text-3.5xl md:text-4.5xl text-neutral-charcoal leading-tight tracking-tight">
                  L'art de voyager autrement
                </h2>
                <div className="w-12 h-0.5 bg-primary mt-4" />
              </div>

              <p className="font-sans text-muted-grey text-base md:text-lg leading-relaxed font-light">
                Chez Evasia, nous croyons profondément que le voyage d'exception ne se mesure pas aux kilomètres parcourus, mais à la résonance intime de l'instant. Notre mission sacrée est de transformer chaque départ en un chef d'œuvre narratif, marqué par une passion humble, discrète et l'excellence absolue.
              </p>

              {/* Stat units */}
              <div className="grid grid-cols-2 gap-y-8 gap-x-10 pt-4">
                <div className="group border-l-[1.5px] border-primary/20 pl-4.5">
                  <div className="font-serif text-3.5xl md:text-4xl text-primary font-normal group-hover:translate-x-1 transition-transform">15+</div>
                  <p className="text-xs font-sans uppercase tracking-widest text-muted-grey font-semibold mt-1">Années d'Expertise</p>
                </div>

                <div className="group border-l-[1.5px] border-primary/20 pl-4.5">
                  <div className="font-serif text-3.5xl md:text-4xl text-primary font-normal group-hover:translate-x-1 transition-transform">200</div>
                  <p className="text-xs font-sans uppercase tracking-widest text-muted-grey font-semibold mt-1">Partenaires Exclusifs</p>
                </div>

                <div className="group border-l-[1.5px] border-primary/20 pl-4.5">
                  <div className="font-serif text-3.5xl md:text-4xl text-primary font-normal group-hover:translate-x-1 transition-transform">98%</div>
                  <p className="text-xs font-sans uppercase tracking-widest text-muted-grey font-semibold mt-1">Voyageurs Satisfaits</p>
                </div>

                <div className="group border-l-[1.5px] border-primary/20 pl-4.5">
                  <div className="font-serif text-3.5xl md:text-4xl text-primary font-normal group-hover:translate-x-1 transition-transform">45</div>
                  <p className="text-xs font-sans uppercase tracking-widest text-muted-grey font-semibold mt-1">Pays Explorés</p>
                </div>
              </div>
            </div>

            {/* Visual Gold Coin - Luxury narrative graphic frame */}
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary/5 rounded-full blur-2xl -z-10" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-secondary/5 rounded-full blur-xl -z-10" />
              
              <div className="relative rounded-2xl overflow-hidden shadow-2xl skew-y-0 hover:skew-y-0 transition-transform duration-700 hover:scale-[1.01]">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDte_uk5SZE4TVFeCv86nnM9pfBmdzg8mv8mflTW3LM7z8I1eF2hBeUwNhzQYnUrY-hctvf71wC7AWlfw-ucnbJLa25HiIoVGkwAFlzYKY1G5yGiESX3lbXHOZtZ12tUGZ3wwJ7OYdYidRkda_oAvtx_z0wthjStIvkVkDSIzjzdyFAfg1BsM1lj1NsGac4hBaEGK6MVSBDg0_MLy-ReXfutRL2OMZuW5ie_fsUJfnUT2hVCe8hywewAXSnEwTFUSwex1nqM1WDaxNE"
                  alt="Sceau d'or symbolique du voyage d'art"
                  className="w-full h-auto object-cover md:max-h-[500px]"
                />
                
                {/* Embedded dynamic Floating badge */}
                <div className="absolute bottom-6 right-6 bg-background-warm/95 backdrop-blur-md p-4 rounded-xl border border-surface-container max-w-[200px] shadow-lg animate-pulse hover:animate-none">
                  <span className="text-xxs font-sans uppercase tracking-widest text-secondary block font-bold">Label Honoraire</span>
                  <p className="font-serif text-xs text-neutral-charcoal mt-1">Meilleure Conciergerie Privative d'Asie</p>
                </div>
              </div>
            </div>

          </div>
        </section>


        {/* TESTIMONIALS SLIDER SECTION */}
        <section
          id="testimonials"
          className="py-24 bg-surface-low border-t border-surface-container/60 scroll-mt-20 overflow-hidden"
        >
          <div className="max-w-4xl mx-auto px-6 text-center relative select-none">
            <span className="font-sans text-xs uppercase tracking-[0.2em] text-secondary font-semibold block mb-8">Paroles de Voyageurs</span>
            
            {/* Carousel display container */}
            <div className="relative min-h-[220px] flex items-center justify-center">
              <Quote className="w-24 h-24 text-primary/10 absolute -top-8 left-1/2 -translate-x-1/2 pointer-events-none" />
              
              <div className="space-y-6 relative z-10 animate-fade-in px-4">
                <p className="font-serif text-xl md:text-2.5xl text-neutral-charcoal italic leading-relaxed text-center font-light">
                  " {TESTIMONIALS[currentReviewIdx].quote} "
                </p>
                
                {/* Author footer metadata */}
                <div className="flex flex-col items-center">
                  <div className="w-12 h-[1px] bg-primary mb-4" />
                  <span className="font-sans text-sm md:text-base font-bold text-neutral-charcoal">
                    {TESTIMONIALS[currentReviewIdx].author}
                  </span>
                  <span className="font-sans text-xs uppercase tracking-wider text-muted-grey mt-1">
                    {TESTIMONIALS[currentReviewIdx].trip}
                  </span>
                </div>
              </div>
            </div>

            {/* Slider triggers */}
            <div className="flex justify-center items-center gap-6 mt-10">
              <button
                onClick={handlePrevReview}
                className="p-2.5 border border-surface-container rounded-full hover:bg-white text-muted-grey hover:text-primary transition-all duration-200 active:scale-90 cursor-pointer"
                aria-label="Témoignage précédent"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="font-sans text-xs text-muted-grey">
                {currentReviewIdx + 1} / {TESTIMONIALS.length}
              </span>
              <button
                onClick={handleNextReview}
                className="p-2.5 border border-surface-container rounded-full hover:bg-white text-muted-grey hover:text-primary transition-all duration-200 active:scale-90 cursor-pointer"
                aria-label="Témoignage suivant"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

      </main>


      {/* FOOTER */}
      <footer className="bg-surface-low py-16 border-t border-surface-container/40 select-none">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16 items-start">
            
            {/* Branding block */}
            <div className="md:col-span-4 space-y-6">
              <div 
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="cursor-pointer inline-block"
              >
                <img
                  src="https://lh3.googleusercontent.com/aida/ADBb0uiPCrsZPnqhiEuI_P_rDBF6BBxx5x6j1ugWShhiYSBp9YHxz7IvCyxdAsmU5bjC8qq5QZ4mhbSW221dCH24Y4GiBafP49c5Tv-Q09dLjGcVqwPw6gpJ645ELBDBNvhnIRhPT25vWPRQAkYXddkY6x1qj47bKl3VCMpAGsXvxG4bPqSyKOZpvyRUjkzrC6MvuWHaWeU-3MmIkBqjkEMMF90QQlmjiDqYT74jjGdR68DDWMdSaNe21MZgxpDnKMoeXQO_ygppOs4AWD8"
                  alt="Evasia Logo"
                  className="h-9 w-auto opacity-95"
                />
              </div>
              <p className="font-sans text-muted-grey text-sm md:text-base leading-relaxed max-w-xs font-light">
                Créateurs de voyages d'exception pour les explorateurs en quête de sens, de sérénité et de raffinement souverain.
              </p>
            </div>

            {/* Links block */}
            <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-10">
              
              <div>
                <h5 className="font-sans text-xs uppercase tracking-widest text-neutral-charcoal font-semibold mb-6">Navigation</h5>
                <ul className="space-y-4">
                  {["Destinations", "Services", "Philosophie", "Témoignages"].map((item) => (
                    <li key={item}>
                      <button
                        onClick={() => {
                          const target = item === "Philosophie" ? "philosophy" : item.toLowerCase();
                          const el = document.getElementById(target);
                          if (el) el.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="font-sans text-sm text-muted-grey hover:text-primary transition-colors cursor-pointer text-left focus:outline-none"
                      >
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h5 className="font-sans text-xs uppercase tracking-widest text-neutral-charcoal font-semibold mb-6">Légal</h5>
                <ul className="space-y-4 text-sm text-muted-grey">
                  <li><a href="#" className="hover:text-primary transition-colors">Confidentialité</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Mentions Légales</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">CGV</a></li>
                </ul>
              </div>

              <div>
                <h5 className="font-sans text-xs uppercase tracking-widest text-neutral-charcoal font-semibold mb-6">Réseaux</h5>
                <ul className="space-y-4 text-sm text-muted-grey">
                  <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">LinkedIn</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Facebook</a></li>
                </ul>
              </div>

            </div>

          </div>

          {/* Bottom Bar copyright & sharing */}
          <div className="pt-8 border-t border-surface-container/30 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
            <p className="font-sans text-muted-grey tracking-wide">
              © 2026 Evasia. All rights reserved. Curated travel with silent prestige for the discerning explorer.
            </p>
            
            <div className="flex gap-6 items-center text-muted-grey">
              <span className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer" title="Choix de langue">
                <Globe className="w-4 h-4" />
                <span>FR</span>
              </span>
              <a href="#" className="hover:text-primary transition-colors" title="Partager">
                <Compass className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
      </footer>


      {/* DETAIL DRAWER / SLIDE-OVER */}
      <DestinationDetails
        destination={selectedDest}
        onClose={() => setSelectedDest(null)}
        onConceiveTrip={handleConceiveTrip}
      />


      {/* TRIP PLANNER MODAL */}
      {isPlannerOpen && (
        <TripPlanner
          onClose={() => setIsPlannerOpen(false)}
          preselectedDestinationId={plannerPreselectedDestId}
        />
      )}

    </div>
  );
}
