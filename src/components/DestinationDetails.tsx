/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Destination } from "../types";
import { X, Calendar, MapPin, Landmark, Clock, Coins, Compass, CheckCircle } from "lucide-react";

interface DestinationDetailsProps {
  destination: Destination | null;
  onClose: () => void;
  onConceiveTrip: (destinationId: string) => void;
}

export default function DestinationDetails({
  destination,
  onClose,
  onConceiveTrip
}: DestinationDetailsProps) {
  if (!destination) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-neutral-charcoal/40 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Main Panel */}
      <div className="relative w-full max-w-2xl bg-background-warm shadow-2xl h-full flex flex-col z-10 animate-slide-left overflow-y-auto">
        
        {/* Header Visual */}
        <div className="relative h-72 md:h-96 w-full flex-shrink-0">
          <img
            src={destination.image}
            alt={destination.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background-warm via-neutral-charcoal/10 to-transparent" />
          
          {/* Close button inside image */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 bg-background-warm/80 hover:bg-background-warm p-2.5 rounded-full shadow-md text-neutral-charcoal hover:text-primary transition-all duration-200 active:scale-90 focus:outline-none"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Floating Category Tag */}
          <div className="absolute bottom-6 left-6 md:left-10 bg-primary/95 text-white backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-serif tracking-wider shadow-sm">
            {destination.categoryLabel}
          </div>
        </div>

        {/* Content Body */}
        <div className="px-6 md:px-10 py-8 flex-grow">
          {/* Title block */}
          <div className="mb-8">
            <span className="flex items-center gap-1.5 text-xs font-sans tracking-widest text-secondary font-semibold uppercase mb-2">
              <MapPin className="w-3.5 h-3.5" />
              {destination.coordinates}
            </span>
            <h2 className="font-serif text-3.5xl md:text-4xl text-neutral-charcoal tracking-tight leading-tight">
              {destination.title}
            </h2>
            <div className="w-12 h-0.5 bg-primary mt-4" />
          </div>

          {/* Description */}
          <p className="font-sans text-muted-grey text-base leading-relaxed mb-8">
            {destination.description}
          </p>

          {/* Key Quick Metadata Grid */}
          <div className="grid grid-cols-2 gap-4 mb-8 bg-surface-low p-6 rounded-xl border border-surface-container/60">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <p className="text-xs text-muted-grey uppercase tracking-wider font-semibold">Durée d'exception</p>
                <p className="font-serif text-base text-neutral-charcoal mt-0.5">{destination.duration}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <p className="text-xs text-muted-grey uppercase tracking-wider font-semibold">Saison Idéale</p>
                <p className="font-serif text-base text-neutral-charcoal mt-0.5">{destination.bestSeason}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 col-span-2 pt-3 border-t border-surface-container/30">
              <Coins className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <p className="text-xs text-muted-grey uppercase tracking-wider font-semibold">Estimation de l'Odyssée</p>
                <p className="font-serif text-lg text-neutral-charcoal font-medium mt-0.5">{destination.priceEstimate}</p>
                <p className="text-xxs text-muted-grey mt-0.5">Comprend l'ensemble des transferts privatifs et expériences de haute conciergerie.</p>
              </div>
            </div>
          </div>

          {/* Experience Highlights */}
          <div className="mb-10">
            <h3 className="font-serif text-xl text-neutral-charcoal mb-4 flex items-center gap-2">
              <Compass className="w-5 h-5 text-secondary" />
              Moments d'exception inclus
            </h3>
            <ul className="space-y-4">
              {destination.highlights.map((highlight, index) => (
                <li key={index} className="flex items-start gap-3.5 group">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <span className="font-sans text-sm text-neutral-charcoal leading-relaxed">
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer actions sticky */}
        <div className="sticky bottom-0 left-0 w-full p-6 bg-background-warm border-t border-surface-container/60 flex items-center gap-4">
          <button
            onClick={() => onConceiveTrip(destination.id)}
            className="w-full bg-primary hover:bg-neutral-charcoal text-white py-4 px-6 rounded-full font-serif text-center transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer"
          >
            Concevoir mon voyage sur mesure – {destination.title.split(",")[0]}
          </button>
        </div>
      </div>
    </div>
  );
}
