
// import { useState } from "react";
// import { useLocation, useNavigate, Link } from "react-router-dom";

// import { useAuth } from "../context/AuthContext";
// import { checkoutBooking } from "../services/bookingService";
// import Header from "../components/Header";

// function Checkout() {

//     const location = useLocation();
//     const navigate = useNavigate();

//     const { token } = useAuth();

//     // Information received from SeatLayout
//     const checkoutData = location.state;

//     const [paymentMethod, setPaymentMethod] = useState("UPI");
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState("");

//     // Prevent checkout without booking information
//     if (!checkoutData) {

//         return (
//             <div className="min-h-screen bg-gray-950 text-white flex flex-col justify-center items-center gap-4">

//                 <h1 className="text-2xl font-bold">
//                     Checkout Information Unavailable
//                 </h1>

//                 <p className="text-gray-400">
//                     Please select your seats again.
//                 </p>

//                 <Link
//                     to="/"
//                     className="bg-blue-600 px-5 py-2 rounded-lg"
//                 >
//                     Return Home
//                 </Link>

//             </div>
//         );
//     }

//     const {
//         showId,
//         selectedSeats,
//         selectedSeatLabels,
//         movie,
//         theatre,
//         show
//     } = checkoutData;

//     const ticketPrice = Number(
//         show.ticketPrice ?? show.tickePrice ?? 0
//     );

//     const totalAmount = selectedSeats.length * ticketPrice;

//     // Submit checkout request
//     async function handleCheckout() {

//         try {

//             setLoading(true);
//             setError("");

//             const checkoutRequest = {
//                 showId: showId,
//                 selectedSeats: selectedSeats,
//                 paymentMethod: paymentMethod
//             };

//             const result = await checkoutBooking(
//                 checkoutRequest,
//                 token
//             );

//             // Navigate to booking details
//             navigate(`/booking/${result.bookingData.bookingId}`, {
//                 replace: true
//             });

//         } catch (err) {

//             setError(err.message);

//         } finally {

//             setLoading(false);

//         }
//     }

//     return (

//         <div className="min-h-screen bg-gray-950 text-gray-200 flex justify-center p-6">
//             <Header />

//             <div className="w-full max-w-5xl bg-gray-900 border border-gray-800 rounded-xl p-8">

//                 <h1 className="text-3xl font-bold mb-8">
//                     Checkout
//                 </h1>


//                 {/* Movie Information */}
//                 <div className="flex gap-6 bg-gray-800 p-5 rounded-xl">

//                     <img
//                         src={movie.poster}
//                         alt={movie.title}
//                         className="w-28 rounded-lg object-cover"
//                     />

//                     <div>
//                         <h2 className="text-2xl font-bold">
//                             {movie.title}
//                         </h2>

//                         <p className="text-gray-400">
//                             {movie.genre}
//                         </p>

//                         <p className="text-sm mt-1">
//                             {movie.certificate} · {movie.duration} minutes
//                         </p>
//                     </div>

//                 </div>


//                 {/* Theatre and Show Information */}
//                 <div className="mt-6 border border-gray-700 rounded-xl p-5">

//                     <h2 className="text-xl font-bold mb-4">
//                         Show Details
//                     </h2>

//                     <p>{theatre.name}</p>

//                     <p className="text-gray-400">
//                         {theatre.buildingName}, {theatre.city}
//                     </p>

//                     <div className="grid grid-cols-2 gap-4 mt-4">

//                         <div>
//                             <p className="text-gray-400 text-sm">
//                                 Show Date
//                             </p>
//                             <p>{show.showDate}</p>
//                         </div>

//                         <div>
//                             <p className="text-gray-400 text-sm">
//                                 Show Time
//                             </p>
//                             <p>{show.showTime}</p>
//                         </div>

//                         <div>
//                             <p className="text-gray-400 text-sm">
//                                 Language
//                             </p>
//                             <p>{show.showLanguage}</p>
//                         </div>

//                         <div>
//                             <p className="text-gray-400 text-sm">
//                                 Format
//                             </p>
//                             <p>{show.showFormat}</p>
//                         </div>

//                     </div>

//                 </div>


//                 {/* Selected Seats */}
//                 <div className="mt-6 border border-gray-700 rounded-xl p-5">

//                     <h2 className="text-xl font-bold mb-4">
//                         Selected Seats
//                     </h2>

//                     <p className="text-cyan-400 font-semibold">
//                         {selectedSeatLabels?.join(", ") ||
//                             selectedSeats.join(", ")}
//                     </p>

//                     <p className="text-gray-400 mt-2">
//                         {selectedSeats.length} Ticket(s)
//                     </p>

//                 </div>


//                 {/* Payment Method */}
//                 <div className="mt-6 border border-gray-700 rounded-xl p-5">

//                     <h2 className="text-xl font-bold mb-4">
//                         Payment Method
//                     </h2>

//                     <select
//                         value={paymentMethod}
//                         onChange={(e) => setPaymentMethod(e.target.value)}
//                         className="w-full bg-gray-800 border border-gray-600 rounded-lg p-3"
//                     >
//                         <option value="UPI">UPI</option>

//                         <option value="CREDIT_CARD">
//                             Credit Card
//                         </option>

//                         <option value="DEBIT_CARD">
//                             Debit Card
//                         </option>

//                     </select>

//                 </div>


//                 {/* Price Summary */}
//                 <div className="mt-6 bg-gray-800 rounded-xl p-5">

//                     <h2 className="text-xl font-bold mb-4">
//                         Price Summary
//                     </h2>

//                     <div className="flex justify-between mb-2">
//                         <span>Ticket Price</span>
//                         <span>₹{ticketPrice}</span>
//                     </div>

//                     <div className="flex justify-between mb-3">
//                         <span>Number of Tickets</span>
//                         <span>{selectedSeats.length}</span>
//                     </div>

//                     <div className="border-t border-gray-600 pt-3 flex justify-between text-xl font-bold">

//                         <span>Total Amount</span>

//                         <span className="text-cyan-400">
//                             ₹{totalAmount}
//                         </span>

//                     </div>

//                 </div>


//                 {/* Error */}
//                 {error && (
//                     <p className="text-red-400 mt-5">
//                         {error}
//                     </p>
//                 )}


//                 {/* Confirm Booking */}
//                 <button
//                     onClick={handleCheckout}
//                     disabled={loading || selectedSeats.length === 0}
//                     className="w-full mt-6 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 p-4 rounded-xl font-bold text-lg"
//                 >
//                     {loading
//                         ? "Processing Booking..."
//                         : `Pay ₹${totalAmount} & Book Ticket`
//                     }
//                 </button>

//                 <p className="text-gray-500 text-xs text-center mt-3">
//                     This booking uses simulated payment processing.
//                     No actual payment will be charged.
//                 </p>

//             </div>

//         </div>

//     );
// }

// export default Checkout;











































import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { checkoutBooking } from "../services/bookingService";
import Header from "../components/Header";
import {
  formatCertificate,
  formatDate,
  formatDuration,
  formatShowTime,
} from "../utils/movieFormat";
import { formatShowFormat } from "../utils/showFormat";

function formatLanguageLabel(language) {
  if (!language) return "";
  const str = String(language).trim();
  if (str === str.toUpperCase() || str.includes("_")) {
    return str
      .toLowerCase()
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }
  return str;
}

const PAYMENT_OPTIONS = [
  {
    value: "UPI",
    label: "UPI",
    description: "Instant payment via UPI ID or QR app",
  },
  {
    value: "CREDIT_CARD",
    label: "Credit Card",
    description: "Visa, Mastercard, or RuPay credit cards",
  },
  {
    value: "DEBIT_CARD",
    label: "Debit Card",
    description: "Direct bank debit card payment",
  },
];

function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();

  const { token } = useAuth();

  // Information received from SeatLayout
  const checkoutData = location.state;

  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [imageError, setImageError] = useState(false);

  // Prevent checkout without booking information
  if (!checkoutData) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#120724] via-[#1a0b33] to-[#0f061c] text-violet-100">
        <Header />

        <div className="px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-md rounded-2xl border border-violet-500/20 bg-purple-950/65 p-8 text-center shadow-xl shadow-purple-950/60">
            <h1 className="text-2xl font-bold text-violet-50">
              Checkout Information Unavailable
            </h1>

            <p className="mt-2 text-sm text-violet-200/80">
              Please select your seats again to continue with booking.
            </p>

            <Link
              to="/"
              className="mt-6 inline-flex items-center justify-center rounded-xl border border-fuchsia-300/40 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-fuchsia-900/40 transition hover:from-violet-500 hover:via-purple-500 hover:to-fuchsia-500"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const {
    showId,
    selectedSeats = [],
    selectedSeatLabels = [],
    movie = {},
    theatre = {},
    show = {},
  } = checkoutData;

  const genreList = Array.isArray(movie?.genre)
    ? movie.genre.filter(Boolean)
    : typeof movie?.genre === "string"
      ? movie.genre
          .split(",")
          .map((g) => g.trim())
          .filter(Boolean)
      : [];

  const ticketPrice = Number(show?.ticketPrice ?? show?.tickePrice ?? 0);
  const totalAmount = selectedSeats.length * ticketPrice;
  const formattedLanguage = formatLanguageLabel(show?.showLanguage);
  const formattedFormat = show?.showFormat
    ? formatShowFormat(show.showFormat)
    : "";

  const displaySeatLabels =
    selectedSeatLabels.length > 0 ? selectedSeatLabels : selectedSeats;

  // Submit checkout request
  async function handleCheckout() {
    if (selectedSeats.length === 0) return;

    try {
      setLoading(true);
      setError("");

      const checkoutRequest = {
        showId,
        selectedSeats,
        paymentMethod,
      };

      const result = await checkoutBooking(checkoutRequest, token);

      // Navigate to booking details
      navigate(`/booking/${result.bookingData.bookingId}`, {
        replace: true,
      });
    } catch (err) {
      setError(err?.message || "Unable to complete booking right now.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#120724] via-[#1a0b33] to-[#0f061c] text-violet-100">
      <Header />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
        {/* Back Navigation */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-violet-500/25 bg-purple-950/60 px-3.5 py-2 text-sm font-medium text-violet-200 transition hover:border-violet-400/50 hover:bg-violet-900/40 hover:text-white"
        >
          <span aria-hidden="true">←</span>
          <span>Back to Seats</span>
        </button>

        <div className="mb-7">
          <h1 className="text-2xl font-bold tracking-tight text-violet-50 sm:text-3xl">
            Checkout
          </h1>
          <p className="mt-1 text-sm text-violet-300/75">
            Review your show details, selected seats, and payment method.
          </p>
        </div>

        {/* Main 2-Column Layout on Desktop */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Movie, Show, Seats & Payment */}
          <div className="space-y-6 lg:col-span-8">
            {/* Movie & Show Information Card */}
            <section className="rounded-2xl border border-violet-500/20 bg-purple-950/60 p-5 shadow-xl shadow-purple-950/50 sm:p-6">
              <div className="flex flex-col gap-5 sm:flex-row">
                <div className="aspect-[2/3] w-24 shrink-0 overflow-hidden rounded-xl border border-violet-400/25 bg-purple-900/40 sm:w-28">
                  {imageError || !movie?.poster ? (
                    <div className="flex h-full w-full items-center justify-center bg-violet-950 p-2 text-center text-[11px] font-medium text-violet-300/70">
                      No Poster
                    </div>
                  ) : (
                    <img
                      src={movie.poster}
                      alt={movie.title || "Movie poster"}
                      onError={() => setImageError(true)}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>

                <div className="flex-1 space-y-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="text-xl font-bold text-violet-50 sm:text-2xl">
                      {movie?.title || "Untitled Movie"}
                    </h2>
                    {movie?.certificate && (
                      <span className="rounded-md border border-violet-300/35 bg-violet-900/60 px-2 py-0.5 text-xs font-semibold tracking-wider text-violet-100">
                        {formatCertificate(movie.certificate)}
                      </span>
                    )}
                    {movie?.duration && (
                      <span className="rounded-md border border-violet-500/20 bg-violet-950/60 px-2 py-0.5 text-xs font-medium text-violet-200/90">
                        {formatDuration(movie.duration)}
                      </span>
                    )}
                  </div>

                  {genreList.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {genreList.map((g) => (
                        <span
                          key={g}
                          className="rounded-full border border-violet-500/25 bg-violet-900/40 px-2.5 py-0.5 text-xs font-medium text-violet-200"
                        >
                          {g}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="border-t border-violet-500/15 pt-3">
                    <p className="text-sm font-semibold text-violet-100 sm:text-base">
                      {theatre?.name || "Theatre"}
                    </p>
                    {(theatre?.buildingName || theatre?.city) && (
                      <p className="text-xs text-violet-300/75 sm:text-sm">
                        {[theatre?.buildingName, theatre?.city]
                          .filter(Boolean)
                          .join(", ")}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Show Metadata Grid */}
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-violet-500/15 pt-5 sm:grid-cols-4">
                <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300/70">
                    Show Date
                  </p>
                  <p className="mt-1 text-sm font-semibold text-violet-50">
                    {show?.showDate ? formatDate(show.showDate) : "N/A"}
                  </p>
                </div>

                <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300/70">
                    Show Time
                  </p>
                  <p className="mt-1 text-sm font-semibold text-fuchsia-300">
                    {show?.showTime ? formatShowTime(show.showTime) : "N/A"}
                  </p>
                </div>

                <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300/70">
                    Language
                  </p>
                  <p className="mt-1 text-sm font-semibold text-violet-50">
                    {formattedLanguage || "N/A"}
                  </p>
                </div>

                <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300/70">
                    Format
                  </p>
                  <p className="mt-1 text-sm font-semibold text-fuchsia-200">
                    {formattedFormat || "N/A"}
                  </p>
                </div>
              </div>
            </section>

            {/* Selected Seats Card */}
            <section className="rounded-2xl border border-violet-500/20 bg-purple-950/60 p-5 shadow-xl shadow-purple-950/50 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-bold text-violet-50 sm:text-lg">
                  Selected Seats
                </h2>
                <span className="rounded-full border border-violet-500/25 bg-violet-900/45 px-3 py-0.5 text-xs font-semibold text-violet-200">
                  {selectedSeats.length}{" "}
                  {selectedSeats.length === 1 ? "Ticket" : "Tickets"}
                </span>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-2">
                {displaySeatLabels.map((label, idx) => (
                  <span
                    key={`${label}-${idx}`}
                    className="rounded-lg border border-fuchsia-400/35 bg-violet-900/60 px-3 py-1 text-xs font-bold tracking-wide text-fuchsia-200 sm:text-sm"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </section>

            {/* Payment Method Selector */}
            <section className="rounded-2xl border border-violet-500/20 bg-purple-950/60 p-5 shadow-xl shadow-purple-950/50 sm:p-6">
              <h2 className="text-base font-bold text-violet-50 sm:text-lg">
                Payment Method
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {PAYMENT_OPTIONS.map((option) => {
                  const isSelected = paymentMethod === option.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setPaymentMethod(option.value)}
                      className={`flex cursor-pointer flex-col items-start rounded-xl border p-3.5 text-left transition-all duration-200 ${
                        isSelected
                          ? "border-fuchsia-400/65 bg-gradient-to-b from-violet-800/75 to-purple-900/80 shadow-md shadow-violet-900/45"
                          : "border-violet-500/20 bg-violet-950/50 hover:border-violet-400/45 hover:bg-violet-900/35"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="text-sm font-bold text-violet-50">
                          {option.label}
                        </span>
                        <span
                          className={`h-4 w-4 rounded-full border ${
                            isSelected
                              ? "border-fuchsia-300 bg-fuchsia-400 shadow-sm shadow-fuchsia-400/60"
                              : "border-violet-400/45 bg-transparent"
                          }`}
                        />
                      </div>
                      <p className="mt-1.5 text-xs text-violet-300/75">
                        {option.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right Column: Sticky Price Summary & Confirm CTA */}
          <aside className="rounded-2xl border border-violet-500/25 bg-purple-950/75 p-5 shadow-2xl shadow-purple-950/60 sm:p-6 lg:sticky lg:top-6 lg:col-span-4">
            <h2 className="text-lg font-bold text-violet-50">
              Price Summary
            </h2>

            <div className="mt-4 space-y-3 border-b border-violet-500/15 pb-4 text-sm">
              <div className="flex items-center justify-between text-violet-200/85">
                <span>Ticket Price</span>
                <span className="font-semibold text-violet-50">
                  ₹{ticketPrice}
                </span>
              </div>

              <div className="flex items-center justify-between text-violet-200/85">
                <span>Number of Tickets</span>
                <span className="font-semibold text-violet-50">
                  {selectedSeats.length}
                </span>
              </div>

              <div className="flex items-center justify-between text-violet-200/85">
                <span>Payment Mode</span>
                <span className="font-semibold text-fuchsia-200">
                  {PAYMENT_OPTIONS.find((p) => p.value === paymentMethod)
                    ?.label || paymentMethod}
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-base font-bold text-violet-100">
                Total Amount
              </span>
              <span className="text-2xl font-bold text-amber-300">
                ₹{totalAmount}
              </span>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-4 rounded-xl border border-rose-400/35 bg-rose-950/55 px-3.5 py-2.5 text-xs font-medium text-rose-200"
              >
                {error}
              </div>
            )}

            <button
              type="button"
              onClick={handleCheckout}
              disabled={loading || selectedSeats.length === 0}
              className="mt-5 inline-flex w-full cursor-pointer items-center justify-center rounded-xl border border-fuchsia-300/40 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-6 py-3.5 text-sm font-bold tracking-wide text-white shadow-lg shadow-fuchsia-900/45 transition-all duration-200 hover:scale-[1.01] hover:from-violet-500 hover:via-purple-500 hover:to-fuchsia-500 active:scale-[0.99] disabled:cursor-not-allowed disabled:border-violet-800/40 disabled:bg-violet-950/50 disabled:bg-none disabled:text-violet-400/40 disabled:shadow-none disabled:hover:scale-100"
            >
              {loading
                ? "Processing Booking..."
                : `Pay ₹${totalAmount} & Book Ticket`}
            </button>

            <p className="mt-3 text-center text-xs leading-relaxed text-violet-300/65">
              This booking uses simulated payment processing. No actual payment
              will be charged.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default Checkout;