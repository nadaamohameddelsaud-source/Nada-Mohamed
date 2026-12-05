import React from "react";
import { ArrowRight } from "lucide-react";
import { AppRoute, BookingRecord, UserAccount } from "../types";

interface MyBookingsPageProps {
  bookings: BookingRecord[];
  currentUser: UserAccount | null;
  onNavigate: (route: AppRoute) => void;
}

export const MyBookingsPage: React.FC<MyBookingsPageProps> = ({
  bookings,
  currentUser,
  onNavigate,
}) => {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DDD0B8] pb-8">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.2em] text-[#9A6D1B] font-semibold">
            Traveler Reservations
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#241A12]">
            {currentUser ? `${currentUser.fullName}'s Bookings` : "Your Trip Bookings"}
          </h1>
          <p className="text-sm text-[#5C4938]">
            Review your confirmed Egyptian itineraries and custom travel reservations.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate({ view: "trips" })}
          className="px-5 py-2.5 bg-[#9A6D1B] hover:bg-[#7D5714] text-[#FBF8F1] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Browse More Trips
        </button>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-[#F3ECE0] border border-[#DDD0B8] p-12 text-center space-y-4">
          <h2 className="font-display text-3xl font-semibold text-[#241A12]">
            No confirmed reservations yet
          </h2>
          <p className="text-sm text-[#5C4938] max-w-md mx-auto leading-relaxed">
            Explore our Egyptian destinations, select a curated package or customize your
            own itinerary, and submit the booking form to see your reservation here.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate({ view: "destinations", initialFilter: "All" })}
              className="px-6 py-3 bg-[#9A6D1B] text-[#FBF8F1] text-sm font-semibold rounded-md cursor-pointer"
            >
              Explore Destinations
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ view: "customize" })}
              className="px-6 py-3 border border-[#241A12] text-[#241A12] text-sm font-semibold rounded-md cursor-pointer"
            >
              Customize a Trip
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {bookings.map((bk) => (
            <div
              key={bk.bookingRef}
              className="bg-[#F3ECE0] border border-[#DDD0B8] p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9A6D1B] font-semibold uppercase tracking-wider tabular-nums">
                  <span>{bk.bookingRef}</span>
                  <span aria-hidden="true">·</span>
                  <span>{bk.destinationName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{bk.travelDate}</span>
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#241A12]">
                  {bk.tripTitle}
                </h2>
                <p className="text-xs text-[#5C4938]">
                  {bk.adults} {bk.adults === 1 ? "Adult" : "Adults"}
                  {bk.children > 0 ? `, ${bk.children} Children` : ""} · {bk.hotelTier} ·{" "}
                  {bk.guideLanguage} Guide
                </p>
              </div>

              <div className="flex items-center justify-between md:justify-end gap-6 pt-4 md:pt-0 border-t md:border-t-0 border-[#DDD0B8]">
                <div className="text-left md:text-right tabular-nums">
                  <div className="text-xs text-[#705A45]">Total</div>
                  <div className="font-display text-2xl font-semibold text-[#241A12]">
                    ${bk.totalUsd}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      view: "booking-confirmation",
                      bookingRef: bk.bookingRef,
                    })
                  }
                  className="px-4 py-2.5 bg-[#241A12] hover:bg-[#9A6D1B] text-[#FBF8F1] text-xs font-semibold rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  View Confirmation <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
