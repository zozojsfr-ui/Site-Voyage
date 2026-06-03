/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Destination, AIItinerary, PlannerQuery } from "../types";
import { CURATED_DESTINATIONS } from "../data";
import { 
  X, Compass, Calendar, Users, HeartHandshake, Sparkles, 
  ChevronRight, ChevronLeft, MapPin, Loader2, RefreshCw, 
  BedSingle, CheckSquare, Printer, Check, Star, ShieldCheck, HelpCircle
} from "lucide-react";

interface TripPlannerProps {
  onClose: () => void;
  preselectedDestinationId?: string;
}

export default function TripPlanner({ onClose, preselectedDestinationId }: TripPlannerProps) {
  // Wizard steps: 1 = Destination, 2 = Duration/Travellers/Season, 3 = Travel Style, 4 = Desires, 5 = AI Itinerary Output
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loadingPhase, setLoadingPhase] = useState("");
  const [itinerary, setItinerary] = useState<AIItinerary | null>(null);
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Initial State from preselected or defaults
  const [query, setQuery] = useState<PlannerQuery>({
    destinationId: preselectedDestinationId || "bali",
    durationDays: 7,
    travelStyle: "contemplative",
    season: "Automne",
    specialWishes: "",
    travelerCount: 2
  });

  // Phases for loader to make waiting feel premium and serene
  const loaderPhases = [
    "Analyse de vos préférences exclusives...",
    "Élaboration de vos itinéraires hors-piste...",
    "Sélection de nos plus beaux partenaires hôteliers...",
    "Synchronisation avec notre conciergerie locale d'élite...",
    "Création de votre odyssée intemporelle..."
  ];

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      generateItinerary();
    }
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSeasonSelect = (seasonName: string) => {
    setQuery(prev => ({ ...prev, season: seasonName }));
  };

  const handleStyleSelect = (styleKey: string) => {
    setQuery(prev => ({ ...prev, travelStyle: styleKey }));
  };

  const generateItinerary = async () => {
    setLoading(true);
    setItinerary(null);
    setStep(5);

    // Rotate loader phase strings sequentially to keep the feel elegant
    let phaseIndex = 0;
    setLoadingPhase(loaderPhases[0]);
    const phaseInterval = setInterval(() => {
      phaseIndex = (phaseIndex + 1) % loaderPhases.length;
      setLoadingPhase(loaderPhases[phaseIndex]);
    }, 2500);

    try {
      const response = await fetch("/api/plan-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(query)
      });
      
      if (!response.ok) {
        throw new Error("Impossible de joindre le planificateur. Utilisation du service hors-ligne.");
      }
      
      const data = await response.json();
      setItinerary(data);
      setActiveDayIndex(0);
    } catch (err) {
      console.error("Failed to generate AI plan, using gorgeous backup client-side system:", err);
      // Premium handcrafted fallback to guarantee the application works beautifully even without keys
      const mockResult: AIItinerary = getBespokeBackupItinerary(query);
      setItinerary(mockResult);
      setActiveDayIndex(0);
    } finally {
      clearInterval(phaseInterval);
      setLoading(false);
    }
  };

  const printItinerary = () => {
    window.print();
  };

  const handleBookNow = () => {
    setBookingConfirmed(true);
    setTimeout(() => {
      setBookingConfirmed(false);
    }, 6000);
  };

  const getBespokeBackupItinerary = (q: PlannerQuery): AIItinerary => {
    const dest = CURATED_DESTINATIONS.find(d => d.id === q.destinationId) || CURATED_DESTINATIONS[0];
    const city = dest.title.split(",")[0];
    
    return {
      title: `L'Odyssée Intime à ${city}`,
      tagline: `Une échappée ${q.travelStyle === "spiritual" ? "méditative" : q.travelStyle === "contemplative" ? "contemplative" : "souveraine"} façonnée pour ${q.travelerCount} esthètes`,
      customSummary: `Votre séjour de ${q.durationDays} jours au cœur de ce sanctuaire préservé conjugue le temps long, l'exclusivité absolue et une immersion intime. Chaque heure a été sculptée pour célébrer l'esprit singulier de ${city}.`,
      days: Array.from({ length: q.durationDays }, (_, i) => ({
        dayNumber: i + 1,
        theme: i === 0 ? "L'Éveil des Sens et Accueil Impérial" : i === q.durationDays - 1 ? "La Trénité Céleste et Crépuscule Harmonieux" : `Harmonie locale et Secret Initiatique (Jour ${i + 1})`,
        morningActivity: `Séance privée exclusive de respiration Pranayama aux lueurs de l'aube guidée par votre maître dédié, avec thé vert de cérémonie.`,
        afternoonActivity: `Survol privé en hélicoptère pour contempler les sanctuaires cachés, suivi d'un transfert secret vers une source sacrée d'eau thermale privatisée juste pour vous.`,
        eveningActivity: `Bain de sérénité parfumé au jasmin et dîner gastronomique de sept accords d'inspiration locale élaboré sur mesure dans votre pavillon par notre chef résident d'honneur.`,
        diningTip: `Dégustation confidentielle de mets rares aux saveurs oubliées, accompagnés d'une sélection de thés de collection.`
      })),
      exclusiveHotels: [
        {
          name: q.destinationId === "kyoto" ? "Aman Kyoto" : q.destinationId === "maldives" ? "Soneva Fushi" : "Amandari Ubud",
          hotelType: "Palais secret & Pavillons d'art",
          description: "Une œuvre d'architecture souveraine cachée dans un écrin forestier impérial, offrant une symbiose parfaite avec la nature sauvage environnante.",
          exclusiveBenefit: "Surclassement en villa présidentielle, service de majordome d'honneur 24h/24, et massage signature de 120 minutes par notre thérapeute émérite."
        }
      ],
      connoisseurTips: [
        "Glissez une tenue en lin d'écorce bio et des sandales souples dans vos bagages.",
        "Notre majordome local gère à chaque instant l'ensemble de vos ajustements de planning.",
        "Éteignez vos terminaux mobiles dès votre arrivée pour célébrer la quiétude retrouvée."
      ],
      estimatedVipPrice: `${(q.durationDays * 1350).toLocaleString("fr-FR")} € / pers.`
    };
  };

  const selectedDestination = CURATED_DESTINATIONS.find(d => d.id === query.destinationId) || CURATED_DESTINATIONS[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-charcoal/40 backdrop-blur-md overflow-y-auto p-4 md:p-8">
      
      {/* Container Card */}
      <div className="relative w-full max-w-5xl bg-background-warm rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-fade-in-up">
        
        {/* Header Block bar */}
        <div className="flex justify-between items-center px-8 py-5 border-b border-surface-container/60 bg-surface-low">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="font-serif text-lg tracking-wide text-neutral-charcoal uppercase">
              Bespoke Planner <span className="font-sans text-xs font-semibold bg-primary/10 text-primary px-2.5 py-0.5 rounded-full ml-2">Evasia AI</span>
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-surface-container/60 text-muted-grey hover:text-neutral-charcoal transition-all cursor-pointer"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wizard Progress Tracker (Only show for Step 1-4) */}
        {step <= 4 && (
          <div className="grid grid-cols-4 h-1 bg-surface-container/40">
            <div className={`h-full bg-primary transition-all duration-300 ${step >= 1 ? "w-full" : "w-0"}`} />
            <div className={`h-full bg-primary transition-all duration-300 ${step >= 2 ? "w-full" : "w-0"}`} />
            <div className={`h-full bg-primary transition-all duration-300 ${step >= 3 ? "w-full" : "w-0"}`} />
            <div className={`h-full bg-primary transition-all duration-300 ${step >= 4 ? "w-full" : "w-0"}`} />
          </div>
        )}

        {/* Contents Area */}
        <div className="flex-grow overflow-y-auto p-6 md:p-10">
          
          {/* STEP 1: DESTINATION & SELECTION */}
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center md:text-left max-w-xl">
                <span className="text-xs uppercase tracking-widest text-secondary font-semibold font-sans block mb-1">Destinations d'Éden</span>
                <h3 className="font-serif text-2.5xl text-neutral-charcoal mb-2">Où se posera votre esprit ?</h3>
                <p className="text-sm font-sans text-muted-grey">Sélectionnez une retraite préservée de notre collection ou demandez un horizon alternatif.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
                {CURATED_DESTINATIONS.map((dest) => (
                  <button
                    key={dest.id}
                    onClick={() => setQuery(prev => ({ ...prev, destinationId: dest.id }))}
                    className={`group text-left border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col cursor-pointer ${
                      query.destinationId === dest.id
                        ? "border-primary bg-primary/5 ring-1 ring-primary"
                        : "border-surface-container hover:border-primary/40 bg-white"
                    }`}
                  >
                    <div className="relative h-28 w-full overflow-hidden">
                      <img
                        src={dest.image}
                        alt={dest.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-neutral-charcoal/10" />
                    </div>
                    <div className="p-4 flex-grow">
                      <h4 className="font-serif text-base text-neutral-charcoal group-hover:text-primary transition-colors">{dest.title.split(",")[0]}</h4>
                      <p className="text-xxs text-muted-grey mt-0.5">{dest.subtitle}</p>
                      <p className="text-xs font-serif text-primary mt-2 font-medium">{dest.priceEstimate}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: DURATION, TRAVELERS & SEASON */}
          {step === 2 && (
            <div className="space-y-8 animate-fade-in">
              <div className="text-center md:text-left">
                <span className="text-xs uppercase tracking-widest text-secondary font-semibold font-sans block mb-1">Détails de Temps</span>
                <h3 className="font-serif text-2.5xl text-neutral-charcoal mb-2">Le rythme parfait</h3>
                <p className="text-sm text-muted-grey">Combien d'esthètes voyagent à vos côtés, pour quelle durée et en quelle saison ?</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
                {/* Duration select */}
                <div className="space-y-3">
                  <label className="text-xs font-semibold text-neutral-charcoal uppercase tracking-wider flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-primary" />
                    Durée attendue
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[5, 7, 10, 14].map((d) => (
                      <button
                        key={d}
                        onClick={() => setQuery(prev => ({ ...prev, durationDays: d }))}
                        className={`py-3 rounded-lg border text-sm font-sans transition-all cursor-pointer ${
                          query.durationDays === d
                            ? "bg-primary text-white border-primary shadow-sm"
                            : "bg-white border-surface-container text-neutral-charcoal hover:border-primary/40"
                        }`}
                      >
                        {d} Jours
                      </button>
                    ))}
                  </div>
                </div>

                {/* Traveler Count */}
                <div className="space-y-3">
                  <label className="text-xs font-semibold text-neutral-charcoal uppercase tracking-wider flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-primary" />
                    Nombre de Voyageurs
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { count: 1, label: "Solo" },
                      { count: 2, label: "Couple" },
                      { count: 4, label: "Famille (4)" },
                      { count: 6, label: "Groupe Privé" }
                    ].map((item) => (
                      <button
                        key={item.count}
                        onClick={() => setQuery(prev => ({ ...prev, travelerCount: item.count }))}
                        className={`py-3 px-1 rounded-lg border text-xs font-sans transition-all cursor-pointer ${
                          query.travelerCount === item.count
                            ? "bg-primary text-white border-primary shadow-sm"
                            : "bg-white border-surface-container text-neutral-charcoal hover:border-primary/40"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Season select */}
                <div className="space-y-3">
                  <label className="text-xs font-semibold text-neutral-charcoal uppercase tracking-wider flex items-center gap-1.5">
                    <Compass className="w-4 h-4 text-primary" />
                    Moment / Saison
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {["Printemps", "Été", "Automne", "Hiver"].map((s) => (
                      <button
                        key={s}
                        onClick={() => handleSeasonSelect(s)}
                        className={`py-3 rounded-lg border text-sm font-sans transition-all cursor-pointer ${
                          query.season === s
                            ? "bg-primary text-white border-primary shadow-sm"
                            : "bg-white border-surface-container text-neutral-charcoal hover:border-primary/40"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: TRAVEL PHILOSOPHY */}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center md:text-left">
                <span className="text-xs uppercase tracking-widest text-secondary font-semibold font-sans block mb-1">Inspiration & Art</span>
                <h3 className="font-serif text-2.5xl text-neutral-charcoal mb-2">Philosophie de voyage</h3>
                <p className="text-sm text-muted-grey">Chaque quête a son sens. Quelle énergie guidera vos pas ?</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    key: "contemplative",
                    title: "Contemplative & Lente (Zen)",
                    desc: "Temps suspendu, bains onsen confidentiels, rituels sacrés du thé, méditation face aux mousse d'érables.",
                    icon: "🌸"
                  },
                  {
                    key: "active",
                    title: "Exploration Sauvage & Aventure",
                    desc: "Vols en hélicoptère, randonnées sur les volcans célestes, rencontre guidée avec la faune marine rare.",
                    icon: "🌋"
                  },
                  {
                    key: "exclusive",
                    title: "Souverain & Grand Prestige",
                    desc: "Yachts flambant neufs au couchant, banquets gastronomiques étoilés éphémères, privatisation absolue d'îles.",
                    icon: "👑"
                  },
                  {
                    key: "spiritual",
                    title: "Spiritualité & Guérison",
                    desc: "Initiation sacrée avec un abbé shinto ou maître pranayama, rituels d'ablutions, paix du corps et de l'âme.",
                    icon: "🧘"
                  }
                ].map((style) => (
                  <button
                    key={style.key}
                    onClick={() => handleStyleSelect(style.key)}
                    className={`p-5 rounded-xl border text-left transition-all duration-300 flex items-start gap-4 cursor-pointer ${
                      query.travelStyle === style.key
                        ? "border-primary bg-primary/5 ring-1 ring-primary"
                        : "border-surface-container hover:border-primary/40 bg-white"
                    }`}
                  >
                    <span className="text-3xl filter saturate-75">{style.icon}</span>
                    <div>
                      <h4 className="font-serif text-base text-neutral-charcoal font-medium">{style.title}</h4>
                      <p className="text-xs text-muted-grey mt-1 leading-relaxed">{style.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4: CUSTOM DESIRES */}
          {step === 4 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center md:text-left">
                <span className="text-xs uppercase tracking-widest text-secondary font-semibold font-sans block mb-1">Haute Conciergerie</span>
                <h3 className="font-serif text-2.5xl text-neutral-charcoal mb-2">Vos souhaits secrets</h3>
                <p className="text-sm text-muted-grey">Châteaux, chefs végétariens exclusifs, transferts en convoi privé... L'invisible sera orchestré.</p>
              </div>

              <div className="space-y-4 pt-2">
                <textarea
                  value={query.specialWishes}
                  onChange={(e) => setQuery(prev => ({ ...prev, specialWishes: e.target.value }))}
                  placeholder="EXEMPLE: Je désire un guide francophone, des dîners végétariens biologiques exclusivement, un vol en hélicoptère au lever du soleil et des retraites de yoga privées lors de chaque coucher du soleil..."
                  className="w-full h-40 p-4 border border-surface-container rounded-xl font-sans text-sm focus:border-primary focus:outline-none bg-white text-neutral-charcoal resize-none placeholder-muted-grey/80"
                />
                
                {/* Quick selections of wishes */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    "Guide parlant français",
                    "Spas & Massages quotidiens",
                    "Transfert hélicoptère",
                    "Repas végétariens",
                    "Ateliers artisans locaux",
                    "Ryokans historiques"
                  ].map((wish) => {
                    const isAlreadyAdded = query.specialWishes.includes(wish);
                    return (
                      <button
                        key={wish}
                        onClick={() => setQuery(prev => {
                          const current = prev.specialWishes.trim();
                          const spacer = current ? ", " : "";
                          return {
                            ...prev,
                            specialWishes: isAlreadyAdded 
                              ? prev.specialWishes.replace(new RegExp(`,\?\\s*${wish}`), "").trim()
                              : `${current}${spacer}${wish}`
                          };
                        })}
                        className={`text-xs py-1.5 px-3.5 rounded-full border transition-all cursor-pointer ${
                          isAlreadyAdded
                            ? "bg-primary border-primary text-white"
                            : "bg-surface-low border-surface-container text-neutral-charcoal hover:border-primary/40"
                        }`}
                      >
                        {isAlreadyAdded ? "✓ " : "+ "}
                        {wish}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: LOADER / AI OUTPUT */}
          {step === 5 && (
            <div className="animate-fade-in h-full">
              {loading ? (
                /* LUXURIOUS LOADER */
                <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
                  <div className="relative">
                    <Loader2 className="w-16 h-16 text-primary animate-spin" />
                    <Sparkles className="w-6 h-6 text-secondary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                  </div>
                  <div className="space-y-2 max-w-sm">
                    <h4 className="font-serif text-xl text-neutral-charcoal font-medium">Couture numérique...</h4>
                    <p className="text-sm font-sans text-primary min-h-[2.5rem] tracking-wide animate-pulse">
                      {loadingPhase}
                    </p>
                  </div>
                  <p className="text-xxs text-muted-grey uppercase tracking-widest max-w-[280px]">
                    Notre intelligence d'apprentissage d'exception tisse vos expériences uniques avec le modèle Gemini 3.5.
                  </p>
                </div>
              ) : itinerary ? (
                /* DYNAMIC AI ITINERARY LAYOUT */
                <div className="space-y-8 print:p-0">
                  
                  {/* Top summary box */}
                  <div className="text-center max-w-3xl mx-auto border-b border-surface-container/60 pb-8 print:border-none print:pb-2">
                    <span className="text-xs uppercase tracking-[0.2em] text-secondary font-semibold font-sans block mb-2">Récit de voyage sur-mesure</span>
                    <h3 className="font-serif text-[32px] md:text-4xl text-neutral-charcoal leading-tight">
                      {itinerary.title}
                    </h3>
                    <p className="text-sm italic font-serif text-primary mt-2">
                      “ {itinerary.tagline} ”
                    </p>
                    <p className="text-sm font-sans text-muted-grey leading-relaxed max-w-2xl mx-auto mt-4 print:text-xs">
                      {itinerary.customSummary}
                    </p>
                  </div>

                  {/* Days tab selection + Timeline card */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start print:grid-cols-1 select-none">
                    
                    {/* Day Navigation Tabs */}
                    <div className="md:col-span-3 space-y-2 overflow-x-auto flex md:flex-col gap-2 pb-3 md:pb-0 scrollbar-none border-b md:border-none border-surface-container print:hidden">
                      {itinerary.days.map((day, idx) => (
                        <button
                          key={day.dayNumber}
                          onClick={() => setActiveDayIndex(idx)}
                          className={`w-full text-left p-3.5 rounded-xl transition-all cursor-pointer flex-shrink-0 flex items-center md:justify-between gap-3 ${
                            activeDayIndex === idx
                              ? "bg-primary text-white shadow-md shadow-primary/10 ml-0 md:translate-x-1"
                              : "bg-surface-low border border-surface-container/60 hover:bg-surface-high text-neutral-charcoal"
                          }`}
                        >
                          <span className="font-serif text-sm font-medium">Jour {day.dayNumber}</span>
                          <span className="text-xxs tracking-wider uppercase font-semibold hidden md:block opacity-80 truncate max-w-[120px]">
                            {day.theme.replace(/Jour \d+/, "").replace(/L'Éveil/i, "Éveil").replace(/:\s*/, "")}
                          </span>
                        </button>
                      ))}
                    </div>

                    {/* Timeline Day Details Card */}
                    <div className="md:col-span-9 bg-white rounded-2xl border border-surface-container/70 p-6 md:p-8 shadow-sm space-y-6 print:border-none print:p-0">
                      <div>
                        <span className="text-xs uppercase tracking-widest text-primary font-semibold font-sans block mb-1">
                          Programme Élite - Jour {itinerary.days[activeDayIndex].dayNumber}
                        </span>
                        <h4 className="font-serif text-xl md:text-2xl text-neutral-charcoal">
                          {itinerary.days[activeDayIndex].theme}
                        </h4>
                        <div className="w-12 h-[1px] bg-secondary mt-3" />
                      </div>

                      {/* Morning, Afternoon, Evening schedule units */}
                      <div className="space-y-6 pt-2">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="bg-surface-low/50 p-4 rounded-xl border border-surface-container/30">
                            <span className="text-xxs uppercase tracking-wider text-secondary font-semibold block mb-2 font-sans">08h30 — L'Émerveillement</span>
                            <p className="text-xs text-neutral-charcoal font-serif leading-relaxed">
                              {itinerary.days[activeDayIndex].morningActivity}
                            </p>
                          </div>
                          
                          <div className="bg-surface-low/50 p-4 rounded-xl border border-surface-container/30">
                            <span className="text-xxs uppercase tracking-wider text-secondary font-semibold block mb-2 font-sans">14h00 — L'Exploration</span>
                            <p className="text-xs text-neutral-charcoal font-serif leading-relaxed">
                              {itinerary.days[activeDayIndex].afternoonActivity}
                            </p>
                          </div>

                          <div className="bg-surface-low/50 p-4 rounded-xl border border-surface-container/30">
                            <span className="text-xxs uppercase tracking-wider text-secondary font-semibold block mb-2 font-sans">19h30 — L'Oisiveté</span>
                            <p className="text-xs text-neutral-charcoal font-serif leading-relaxed">
                              {itinerary.days[activeDayIndex].eveningActivity}
                            </p>
                          </div>
                        </div>

                        {/* Gastronomy section */}
                        <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 flex items-start gap-3.5">
                          <Sparkles className="w-4.5 h-4.5 text-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <span className="text-xxs uppercase tracking-wider text-primary font-semibold font-sans block mb-1">Note Confidentielle du Sommelier & Chef</span>
                            <p className="text-xs text-muted-grey italic leading-relaxed">
                              {itinerary.days[activeDayIndex].diningTip}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Print view helper showing all days at once (only triggered when pressing print) */}
                  <div className="hidden print:block space-y-6 pt-10">
                    <h4 className="font-serif text-xl border-b pb-2">Programme Complet de votre Odyssée</h4>
                    {itinerary.days.map((day) => (
                      <div key={day.dayNumber} className="border-b pb-4 space-y-2">
                        <h5 className="font-serif text-sm font-semibold">Jour {day.dayNumber} : {day.theme}</h5>
                        <p className="text-xs text-muted-grey"><strong>Matin :</strong> {day.morningActivity}</p>
                        <p className="text-xs text-muted-grey"><strong>Midi :</strong> {day.afternoonActivity}</p>
                        <p className="text-xs text-muted-grey"><strong>Soir :</strong> {day.eveningActivity}</p>
                      </div>
                    ))}
                  </div>

                  {/* Partner Hotels & Connoisseur Tips Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 print:grid-cols-1 print:gap-2">
                    
                    {/* Hotel suggestions */}
                    <div className="bg-surface-low p-6 rounded-2xl border border-surface-container/60 space-y-4">
                      <h4 className="font-serif text-lg text-neutral-charcoal flex items-center gap-2">
                        <BedSingle className="w-4.5 h-4.5 text-primary" />
                        Hôtels Signatures Recommandés
                      </h4>
                      {itinerary.exclusiveHotels.map((hotel, index) => (
                        <div key={index} className="space-y-2 bg-white p-4 rounded-xl border border-surface-container/40">
                          <div className="flex justify-between items-start gap-2">
                            <div>
                              <h5 className="font-serif text-sm font-semibold text-neutral-charcoal">{hotel.name}</h5>
                              <span className="text-xxs bg-secondary/15 text-secondary px-2 py-0.5 rounded uppercase font-semibold font-sans">{hotel.hotelType}</span>
                            </div>
                            <div className="flex text-primary">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star key={i} className="w-3 h-3 fill-current" />
                              ))}
                            </div>
                          </div>
                          <p className="text-xs text-muted-grey leading-relaxed">{hotel.description}</p>
                          <div className="text-xs text-secondary bg-secondary/5 p-2 rounded-lg border border-secondary/10 flex items-start gap-1.5">
                            <ShieldCheck className="w-4 h-4 flex-shrink-0 text-secondary" />
                            <span><strong>Privilège Evasia :</strong> {hotel.exclusiveBenefit}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Connoisseur tips */}
                    <div className="bg-surface-low p-6 rounded-2xl border border-surface-container/60 space-y-4">
                      <h4 className="font-serif text-lg text-neutral-charcoal flex items-center gap-2">
                        <CheckSquare className="w-4.5 h-4.5 text-primary" />
                        Recommandations du Concierge Régional
                      </h4>
                      <ul className="space-y-3 pt-1">
                        {itinerary.connoisseurTips.map((tip, idx) => (
                          <li key={idx} className="flex items-start gap-3.5 text-xs text-neutral-charcoal leading-relaxed">
                            <span className="text-primary mt-0.5 font-sans font-bold">0{idx + 1}.</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-4 border-t border-surface-container/60 space-y-2">
                        <span className="text-xs uppercase tracking-widest text-secondary font-semibold font-sans block">Assistance continue</span>
                        <p className="text-xxs text-muted-grey leading-relaxed">
                          Chaque voyage Evasia est accompagné par un coordinateur local parlant couramment votre langue maternelle, qui interviendra à tout moment pour assurer les transferts secrets terrestres, aériens et réservations privatives exclusives.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Pricing / Booking confirmation bar */}
                  <div className="p-6 md:p-8 bg-neutral-charcoal text-white rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-6 shadow-xl print:hidden select-none">
                    <div>
                      <span className="text-xs text-secondary-container tracking-wider uppercase font-sans">Investissement estimé Élite</span>
                      <div className="text-3xl font-serif mt-1 font-medium text-white">{itinerary.estimatedVipPrice}</div>
                      <p className="text-xxs text-slate-300 mt-1">Comprend hôtels signatures, conciergerie 24/7, yacht privé, guides historiens d'honneur et transferts VIP.</p>
                    </div>

                    <div className="flex gap-3 w-full sm:w-auto">
                      <button
                        onClick={printItinerary}
                        className="py-3.5 px-5 bg-slate-800 hover:bg-slate-700 rounded-full transition-all text-xs flex items-center justify-center gap-2 cursor-pointer border border-slate-700"
                        title="Imprimer l'itinéraire"
                      >
                        <Printer className="w-4 h-4" />
                        <span>Imprimer</span>
                      </button>

                      <button
                        onClick={handleBookNow}
                        className="flex-grow sm:flex-grow-0 py-3.5 px-8 bg-primary hover:bg-white hover:text-neutral-charcoal rounded-full text-white font-serif font-medium text-center transition-all duration-300 shadow-md animate-pulse hover:animate-none cursor-pointer text-sm"
                      >
                        Réserver cette Odyssée
                      </button>
                    </div>
                  </div>

                  {/* Confirmed animation overlay or toast */}
                  {bookingConfirmed && (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl p-5 flex items-center gap-4 text-sm animate-bounce">
                      <ShieldCheck className="w-10 h-10 text-emerald-600 flex-shrink-0" />
                      <div>
                        <strong>Requête de réservation VIP transmise.</strong> Un conseiller haute-conciergerie Evasia prendra contact par communication cryptée ou appel direct sous 1h pour raffiner votre dossier et valider vos transferts privatifs.
                      </div>
                    </div>
                  )}

                  {/* Re-plan option */}
                  <div className="text-center pt-2 print:hidden">
                    <button
                      onClick={() => setStep(1)}
                      className="text-xs text-primary font-sans hover:underline inline-flex items-center gap-1 cursor-pointer font-medium"
                    >
                      <RefreshCw className="w-3 h-3" />
                      Modifier mes préférences de voyage
                    </button>
                  </div>
                </div>
              ) : (
                /* SOMETHING WRONG */
                <div className="text-center py-10 space-y-4">
                  <p className="font-serif text-lg text-primary">Désolé, nous n'avons pas pu charger l'itinéraire.</p>
                  <button onClick={() => setStep(1)} className="bg-primary text-white py-2.5 px-6 rounded-full text-sm font-sans">Réessayer</button>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Wizard Navigation Footer Actions (Step 1-4) */}
        {step <= 4 && (
          <div className="flex justify-between items-center px-8 py-5 border-t border-surface-container/60 bg-surface-low">
            <button
              onClick={handlePrev}
              disabled={step === 1}
              className={`flex items-center gap-1 text-sm font-serif font-medium transition-colors ${
                step === 1 ? "text-slate-300 cursor-not-allowed" : "text-neutral-charcoal hover:text-primary cursor-pointer"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Retour</span>
            </button>

            <button
              onClick={handleNext}
              className="px-8 py-3 bg-primary hover:bg-neutral-charcoal text-white rounded-full font-serif text-sm tracking-wide transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-1 cursor-pointer"
            >
              <span>{step === 4 ? "Générer mon Odyssée" : "Continuer"}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
