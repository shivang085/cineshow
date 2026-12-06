
// import { useEffect, useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { getBookingDetails } from "../services/bookingService";
// import Header from "../components/Header";

// function BookingDetails() {
//     const { bookingId } = useParams();
//     const { token } = useAuth();

//     const [booking, setBooking] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");

//     useEffect(() => {
//         async function loadBooking() {
//             try {
//                 setLoading(true);
//                 setError("");

//                 const result = await getBookingDetails(bookingId, token);
//                 setBooking(result);
//             } catch (err) {
//                 setError(err.message || "Unable to load booking details.");
//             } finally {
//                 setLoading(false);
//             }
//         }

//         if (token) {
//             loadBooking();
//         }
//     }, [bookingId, token]);

//     if (loading) {
//         return <div className="text-center py-20">Loading booking details...</div>;
//     }

//     if (error || !booking) {
//         return (
//             <div className="text-center py-20">
//                 <p className="text-red-500 mb-4">
//                     {error || "Booking not found."}
//                 </p>
//                 <Link to="/" className="text-blue-600">
//                     Return to Home
//                 </Link>
//             </div>
//         );
//     }

//     const data = booking.bookingData;
//     const seats = booking.bookedSeats || [];

//     const showDate = new Date(data.showDate + "T00:00:00")
//         .toLocaleDateString("en-IN", {
//             day: "numeric",
//             month: "long",
//             year: "numeric"
//         });

//     const showTime = data.showTime.slice(0, 5);

//     const paymentMethodLabels = {
//         UPI: "UPI",
//         CREDIT_CARD: "Credit Card",
//         DEBIT_CARD: "Debit Card"
//     };

//     return (
//         <div className="max-w-4xl mx-auto px-6 py-10">
//             <Header />

//             {/* Booking Status */}
//             <div className="text-center mb-10">
//                 <div className="text-emerald-500 text-5xl mb-3">✓</div>

//                 <h1 className="text-3xl font-bold">
//                     Booking Confirmed!
//                 </h1>

//                 <p className="text-gray-500 mt-2">
//                     Your tickets have been booked successfully.
//                 </p>
//             </div>

//             {/* Movie Details */}
//             <div className="flex gap-6 bg-white shadow rounded-xl p-6 mb-6">
//                 <img
//                     src={data.poster}
//                     alt={data.title}
//                     className="w-32 h-44 object-cover rounded-lg"
//                 />

//                 <div>
//                     <h2 className="text-2xl font-bold mb-2">
//                         {data.title}
//                     </h2>

//                     <p className="text-gray-600">{data.genre}</p>
//                     <p className="text-gray-600">{data.certificate}</p>
//                     <p className="text-gray-600">{data.duration} minutes</p>
//                 </div>
//             </div>

//             {/* Theatre and Show Details */}
//             <div className="bg-white shadow rounded-xl p-6 mb-6">
//                 <h2 className="text-xl font-bold mb-4">
//                     Show Details
//                 </h2>

//                 <p className="font-semibold">{data.name}</p>

//                 <p className="text-gray-600">
//                     {[
//                         data.buildingName,
//                         data.street,
//                         data.area,
//                         data.city,
//                         data.state,
//                         data.pinCode
//                     ].filter(Boolean).join(", ")}
//                 </p>

//                 <div className="grid grid-cols-2 gap-4 mt-5">
//                     <div>
//                         <p className="text-gray-500 text-sm">Screen</p>
//                         <p className="font-semibold">{data.screenName}</p>
//                     </div>

//                     <div>
//                         <p className="text-gray-500 text-sm">Date</p>
//                         <p className="font-semibold">{showDate}</p>
//                     </div>

//                     <div>
//                         <p className="text-gray-500 text-sm">Time</p>
//                         <p className="font-semibold">{showTime}</p>
//                     </div>

//                     <div>
//                         <p className="text-gray-500 text-sm">Language / Format</p>
//                         <p className="font-semibold">
//                             {data.showLanguage} / {data.showFormat}
//                         </p>
//                     </div>
//                 </div>
//             </div>

//             {/* Booked Seats */}
//             <div className="bg-white shadow rounded-xl p-6 mb-6">
//                 <h2 className="text-xl font-bold mb-4">
//                     Your Seats
//                 </h2>

//                 <div className="flex flex-wrap gap-3">
//                     {seats.map(seat => (
//                         <span
//                             key={seat.seatId}
//                             className="bg-emerald-100 text-emerald-800 px-4 py-2 rounded-lg font-semibold"
//                         >
//                             {seat.rowNo}{seat.seatNo}
//                         </span>
//                     ))}
//                 </div>

//                 <p className="text-gray-500 mt-3">
//                     {data.totalSeatsCount} ticket(s)
//                 </p>
//             </div>

//             {/* Booking and Payment Details */}
//             <div className="bg-white shadow rounded-xl p-6 mb-6">
//                 <h2 className="text-xl font-bold mb-4">
//                     Payment Details
//                 </h2>

//                 <div className="space-y-3">
//                     <div className="flex justify-between">
//                         <span className="text-gray-500">Booking ID</span>
//                         <span className="font-semibold">{data.bookingId}</span>
//                     </div>

//                     <div className="flex justify-between">
//                         <span className="text-gray-500">Booking Status</span>
//                         <span className="text-emerald-600 font-semibold">
//                             {data.bookingStatus}
//                         </span>
//                     </div>

//                     <div className="flex justify-between">
//                         <span className="text-gray-500">Payment Method</span>
//                         <span className="font-semibold">
//                             {paymentMethodLabels[data.paymentMethod] || data.paymentMethod}
//                         </span>
//                     </div>

//                     <div className="flex justify-between">
//                         <span className="text-gray-500">Transaction ID</span>
//                         <span className="font-semibold text-right break-all max-w-[60%]">
//                             {data.transactionId}
//                         </span>
//                     </div>

//                     <div className="flex justify-between">
//                         <span className="text-gray-500">Payment Status</span>
//                         <span className="text-emerald-600 font-semibold">
//                             {data.paymentStatus}
//                         </span>
//                     </div>

//                     <div className="border-t pt-4 flex justify-between text-lg">
//                         <span className="font-bold">Total Amount</span>
//                         <span className="font-bold">
//                             ₹{data.totalAmount}
//                         </span>
//                     </div>
//                 </div>

//                 <p className="text-xs text-gray-400 mt-5">
//                     This booking uses simulated payment. No real payment was processed.
//                 </p>
//             </div>

//             <div className="text-center">
//                 <Link
//                     to="/"
//                     className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
//                 >
//                     Back to Home
//                 </Link>
//             </div>
//         </div>
//     );
// }

// export default BookingDetails;















import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getBookingDetails } from "../services/bookingService";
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

function formatEnumLabel(value) {
  if (!value) return "";
  const str = String(value).trim();
  if (str === str.toUpperCase() || str.includes("_")) {
    return str
      .toLowerCase()
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }
  return str;
}

const PAYMENT_METHOD_LABELS = {
  UPI: "UPI",
  CREDIT_CARD: "Credit Card",
  DEBIT_CARD: "Debit Card",
};

function BookingDetails() {
  const { bookingId } = useParams();
  const { token } = useAuth();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadBooking() {
      try {
        setLoading(true);
        setError("");
        setImageError(false);

        const result = await getBookingDetails(bookingId, token);
        if (!isMounted) return;
        setBooking(result);
      } catch (err) {
        if (!isMounted) return;
        setError(err?.message || "Unable to load booking details.");
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    if (token && bookingId) {
      loadBooking();
    } else if (!token) {
      setLoading(false);
    }

    return () => {
      isMounted = false;
    };
  }, [bookingId, token]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#120724] via-[#1a0b33] to-[#0f061c] text-violet-100">
        <Header />
        <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
          <div className="mx-auto h-24 max-w-md animate-pulse rounded-2xl bg-violet-900/35" />
          <div className="h-44 animate-pulse rounded-2xl border border-violet-500/20 bg-purple-950/50" />
          <div className="h-56 animate-pulse rounded-2xl border border-violet-500/20 bg-purple-950/50" />
          <div className="h-40 animate-pulse rounded-2xl border border-violet-500/20 bg-purple-950/50" />
        </div>
      </div>
    );
  }

  if (error || !booking?.bookingData) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#120724] via-[#1a0b33] to-[#0f061c] text-violet-100">
        <Header />

        <div className="px-4 py-16 sm:px-6">
          <div
            role="alert"
            className="mx-auto max-w-md rounded-2xl border border-rose-400/30 bg-purple-950/70 p-8 text-center shadow-xl shadow-purple-950/60"
          >
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-rose-400/30 bg-rose-950/50 text-rose-300">
              !
            </div>
            <h1 className="text-xl font-bold text-violet-50">
              Booking Unavailable
            </h1>
            <p className="mt-2 text-sm text-violet-200/80">
              {error || "Booking not found."}
            </p>
            <Link
              to="/"
              className="mt-6 inline-flex items-center justify-center rounded-xl border border-fuchsia-300/40 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-fuchsia-900/40 transition hover:from-violet-500 hover:via-purple-500 hover:to-fuchsia-500"
            >
              Return to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const data = booking.bookingData;
  const seats = Array.isArray(booking.bookedSeats) ? booking.bookedSeats : [];

  const genreList = Array.isArray(data?.genre)
    ? data.genre.filter(Boolean)
    : typeof data?.genre === "string"
      ? data.genre
          .split(",")
          .map((g) => g.trim())
          .filter(Boolean)
      : [];

  const formattedLanguage = formatLanguageLabel(data?.showLanguage);
  const formattedFormat = data?.showFormat
    ? formatShowFormat(data.showFormat)
    : "";
  const formattedBookingStatus = formatEnumLabel(data?.bookingStatus);
  const formattedPaymentStatus = formatEnumLabel(data?.paymentStatus);

  const fullAddress = [
    data?.buildingName,
    data?.street,
    data?.area,
    data?.city,
    data?.state,
    data?.pinCode,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#120724] via-[#1a0b33] to-[#0f061c] text-violet-100">
      <Header />

      <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6 lg:py-10">
        {/* Confirmation Banner */}
        <section className="rounded-2xl border border-emerald-400/25 bg-purple-950/65 p-6 text-center shadow-xl shadow-purple-950/55 sm:p-8">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-950/60 text-2xl font-bold text-emerald-300 shadow-md shadow-emerald-950/50">
            ✓
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-violet-50 sm:text-3xl">
            Booking Confirmed!
          </h1>

          <p className="mt-1.5 text-sm text-violet-200/80">
            Your tickets have been booked successfully.
          </p>

          {data?.bookingId && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-950/75 px-4 py-1 text-xs font-semibold text-violet-200">
              <span className="text-violet-300/70">Booking ID</span>
              <span className="font-bold text-fuchsia-300">#{data.bookingId}</span>
            </div>
          )}
        </section>

        {/* Movie Details Card */}
        <section className="flex flex-col gap-5 rounded-2xl border border-violet-500/20 bg-purple-950/60 p-5 shadow-xl shadow-purple-950/50 sm:flex-row sm:items-center sm:p-6">
          <div className="aspect-[2/3] w-24 shrink-0 overflow-hidden rounded-xl border border-violet-400/25 bg-purple-900/40 sm:w-28">
            {imageError || !data?.poster ? (
              <div className="flex h-full w-full items-center justify-center bg-violet-950 p-2 text-center text-[11px] font-medium text-violet-300/70">
                No Poster
              </div>
            ) : (
              <img
                src={data.poster}
                alt={data.title || "Movie poster"}
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            )}
          </div>

          <div className="flex-1 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-xl font-bold text-violet-50 sm:text-2xl">
                {data?.title || "Untitled Movie"}
              </h2>

              {data?.certificate && (
                <span className="rounded-md border border-violet-300/35 bg-violet-900/60 px-2 py-0.5 text-xs font-semibold tracking-wider text-violet-100">
                  {formatCertificate(data.certificate)}
                </span>
              )}

              {data?.duration && (
                <span className="rounded-md border border-violet-500/20 bg-violet-950/60 px-2 py-0.5 text-xs font-medium text-violet-200/90">
                  {formatDuration(data.duration)}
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
          </div>
        </section>

        {/* Theatre & Show Details Card */}
        <section className="rounded-2xl border border-violet-500/20 bg-purple-950/60 p-5 shadow-xl shadow-purple-950/50 sm:p-6">
          <h2 className="text-lg font-bold text-violet-50">Show Details</h2>

          <div className="mt-3 border-b border-violet-500/15 pb-4">
            <p className="text-base font-semibold text-violet-100">
              {data?.name || "Theatre"}
            </p>
            {fullAddress && (
              <p className="mt-0.5 text-xs text-violet-300/75 sm:text-sm">
                {fullAddress}
              </p>
            )}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300/70">
                Screen
              </p>
              <p className="mt-1 text-sm font-semibold text-violet-50">
                {data?.screenName || "N/A"}
              </p>
            </div>

            <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300/70">
                Date
              </p>
              <p className="mt-1 text-sm font-semibold text-violet-50">
                {data?.showDate ? formatDate(data.showDate) : "N/A"}
              </p>
            </div>

            <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300/70">
                Time
              </p>
              <p className="mt-1 text-sm font-semibold text-fuchsia-300">
                {data?.showTime ? formatShowTime(data.showTime) : "N/A"}
              </p>
            </div>

            <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300/70">
                Language / Format
              </p>
              <p className="mt-1 text-sm font-semibold text-violet-50">
                {[formattedLanguage, formattedFormat].filter(Boolean).join(" · ") ||
                  "N/A"}
              </p>
            </div>
          </div>
        </section>

        {/* Booked Seats Card */}
        <section className="rounded-2xl border border-violet-500/20 bg-purple-950/60 p-5 shadow-xl shadow-purple-950/50 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-violet-50">Your Seats</h2>
            <span className="rounded-full border border-violet-500/25 bg-violet-900/45 px-3 py-0.5 text-xs font-semibold text-violet-200">
              {data?.totalSeatsCount ?? seats.length}{" "}
              {(data?.totalSeatsCount ?? seats.length) === 1
                ? "Ticket"
                : "Tickets"}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2.5">
            {seats.map((seat) => (
              <span
                key={seat.seatId ?? `${seat.rowNo}${seat.seatNo}`}
                className="rounded-lg border border-fuchsia-400/35 bg-violet-900/60 px-3.5 py-1.5 text-xs font-bold tracking-wide text-fuchsia-200 sm:text-sm"
              >
                {seat.rowNo}
                {seat.seatNo}
              </span>
            ))}
          </div>
        </section>

        {/* Payment & Booking Details Card */}
        <section className="rounded-2xl border border-violet-500/20 bg-purple-950/60 p-5 shadow-xl shadow-purple-950/50 sm:p-6">
          <h2 className="text-lg font-bold text-violet-50">Payment Details</h2>

          <div className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="text-violet-300/75">Booking ID</span>
              <span className="font-semibold text-violet-50">
                {data?.bookingId}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="text-violet-300/75">Booking Status</span>
              <span className="rounded-md border border-emerald-400/30 bg-emerald-950/50 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                {formattedBookingStatus || data?.bookingStatus}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="text-violet-300/75">Payment Method</span>
              <span className="font-semibold text-violet-50">
                {PAYMENT_METHOD_LABELS[data?.paymentMethod] ||
                  formatEnumLabel(data?.paymentMethod) ||
                  "N/A"}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="text-violet-300/75">Transaction ID</span>
              <span className="max-w-[65%] break-all text-right font-mono text-xs font-semibold text-violet-200">
                {data?.transactionId || "N/A"}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="text-violet-300/75">Payment Status</span>
              <span className="rounded-md border border-emerald-400/30 bg-emerald-950/50 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                {formattedPaymentStatus || data?.paymentStatus}
              </span>
            </div>

            <div className="flex items-baseline justify-between border-t border-violet-500/15 pt-4">
              <span className="text-base font-bold text-violet-100">
                Total Amount
              </span>
              <span className="text-2xl font-bold text-amber-300">
                ₹{data?.totalAmount ?? 0}
              </span>
            </div>
          </div>

          <p className="mt-5 text-center text-xs text-violet-300/65">
            This booking uses simulated payment. No real payment was processed.
          </p>
        </section>

        {/* Bottom Action */}
        <div className="pt-2 text-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl border border-fuchsia-300/40 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-8 py-3 text-sm font-bold tracking-wide text-white shadow-lg shadow-fuchsia-900/45 transition-all duration-200 hover:scale-[1.02] hover:from-violet-500 hover:via-purple-500 hover:to-fuchsia-500"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default BookingDetails;