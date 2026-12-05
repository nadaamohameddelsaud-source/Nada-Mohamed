import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { AppRoute, TourismType, UserAccount } from "../types";
import { TOURISM_CATEGORIES } from "../data/kemetData";

interface AuthPagesProps {
  mode: "login" | "signup";
  onNavigate: (route: AppRoute) => void;
  onLoginSuccess: (user: UserAccount) => void;
  accounts: UserAccount[];
  onRegisterAccount: (account: UserAccount) => void;
}

export const AuthPages: React.FC<AuthPagesProps> = ({
  mode,
  onNavigate,
  onLoginSuccess,
  accounts,
  onRegisterAccount,
}) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [preferredInterest, setPreferredInterest] = useState<TourismType>("Historical");
  const [error, setError] = useState("");

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !password) {
      setError("Please enter both your email address and password.");
      return;
    }

    const matched = accounts.find(
      (acc) => acc.email.toLowerCase() === trimmedEmail && acc.password === password
    );
    if (!matched) {
      setError(
        "No matching account found for that email and password. Try the demo credentials or create a new account."
      );
      return;
    }

    onLoginSuccess(matched);
    onNavigate({ view: "home" });
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (trimmedName.length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match. Please re-enter them.");
      return;
    }

    if (accounts.some((acc) => acc.email.toLowerCase() === trimmedEmail)) {
      setError("An account with this email already exists. Please sign in instead.");
      return;
    }

    const newAccount: UserAccount = {
      id: `usr-${Date.now()}`,
      fullName: trimmedName,
      email: trimmedEmail,
      password,
      preferredInterest,
    };

    onRegisterAccount(newAccount);
    onLoginSuccess(newAccount);
    onNavigate({ view: "home" });
  };

  const fillDemoAccount = () => {
    setError("");
    setEmail("layla@kemetguide.com");
    setPassword("Kemet2026!");
  };

  return (
    <section className="min-h-[calc(100vh-4rem)] grid grid-cols-1 lg:grid-cols-12 bg-[#FBF8F1]">
      {/* Left Architectural Visual Panel */}
      <div className="lg:col-span-7 relative min-h-[340px] lg:min-h-full overflow-hidden bg-[#1B130C]">
        <img
          src="/src/assets/images/giza_pyramids_hero_1796506125398.jpg"
          alt="Great Pyramids of Giza and the Great Sphinx at golden hour"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1B130C]/90 via-[#1B130C]/45 to-[#1B130C]/20"
        />
        <div className="relative z-10 h-full flex flex-col justify-end p-8 sm:p-12 lg:p-16 text-[#FBF8F1]">
          <p className="text-xs uppercase tracking-[0.24em] text-[#E6C98C] mb-3">
            Integrated Egyptian Tourism Platform
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.08] text-balance max-w-xl">
            Walk through five millennia of living heritage.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#E6DCCB] leading-relaxed max-w-lg">
            Kemet Guide brings verified destinations, licensed Egyptologists, boutique stays,
            private transport, and AI-curated itineraries together in one calm travel sanctuary.
          </p>
        </div>
      </div>

      {/* Right Authentication Form Panel */}
      <div className="lg:col-span-5 flex items-center justify-center p-6 sm:p-12 lg:p-14 bg-[#FBF8F1]">
        <div className="w-full max-w-md space-y-8">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-[#9A6D1B] font-semibold">
              {mode === "login" ? "Traveler Sign In" : "Create Traveler Account"}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#241A12]">
              {mode === "login" ? "Welcome back to Kemet Guide" : "Begin your Egyptian journey"}
            </h2>
            <p className="text-sm text-[#5C4938] leading-relaxed">
              {mode === "login"
                ? "Sign in to explore destinations, customize private routes, and manage your bookings."
                : "Register once to save customized Egyptian itineraries and reserve curated packages."}
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="p-4 bg-[#F6E9E4] border border-[#C27D6A] text-sm text-[#6E2618] rounded-md"
            >
              {error}
            </div>
          )}

          {mode === "login" ? (
            <form onSubmit={handleLoginSubmit} className="space-y-5" noValidate>
              <div>
                <label
                  htmlFor="login-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-2"
                >
                  Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="layla@kemetguide.com"
                  className="w-full px-4 py-3 bg-[#F3ECE0] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-2"
                >
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 bg-[#F3ECE0] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 bg-[#9A6D1B] hover:bg-[#7D5714] text-[#FBF8F1] font-semibold text-sm rounded-md transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                Sign In to Kemet Guide <ArrowRight className="w-4 h-4" />
              </button>

              <div className="pt-2 flex items-center justify-between gap-4 text-xs text-[#5C4938]">
                <button
                  type="button"
                  onClick={fillDemoAccount}
                  className="underline underline-offset-4 hover:text-[#9A6D1B] transition-colors cursor-pointer"
                >
                  Fill Demo Traveler Credentials
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: "home" })}
                  className="hover:text-[#241A12] transition-colors cursor-pointer"
                >
                  Browse Home Preview
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSignupSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="signup-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="signup-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Nour El-Din Hassan"
                  className="w-full px-4 py-2.5 bg-[#F3ECE0] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="signup-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="signup-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="traveler@example.com"
                  className="w-full px-4 py-2.5 bg-[#F3ECE0] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="signup-password"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-1.5"
                  >
                    Password
                  </label>
                  <input
                    id="signup-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 6 characters"
                    className="w-full px-4 py-2.5 bg-[#F3ECE0] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="signup-confirm"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-1.5"
                  >
                    Confirm Password
                  </label>
                  <input
                    id="signup-confirm"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat password"
                    className="w-full px-4 py-2.5 bg-[#F3ECE0] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="signup-interest"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-1.5"
                >
                  Primary Travel Interest
                </label>
                <select
                  id="signup-interest"
                  value={preferredInterest}
                  onChange={(e) => setPreferredInterest(e.target.value as TourismType)}
                  className="w-full px-4 py-2.5 bg-[#F3ECE0] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
                >
                  {TOURISM_CATEGORIES.map((cat) => (
                    <option key={cat.type} value={cat.type}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 bg-[#9A6D1B] hover:bg-[#7D5714] text-[#FBF8F1] font-semibold text-sm rounded-md transition-colors inline-flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                Create Account & Continue <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <div className="pt-6 border-t border-[#DDD0B8] text-sm text-[#5C4938] flex items-center justify-between gap-4">
            {mode === "login" ? (
              <>
                <span>New to Kemet Guide?</span>
                <button
                  type="button"
                  onClick={() => {
                    setError("");
                    onNavigate({ view: "signup" });
                  }}
                  className="font-semibold text-[#9A6D1B] hover:text-[#241A12] underline underline-offset-4 cursor-pointer"
                >
                  Create an Account
                </button>
              </>
            ) : (
              <>
                <span>Already have an account?</span>
                <button
                  type="button"
                  onClick={() => {
                    setError("");
                    onNavigate({ view: "login" });
                  }}
                  className="font-semibold text-[#9A6D1B] hover:text-[#241A12] underline underline-offset-4 cursor-pointer"
                >
                  Sign In Instead
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
