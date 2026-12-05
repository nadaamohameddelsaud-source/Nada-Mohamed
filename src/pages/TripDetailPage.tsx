import React from "react";
import { ArrowLeft, ArrowRight, Calendar, Clock, MapPin, Users } from "lucide-react";
import { DESTINATIONS, TRIPS } from "../data/kemetData";
import { AppRoute } from "../types";
import { TripVisual } from "../components/DestinationVisual";

interface TripDetailPageProps {
  tripId: string;
  onNavigate: (route: AppRoute) => void;
}

export const TripDetailPage: React.FC<TripDetailPageProps> = ({
  tripId,
  onNavigate,
}) => {
  const trip = TRIPS.find((t) => t.id === tripId);
  const destination = trip
    ? DESTINATIONS.find((d) => d.id === trip.destinationId)
    : undefined;

  if (!trip || !destination) {
    return (
      <section className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-4xl font-semibold text-[#241A12]">
          Trip Package Not Found
        </h1>
        <p className="text-sm text-[#5C4938]">
          The requested itinerary could not be located.
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ view: "trips" })}
          className="px-6 py-3 bg-[#9A6D1B] text-[#FBF8F1] text-sm font-semibold rounded-md cursor-pointer"
        >
          Browse All Trips
        </button>
      </section>
    );
  }

  return (
    <article className="pb-20">
      {/* Breadcrumb Bar */}
      <div className="bg-[#F3ECE0] border-b border-[#DDD0B8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() =>
                onNavigate({ view: "destination-detail", destinationId: destination.id })
              }
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#5C4938] hover:text-[#241A12] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Back to {destination.name}
            </button>
            <span className="text-[#B8A88E]" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              onClick={() => onNavigate({ view: "trips" })}
              className="text-xs sm:text-sm text-[#705A45] hover:text-[#241A12] cursor-pointer"
            >
              All Trips
            </button>
          </div>
          <span className="text-xs text-[#705A45]">
            {trip.destinationName} · {trip.tourismTypes.join(" · ")}
          </span>
        </div>
      </div>

      {/* Main Layout: Left Details + Right Sticky Booking Module */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Content Column */}
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#9A6D1B] font-semibold uppercase tracking-[0.18em]">
                <span>{trip.destinationName}</span>
                <span aria-hidden="true">·</span>
                <span>{trip.groupType}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{trip.duration}</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#241A12] leading-tight text-balance">
                {trip.title}
              </h1>
              <p className="text-base text-[#5C4938] leading-relaxed">
                {trip.description}
              </p>
            </div>

            {/* Trip-specific destination & activity photography */}
            <div className="aspect-[16/10] w-full overflow-hidden border border-[#DDD0B8] bg-[#EAE0CE]">
              <TripVisual trip={trip} className="w-full h-full" />
            </div>

            {/* Places Included */}
            <section className="space-y-4 pt-2">
              <h2 className="font-display text-3xl font-semibold text-[#241A12]">
                Places Included in This Journey
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {trip.placesIncluded.map((place, index) => (
                  <div
                    key={place}
                    className="p-4 bg-[#F3ECE0] border border-[#DDD0B8] flex items-start gap-3"
                  >
                    <span className="text-xs font-semibold text-[#9A6D1B] tabular-nums pt-0.5">
                      0{index + 1}
                    </span>
                    <span className="text-sm font-medium text-[#241A12]">{place}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Daily Itinerary */}
            <section className="space-y-5">
              <h2 className="font-display text-3xl font-semibold text-[#241A12]">
                Daily Itinerary
              </h2>
              <div className="divide-y divide-[#DDD0B8] border-y border-[#DDD0B8]">
                {trip.itinerary.map((item) => (
                  <div
                    key={item.day}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6"
                  >
                    <div className="sm:col-span-3 text-xs font-semibold uppercase tracking-wider text-[#9A6D1B] tabular-nums pt-1">
                      {item.day}
                    </div>
                    <div className="sm:col-span-9 space-y-1.5">
                      <h3 className="font-display text-2xl font-semibold text-[#241A12]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#5C4938] leading-relaxed">
                        {item.schedule}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Activities & Experiences */}
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-semibold text-[#241A12]">
                Activities & Experiences
              </h2>
              <ul className="space-y-3 text-sm text-[#5C4938]">
                {trip.activities.map((activity) => (
                  <li
                    key={activity}
                    className="pb-3 border-b border-[#DDD0B8] last:border-b-0"
                  >
                    {activity}
                  </li>
                ))}
              </ul>
            </section>

            {/* Available Services */}
            <section className="bg-[#F3ECE0] border border-[#DDD0B8] p-7 space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#241A12]">
                Included Platform Services
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div className="space-y-1">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#9A6D1B]">
                    Tour Guide
                  </div>
                  <p className="text-[#241A12] leading-relaxed">
                    {trip.includedServices.guide}
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#9A6D1B]">
                    Accommodation
                  </div>
                  <p className="text-[#241A12] leading-relaxed">
                    {trip.includedServices.accommodation}
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#9A6D1B]">
                    Transportation
                  </div>
                  <p className="text-[#241A12] leading-relaxed">
                    {trip.includedServices.transportation}
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#9A6D1B]">
                    Meals & Monument Passes
                  </div>
                  <p className="text-[#241A12] leading-relaxed">
                    {trip.includedServices.mealsAndPasses}
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Right Sticky Booking Summary Module */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-[#F3ECE0] border border-[#DDD0B8] p-7 space-y-6">
            <div className="space-y-1 pb-5 border-b border-[#DDD0B8]">
              <p className="text-xs uppercase tracking-wider text-[#705A45]">
                Package Rate
              </p>
              <div className="flex items-baseline gap-2 tabular-nums">
                <span className="font-display text-4xl font-semibold text-[#241A12]">
                  ${trip.priceUsd}
                </span>
                <span className="text-xs text-[#5C4938]">USD per adult traveler</span>
              </div>
            </div>

            <dl className="space-y-3.5 text-sm">
              <div className="flex items-start justify-between gap-3">
                <dt className="inline-flex items-center gap-2 text-[#5C4938]">
                  <Clock className="w-4 h-4 text-[#9A6D1B]" /> Duration
                </dt>
                <dd className="font-medium text-[#241A12] tabular-nums">
                  {trip.duration}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="inline-flex items-center gap-2 text-[#5C4938]">
                  <Users className="w-4 h-4 text-[#9A6D1B]" /> Format
                </dt>
                <dd className="font-medium text-[#241A12]">{trip.groupType}</dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="inline-flex items-center gap-2 text-[#5C4938]">
                  <Calendar className="w-4 h-4 text-[#9A6D1B]" /> Best Months
                </dt>
                <dd className="font-medium text-[#241A12] text-right">
                  {trip.bestMonths}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="inline-flex items-center gap-2 text-[#5C4938]">
                  <MapPin className="w-4 h-4 text-[#9A6D1B]" /> Pickup
                </dt>
                <dd className="font-medium text-[#241A12] text-right max-w-[190px]">
                  {trip.meetingPoint}
                </dd>
              </div>
            </dl>

            <div className="pt-2 space-y-3">
              <button
                type="button"
                onClick={() => onNavigate({ view: "booking-form", tripId: trip.id })}
                className="w-full py-3.5 px-6 bg-[#9A6D1B] hover:bg-[#7D5714] text-[#FBF8F1] font-semibold text-sm rounded-md transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                Book Now <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onNavigate({ view: "destination-detail", destinationId: destination.id })
                }
                className="w-full py-2.5 px-4 border border-[#CBBBA0] hover:border-[#241A12] text-[#241A12] text-xs font-semibold rounded-md transition-colors cursor-pointer"
              >
                Explore {destination.name} Guide
              </button>
            </div>
          </aside>
        </div>
      </section>
    </article>
  );
};
