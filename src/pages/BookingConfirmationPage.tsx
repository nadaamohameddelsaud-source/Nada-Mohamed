import React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { DESTINATIONS, TRIPS } from "../data/kemetData";
import { AppRoute, BookingRecord } from "../types";
import { DestinationVisual, TripVisual } from "../components/DestinationVisual";

interface BookingConfirmationPageProps {
  booking: BookingRecord | undefined;
  onNavigate: (route: AppRoute) => void;
}

export const BookingConfirmationPage: React.FC<BookingConfirmationPageProps> = ({
  booking,
  onNavigate,
}) => {
  if (!booking) {
    return (
      <section className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-4xl font-semibold text-[#241A12]">
          No Booking Submitted Yet
        </h1>
        <p className="text-sm text-[#5C4938]">
          Select a destination and complete a trip booking form to generate a reservation
          confirmation.
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ view: "trips" })}
          className="px-6 py-3 bg-[#9A6D1B] text-[#FBF8F1] text-sm font-semibold rounded-md cursor-pointer"
        >
          Explore Trip Packages
        </button>
      </section>
    );
  }

  const destination = DESTINATIONS.find((d) => d.id === booking.destinationId);
  const bookedTrip = TRIPS.find((t) => t.id === booking.tripId);

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      {/* Confirmation Header */}
      <div className="bg-[#F3ECE0] border border-[#9A6D1B]/60 p-7 sm:p-10 space-y-4">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#2B633B] font-semibold">
          <CheckCircle2 className="w-4 h-4" /> Reservation Confirmed
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#241A12]">
          Thank you, {booking.fullName}. Your Egyptian journey is reserved.
        </h1>

        <p className="text-sm sm:text-base text-[#5C4938] leading-relaxed">
          A reservation record has been created under reference{" "}
          <span className="font-semibold text-[#241A12] tabular-nums">
            {booking.bookingRef}
          </span>
          . Your licensed guide and private vehicle coordination details have been assigned
          for {booking.destinationName}.
        </p>
      </div>

      {/* Itemized Confirmation Summary */}
      <div className="border border-[#DDD0B8] bg-[#FBF8F1] overflow-hidden">
        {(bookedTrip || destination) && (
          <div className="aspect-[16/7] w-full overflow-hidden border-b border-[#DDD0B8]">
            {bookedTrip ? (
              <TripVisual trip={bookedTrip} className="w-full h-full" />
            ) : (
              destination && (
                <DestinationVisual destination={destination} className="w-full h-full" />
              )
            )}
          </div>
        )}

        <div className="p-7 sm:p-9 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#DDD0B8]">
            <div>
              <div className="text-xs uppercase tracking-wider text-[#9A6D1B] font-semibold">
                {booking.destinationName} · {booking.duration}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#241A12]">
                {booking.tripTitle}
              </h2>
            </div>
            <div className="text-left sm:text-right tabular-nums">
              <div className="text-xs text-[#705A45]">Total Confirmed</div>
              <div className="font-display text-3xl font-semibold text-[#241A12]">
                ${booking.totalUsd} USD
              </div>
            </div>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#705A45]">
                Booking Reference
              </dt>
              <dd className="font-semibold text-[#241A12] tabular-nums mt-0.5">
                {booking.bookingRef}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#705A45]">
                Start Date
              </dt>
              <dd className="font-medium text-[#241A12] tabular-nums mt-0.5">
                {booking.travelDate}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#705A45]">
                Lead Traveler
              </dt>
              <dd className="font-medium text-[#241A12] mt-0.5">
                {booking.fullName} ({booking.email})
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#705A45]">
                Contact Phone
              </dt>
              <dd className="font-medium text-[#241A12] tabular-nums mt-0.5">
                {booking.phone}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#705A45]">
                Travelers
              </dt>
              <dd className="font-medium text-[#241A12] tabular-nums mt-0.5">
                {booking.adults} {booking.adults === 1 ? "Adult" : "Adults"}
                {booking.children > 0
                  ? `, ${booking.children} ${booking.children === 1 ? "Child" : "Children"}`
                  : ""}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#705A45]">
                Accommodation & Guide
              </dt>
              <dd className="font-medium text-[#241A12] mt-0.5">
                {booking.hotelTier} · {booking.guideLanguage} Guide
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#705A45]">
                Airport / Station Transfer
              </dt>
              <dd className="font-medium text-[#241A12] mt-0.5">
                {booking.airportTransfer ? "Included" : "Not requested"}
              </dd>
            </div>
            {booking.specialRequests && (
              <div>
                <dt className="text-xs uppercase tracking-wider text-[#705A45]">
                  Special Requests
                </dt>
                <dd className="font-medium text-[#241A12] mt-0.5">
                  {booking.specialRequests}
                </dd>
              </div>
            )}
          </dl>

          <div className="pt-6 border-t border-[#DDD0B8] flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate({ view: "my-bookings" })}
              className="px-6 py-3 bg-[#241A12] hover:bg-[#9A6D1B] text-[#FBF8F1] text-sm font-semibold rounded-md transition-colors cursor-pointer"
            >
              View All My Bookings
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ view: "home" })}
              className="px-6 py-3 border border-[#CBBBA0] hover:border-[#241A12] text-[#241A12] text-sm font-medium rounded-md transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              Return Home <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
