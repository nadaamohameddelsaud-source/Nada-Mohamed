import { useEffect, useState } from "react";
import { AppRoute, BookingRecord, UserAccount } from "./types";
import { TopNav } from "./components/TopNav";
import { Footer } from "./components/Footer";
import { AuthPages } from "./pages/AuthPages";
import { HomePage } from "./pages/HomePage";
import { DestinationsPage } from "./pages/DestinationsPage";
import { DestinationDetailPage } from "./pages/DestinationDetailPage";
import { TripsPage } from "./pages/TripsPage";
import { TripDetailPage } from "./pages/TripDetailPage";
import { CustomizeTripPage } from "./pages/CustomizeTripPage";
import { AiPlannerPage } from "./pages/AiPlannerPage";
import { BookingFormPage } from "./pages/BookingFormPage";
import { BookingConfirmationPage } from "./pages/BookingConfirmationPage";
import { MyBookingsPage } from "./pages/MyBookingsPage";

const ACCOUNTS_STORAGE_KEY = "kemet_guide_accounts_v1";
const BOOKINGS_STORAGE_KEY = "kemet_guide_bookings_v1";

const DEFAULT_ACCOUNTS: UserAccount[] = [
  {
    id: "usr-demo-1",
    fullName: "Layla El-Mansoury",
    email: "layla@kemetguide.com",
    password: "Kemet2026!",
    preferredInterest: "Historical",
  },
];

function loadAccounts(): UserAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (!raw) return DEFAULT_ACCOUNTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_ACCOUNTS;
  } catch {
    return DEFAULT_ACCOUNTS;
  }
}

function loadBookings(): BookingRecord[] {
  try {
    const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  // Always start at the Login page on initial load per Kemet Guide user flow
  const [route, setRoute] = useState<AppRoute>({ view: "login" });
  const [accounts, setAccounts] = useState<UserAccount[]>(() => loadAccounts());
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [bookings, setBookings] = useState<BookingRecord[]>(() => loadBookings());

  const navigate = (nextRoute: AppRoute) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  useEffect(() => {
    try {
      localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
    } catch {
      // ignore storage quota failures
    }
  }, [accounts]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // ignore storage quota failures
    }
  }, [bookings]);

  const handleRegisterAccount = (newAccount: UserAccount) => {
    setAccounts((prev) => [...prev, newAccount]);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    navigate({ view: "login" });
  };

  const handleSubmitBooking = (newBooking: BookingRecord) => {
    setBookings((prev) => [newBooking, ...prev]);
    navigate({
      view: "booking-confirmation",
      bookingRef: newBooking.bookingRef,
    });
  };

  const renderView = () => {
    switch (route.view) {
      case "login":
        return (
          <AuthPages
            mode="login"
            onNavigate={navigate}
            onLoginSuccess={setCurrentUser}
            accounts={accounts}
            onRegisterAccount={handleRegisterAccount}
          />
        );
      case "signup":
        return (
          <AuthPages
            mode="signup"
            onNavigate={navigate}
            onLoginSuccess={setCurrentUser}
            accounts={accounts}
            onRegisterAccount={handleRegisterAccount}
          />
        );
      case "home":
        return <HomePage currentUser={currentUser} onNavigate={navigate} />;
      case "destinations":
        return (
          <DestinationsPage
            initialFilter={route.initialFilter}
            onNavigate={navigate}
          />
        );
      case "destination-detail":
        return (
          <DestinationDetailPage
            destinationId={route.destinationId}
            onNavigate={navigate}
          />
        );
      case "trips":
        return (
          <TripsPage
            initialDestination={route.initialDestination}
            onNavigate={navigate}
          />
        );
      case "trip-detail":
        return <TripDetailPage tripId={route.tripId} onNavigate={navigate} />;
      case "customize":
        return <CustomizeTripPage onNavigate={navigate} />;
      case "ai-planner":
        return <AiPlannerPage onNavigate={navigate} />;
      case "booking-form":
        return (
          <BookingFormPage
            tripId={route.tripId}
            customDraft={route.customDraft}
            currentUser={currentUser}
            onNavigate={navigate}
            onSubmitBooking={handleSubmitBooking}
          />
        );
      case "booking-confirmation": {
        const matchedBooking = bookings.find(
          (b) => b.bookingRef === route.bookingRef
        );
        return (
          <BookingConfirmationPage booking={matchedBooking} onNavigate={navigate} />
        );
      }
      case "my-bookings":
        return (
          <MyBookingsPage
            bookings={bookings}
            currentUser={currentUser}
            onNavigate={navigate}
          />
        );
      default:
        return <HomePage currentUser={currentUser} onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF8F1] text-[#241A12]">
      <TopNav
        currentRoute={route}
        currentUser={currentUser}
        onNavigate={navigate}
        onLogout={handleLogout}
      />
      <main className="flex-1">{renderView()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
