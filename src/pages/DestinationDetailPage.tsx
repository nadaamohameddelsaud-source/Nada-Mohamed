import React from "react";
import { ArrowLeft, Calendar, Car, Clock, Compass, MapPin } from "lucide-react";
import { DESTINATIONS, TRIPS } from "../data/kemetData";
import { AppRoute } from "../types";
import { DestinationVisual, GalleryPlateVisual } from "../components/DestinationVisual";
import { TripCard } from "../components/TripCard";

interface DestinationDetailPageProps {
  destinationId: string;
  onNavigate: (route: AppRoute) => void;
}

export const DestinationDetailPage: React.FC<DestinationDetailPageProps> = ({
  destinationId,
  onNavigate,
}) => {
  const destination = DESTINATIONS.find((d) => d.id === destinationId);

  if (!destination) {
    return (
      <section className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-4xl font-semibold text-[#241A12]">
          Destination Not Found
        </h1>
        <p className="text-sm text-[#5C4938]">
          The requested Egyptian destination could not be located.
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ view: "destinations", initialFilter: "All" })}
          className="px-6 py-3 bg-[#9A6D1B] text-[#FBF8F1] text-sm font-semibold rounded-md cursor-pointer"
        >
          Back to Destinations
        </button>
      </section>
    );
  }

  const relatedTrips = TRIPS.filter((t) => t.destinationId === destination.id);

  return (
    <article className="pb-20">
      {/* Breadcrumb Bar */}
      <div className="bg-[#F3ECE0] border-b border-[#DDD0B8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate({ view: "destinations", initialFilter: "All" })}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#5C4938] hover:text-[#241A12] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> All Destinations
          </button>
          <span className="text-xs text-[#705A45]">
            {destination.region} · {destination.tourismTypes.join(" / ")}
          </span>
        </div>
      </div>

      {/* Hero Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 overflow-hidden border border-[#DDD0B8] bg-[#EAE0CE] aspect-[4/3] lg:aspect-auto lg:min-h-[440px]">
            <DestinationVisual destination={destination} className="w-full h-full" />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between bg-[#F3ECE0] border border-[#DDD0B8] p-7 sm:p-9 space-y-6">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[#9A6D1B] font-semibold">
                {destination.arabicSubtitle}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#241A12] leading-tight">
                {destination.name}
              </h1>
              <p className="text-base text-[#241A12] font-medium leading-relaxed">
                {destination.tagline}
              </p>
              <p className="text-sm text-[#5C4938] leading-relaxed">
                {destination.description}
              </p>
            </div>

            <div className="pt-5 border-t border-[#DDD0B8] space-y-3">
              <div className="text-xs text-[#5C4938]">
                <span className="font-semibold text-[#241A12]">Tourism Focus: </span>
                {destination.tourismTypes.join(" · ")}
              </div>
              {relatedTrips.length > 0 && (
                <a
                  href="#destination-trips"
                  className="w-full py-3 px-5 bg-[#9A6D1B] hover:bg-[#7D5714] text-[#FBF8F1] text-sm font-semibold rounded-md transition-colors inline-flex items-center justify-center"
                >
                  View Available {destination.name} Trips ({relatedTrips.length})
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Plates Specific to this Destination */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#241A12] mb-6">
          Visual & Architectural Gallery — {destination.name}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {destination.gallery.map((plate) => (
            <figure key={plate.id} className="space-y-2.5">
              <GalleryPlateVisual plate={plate} destinationName={destination.name} />
              <figcaption className="space-y-0.5">
                <div className="text-sm font-semibold text-[#241A12]">{plate.title}</div>
                <div className="text-xs text-[#5C4938] leading-relaxed">{plate.caption}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Famous Tourist Attractions & Cultural History */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-[#9A6D1B] font-semibold">
              Landmarks & Sites
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#241A12]">
              Famous Attractions in {destination.name}
            </h2>
          </div>

          <div className="divide-y divide-[#DDD0B8] border-y border-[#DDD0B8]">
            {destination.attractions.map((attr) => (
              <div key={attr.name} className="py-5 space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-semibold text-[#241A12]">
                    {attr.name}
                  </h3>
                  <span className="text-xs text-[#9A6D1B] font-medium">
                    {attr.eraOrType}
                  </span>
                </div>
                <p className="text-sm text-[#5C4938] leading-relaxed">{attr.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Cultural & Historical Information + Activities */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-[#F3ECE0] border border-[#DDD0B8] p-7 space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-[#9A6D1B] font-semibold">
              Cultural & Historical Context
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#241A12]">
              Heritage of {destination.name}
            </h2>
            <p className="text-sm text-[#5C4938] leading-relaxed">
              {destination.culturalHistory}
            </p>
          </div>

          <div className="border border-[#DDD0B8] p-7 space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#9A6D1B] font-semibold">
              Curated Experiences
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#241A12]">
              Activities & Experiences
            </h2>
            <ul className="space-y-3 text-sm text-[#5C4938]">
              {destination.activities.map((act) => (
                <li key={act} className="pb-2.5 border-b border-[#DDD0B8]/60 last:border-b-0 last:pb-0">
                  {act}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Recommended Visiting Information */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="bg-[#F3ECE0] border border-[#DDD0B8] p-7 sm:p-9">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#241A12] mb-6">
            Recommended Visiting Information
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9A6D1B]">
                <Calendar className="w-3.5 h-3.5" /> Best Season
              </div>
              <p className="text-sm text-[#241A12] leading-relaxed">
                {destination.visitingInfo.bestSeason}
              </p>
            </div>
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9A6D1B]">
                <Clock className="w-3.5 h-3.5" /> Recommended Stay
              </div>
              <p className="text-sm text-[#241A12] leading-relaxed">
                {destination.visitingInfo.recommendedStay}
              </p>
            </div>
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9A6D1B]">
                <Car className="w-3.5 h-3.5" /> Getting Around
              </div>
              <p className="text-sm text-[#241A12] leading-relaxed">
                {destination.visitingInfo.gettingAround}
              </p>
            </div>
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9A6D1B]">
                <Compass className="w-3.5 h-3.5" /> Traveler Tip
              </div>
              <p className="text-sm text-[#241A12] leading-relaxed">
                {destination.visitingInfo.etiquetteTip}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Available Trips & Packages Related to This Destination */}
      <section
        id="destination-trips"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-1.5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#9A6D1B] font-semibold">
              Curated Departures
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#241A12]">
              Trips & Packages in {destination.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ view: "customize" })}
            className="text-sm font-semibold text-[#9A6D1B] hover:text-[#241A12] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <MapPin className="w-4 h-4" /> Customize a {destination.name} Trip
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {relatedTrips.map((trip) => (
            <TripCard
              key={trip.id}
              trip={trip}
              onSelect={(id) => onNavigate({ view: "trip-detail", tripId: id })}
            />
          ))}
        </div>
      </section>
    </article>
  );
};
