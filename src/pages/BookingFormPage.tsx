import React, { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DESTINATIONS, TRIPS } from "../data/kemetData";
import { AppRoute, BookingRecord, UserAccount } from "../types";
import { DestinationVisual, TripVisual } from "../components/DestinationVisual";

interface BookingFormPageProps {
  tripId: string;
  customDraft?: Partial<BookingRecord>;
  currentUser: UserAccount | null;
  onNavigate: (route: AppRoute) => void;
  onSubmitBooking: (booking: BookingRecord) => void;
}

export const BookingFormPage: React.FC<BookingFormPageProps> = ({
  tripId,
  customDraft,
  currentUser,
  onNavigate,
  onSubmitBooking,
}) => {
  const trip = TRIPS.find((t) => t.id === tripId);
  const destinationId = customDraft?.destinationId || trip?.destinationId || "giza";
  const destination =
    DESTINATIONS.find((d) => d.id === destinationId) || DESTINATIONS[0];

  const tripTitle = customDraft?.tripTitle || trip?.title || `${destination.name} Trip`;
  const duration = customDraft?.duration || trip?.duration || "2 Days";
  const basePricePerAdult = customDraft?.pricePerAdult || trip?.priceUsd || 250;

  const tomorrow = new Date(Date.now() + 86400000 * 7).toISOString().split("T")[0];

  const [fullName, setFullName] = useState(currentUser?.fullName || "");
  const [email, setEmail] = useState(currentUser?.email || "");
  const [phone, setPhone] = useState("");
  const [travelDate, setTravelDate] = useState(tomorrow);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [hotelTier, setHotelTier] = useState<BookingRecord["hotelTier"]>(
    customDraft?.hotelTier || "Heritage Boutique"
  );
  const [guideLanguage, setGuideLanguage] = useState<BookingRecord["guideLanguage"]>(
    customDraft?.guideLanguage || "English"
  );
  const [airportTransfer, setAirportTransfer] = useState<boolean>(
    customDraft?.airportTransfer ?? true
  );
  const [specialRequests, setSpecialRequests] = useState("");
  const [error, setError] = useState("");

  const hotelUpgradePerAdult =
    hotelTier === "5-Star Nile Luxury" && !customDraft?.isCustomTrip ? 110 : 0;
  const effectiveAdultRate = basePricePerAdult + hotelUpgradePerAdult;
  const childRate = Math.round(effectiveAdultRate * 0.55);
  const transferFee = airportTransfer && !customDraft?.isCustomTrip ? 35 : 0;
  const totalUsd = adults * effectiveAdultRate + children * childRate + transferFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (fullName.trim().length < 2) {
      setError("Please enter the lead traveler's full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address for your booking confirmation.");
      return;
    }
    if (phone.trim().length < 6) {
      setError("Please enter a contact phone number for tour coordination.");
      return;
    }
    if (!travelDate) {
      setError("Please select your preferred departure date.");
      return;
    }
    if (adults < 1) {
      setError("At least 1 adult traveler is required.");
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const booking: BookingRecord = {
      bookingRef: `KMT-${new Date().getFullYear()}-${randomCode}`,
      createdAt: new Date().toISOString(),
      tripId,
      tripTitle,
      destinationId: destination.id,
      destinationName: destination.name,
      duration,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      travelDate,
      adults,
      children,
      hotelTier,
      guideLanguage,
      airportTransfer,
      specialRequests: specialRequests.trim(),
      pricePerAdult: effectiveAdultRate,
      totalUsd,
      isCustomTrip: Boolean(customDraft?.isCustomTrip),
    };

    onSubmitBooking(booking);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="flex items-center justify-between gap-4 border-b border-[#DDD0B8] pb-5">
        <button
          type="button"
          onClick={() =>
            customDraft?.isCustomTrip
              ? onNavigate({ view: "customize" })
              : onNavigate({ view: "trip-detail", tripId })
          }
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#5C4938] hover:text-[#241A12] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to {customDraft?.isCustomTrip ? "Trip Builder" : "Trip Details"}
        </button>
        <span className="text-xs text-[#705A45]">
          Step 1 of 2 · Traveler & Reservation Details
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Booking Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 bg-[#F3ECE0] border border-[#DDD0B8] p-6 sm:p-8 space-y-6"
        >
          <div className="space-y-1.5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#9A6D1B] font-semibold">
              Confirm Reservation Details
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#241A12]">
              Complete Your Booking
            </h1>
          </div>

          {error && (
            <div
              role="alert"
              className="p-4 bg-[#F6E9E4] border border-[#C27D6A] text-sm text-[#6E2618] rounded-md"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="bk-name"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-1.5"
              >
                Lead Traveler Full Name *
              </label>
              <input
                id="bk-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full name as on passport"
                className="w-full px-4 py-2.5 bg-[#FBF8F1] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
                required
              />
            </div>

            <div>
              <label
                htmlFor="bk-email"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-1.5"
              >
                Email Address *
              </label>
              <input
                id="bk-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="traveler@example.com"
                className="w-full px-4 py-2.5 bg-[#FBF8F1] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="bk-phone"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-1.5"
              >
                Phone / WhatsApp Number *
              </label>
              <input
                id="bk-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+20 100 000 0000"
                className="w-full px-4 py-2.5 bg-[#FBF8F1] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
                required
              />
            </div>

            <div>
              <label
                htmlFor="bk-date"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-1.5"
              >
                Preferred Start Date *
              </label>
              <input
                id="bk-date"
                type="date"
                value={travelDate}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => setTravelDate(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#FBF8F1] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md tabular-nums"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label
                htmlFor="bk-adults"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-1.5"
              >
                Adults
              </label>
              <input
                id="bk-adults"
                type="number"
                min={1}
                max={16}
                value={adults}
                onChange={(e) => setAdults(Math.max(1, Number(e.target.value) || 1))}
                className="w-full px-3 py-2.5 bg-[#FBF8F1] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md tabular-nums"
              />
            </div>

            <div>
              <label
                htmlFor="bk-children"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-1.5"
              >
                Children
              </label>
              <input
                id="bk-children"
                type="number"
                min={0}
                max={12}
                value={children}
                onChange={(e) => setChildren(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2.5 bg-[#FBF8F1] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md tabular-nums"
              />
            </div>

            <div className="col-span-2">
              <label
                htmlFor="bk-language"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-1.5"
              >
                Guide Language
              </label>
              <select
                id="bk-language"
                value={guideLanguage}
                onChange={(e) =>
                  setGuideLanguage(e.target.value as BookingRecord["guideLanguage"])
                }
                className="w-full px-3 py-2.5 bg-[#FBF8F1] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
              >
                <option value="English">English</option>
                <option value="Arabic">Arabic</option>
                <option value="French">French</option>
                <option value="Spanish">Spanish</option>
                <option value="German">German</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="bk-hotel"
              className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-1.5"
            >
              Accommodation Standard
            </label>
            <select
              id="bk-hotel"
              value={hotelTier}
              onChange={(e) =>
                setHotelTier(e.target.value as BookingRecord["hotelTier"])
              }
              className="w-full px-4 py-2.5 bg-[#FBF8F1] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
            >
              <option value="Heritage Boutique">Heritage Boutique (Included)</option>
              <option value="5-Star Nile Luxury">
                5-Star Nile Luxury {customDraft?.isCustomTrip ? "" : "(+$110 / adult)"}
              </option>
              <option value="Eco-Lodge Retreat">Eco-Lodge Retreat</option>
            </select>
          </div>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={airportTransfer}
              onChange={(e) => setAirportTransfer(e.target.checked)}
              className="w-4 h-4 accent-[#9A6D1B]"
            />
            <span className="text-sm text-[#241A12]">
              Include private airport / station arrival & departure transfer{" "}
              {customDraft?.isCustomTrip ? "" : "(+$35)"}
            </span>
          </label>

          <div>
            <label
              htmlFor="bk-notes"
              className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-1.5"
            >
              Dietary, Accessibility, or Special Requests
            </label>
            <textarea
              id="bk-notes"
              rows={3}
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              placeholder="Optional: vegetarian meals, hotel pickup name, celebration note..."
              className="w-full px-4 py-2.5 bg-[#FBF8F1] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-6 bg-[#9A6D1B] hover:bg-[#7D5714] text-[#FBF8F1] font-semibold text-sm rounded-md transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            Confirm & Submit Booking <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Right Trip & Price Summary */}
        <aside className="lg:col-span-5 border border-[#DDD0B8] bg-[#FBF8F1] overflow-hidden">
          <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#DDD0B8]">
            {trip ? (
              <TripVisual trip={trip} className="w-full h-full" />
            ) : (
              <DestinationVisual destination={destination} className="w-full h-full" />
            )}
          </div>

          <div className="p-7 space-y-5">
            <div className="space-y-1">
              <div className="text-xs text-[#9A6D1B] font-semibold uppercase tracking-wider">
                {destination.name} · {duration}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#241A12]">
                {tripTitle}
              </h2>
            </div>

            <dl className="space-y-2.5 text-sm border-y border-[#DDD0B8] py-4 tabular-nums">
              <div className="flex justify-between">
                <dt className="text-[#5C4938]">
                  Adults ({adults} × ${effectiveAdultRate})
                </dt>
                <dd className="font-medium text-[#241A12]">
                  ${adults * effectiveAdultRate}
                </dd>
              </div>
              {children > 0 && (
                <div className="flex justify-between">
                  <dt className="text-[#5C4938]">
                    Children ({children} × ${childRate})
                  </dt>
                  <dd className="font-medium text-[#241A12]">${children * childRate}</dd>
                </div>
              )}
              {transferFee > 0 && (
                <div className="flex justify-between">
                  <dt className="text-[#5C4938]">Private Airport Transfer</dt>
                  <dd className="font-medium text-[#241A12]">${transferFee}</dd>
                </div>
              )}
            </dl>

            <div className="flex items-baseline justify-between tabular-nums">
              <span className="text-sm font-semibold text-[#241A12]">Total Due</span>
              <span className="font-display text-4xl font-semibold text-[#241A12]">
                ${totalUsd}
              </span>
            </div>

            <p className="text-xs text-[#5C4938] leading-relaxed">
              Your reservation confirmation and detailed pickup schedule are issued
              immediately upon submitting this form.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
};
