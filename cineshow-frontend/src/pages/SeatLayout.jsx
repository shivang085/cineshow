
// import React, { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";

// import { getSeatLayout } from "../services/showService";
// import { useAuth } from "../context/AuthContext";
// import Header from "../components/Header";

// function SeatLayout() {

//     const { showId } = useParams();
//     const { customer } = useAuth();
//     const navigate = useNavigate();

//     const [movie, setMovie] = useState({});
//     const [theatre, setTheatre] = useState({});
//     const [show, setShow] = useState({});
//     const [seats, setSeats] = useState([]);

//     const [selected, setSelected] = useState([]);

//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");

//     // Load seat layout
//     useEffect(() => {

//         async function loadLayout() {

//             try {

//                 setLoading(true);
//                 setError("");

//                 const layout = await getSeatLayout(showId);

//                 setMovie(layout.movie);
//                 setTheatre(layout.theatre);
//                 setShow(layout.show);
//                 setSeats(layout.seats);

//                 // Clear previous selection when show changes
//                 setSelected([]);

//             } catch (err) {

//                 setError(err.message);

//             } finally {

//                 setLoading(false);

//             }
//         }

//         loadLayout();

//     }, [showId]);

//     // Select or deselect a seat
//     function handleChange(seatId) {

//         setSelected(prev => {

//             if (prev.includes(seatId)) {
//                 return prev.filter(id => id !== seatId);
//             }

//             return [...prev, seatId];

//         });
//     }

//     // Seat rows
//     const rows = [
//         ...new Set(seats.map(seat => seat.rowNo))
//     ].reverse();

//     // Selected seat labels
//     const selectedSeatLabels = seats
//         .filter(seat => selected.includes(seat.seatId))
//         .map(seat => `${seat.rowNo}${seat.seatNo}`);

//     // Support both the DTO's possible property spellings
//     const ticketPrice = show.ticketPrice

//     // Total ticket amount
//     const totalAmount = selected.length * ticketPrice;

//     // Checkout button
//     function handleCheckout() {

//         if (selected.length === 0) {
//             return;
//         }

//         const checkoutData = {
//             showId: Number(showId),
//             selectedSeats: selected,
//             selectedSeatLabels,
//             movie,
//             theatre,
//             show
//         };

//         // If customer is not logged in, redirect to login
//         if (!customer) {

//             console.log(checkoutData)

//             navigate("/login", {
//                 state: {
//                     redirectTo: "/checkout",
//                     checkoutData: checkoutData
//                 }
//             });

//             return;
//         }

//         // Customer is already logged in
//         navigate("/checkout", {
//             state: checkoutData
//         });
//     }

//     if (loading) {
//         return (
//             <div className="min-h-screen bg-gray-950 text-white flex justify-center items-center">
//                 Loading seat layout...
//             </div>
//         );
//     }

//     if (error) {
//         return (
//             <div className="min-h-screen bg-gray-950 text-red-400 flex justify-center items-center">
//                 {error}
//             </div>
//         );
//     }

//     return (

//         <div className="min-h-screen bg-gray-950 justify-center text-gray-200 p-4">
//                 <Header />

//             <div className="flex justify-center" >
//             <div className="w-full max-w-7xl bg-gray-900 p-8 rounded-xl border border-gray-800">

//                 {/* Movie, Theatre and Show Information */}
//                 <div className="w-full bg-gray-800 rounded-2xl border border-gray-600 p-6 gap-8 flex flex-wrap">

//                     <div className="rounded-lg border border-gray-600 p-2">
//                         <img
//                             className="rounded-lg shadow-md w-28"
//                             src={movie.poster}
//                             alt={movie.title}
//                         />
//                     </div>

//                     <div>
//                         <p className="text-2xl font-bold">
//                             {movie.title}
//                         </p>

//                         <p className="text-sm text-gray-400">
//                             {movie.genre}
//                         </p>

//                         <p className="text-sm">
//                             {movie.certificate}
//                         </p>

//                         <p className="text-sm">
//                             {movie.duration} minutes
//                         </p>

//                         <p className="text-xl mt-2">
//                             {theatre.name}
//                         </p>

//                         <p className="text-sm text-gray-400">
//                             {theatre.city}
//                         </p>
//                     </div>

//                     <div className="ml-auto">
//                         <p>{show.showDate}</p>
//                         <p>{show.showTime}</p>
//                         <p>{show.showLanguage}</p>
//                         <p>{show.showFormat}</p>

//                         <p className="text-lg font-bold mt-2">
//                             ₹{ticketPrice} / ticket
//                         </p>
//                     </div>

//                 </div>


//                 {/* Seat Legend */}
//                 <div className="flex justify-center gap-8 mt-6 flex-wrap">

//                     <div className="flex items-center gap-2">
//                         <div className="w-5 h-5 bg-gray-700 rounded-sm" />
//                         <span className="text-sm">Booked</span>
//                     </div>

//                     <div className="flex items-center gap-2">
//                         <div className="w-5 h-5 bg-cyan-400 rounded-sm" />
//                         <span className="text-sm">Selected</span>
//                     </div>

//                     <div className="flex items-center gap-2">
//                         <div className="w-5 h-5 border border-gray-400 rounded-sm" />
//                         <span className="text-sm">Available</span>
//                     </div>

//                 </div>


//                 {/* Seat Layout */}
//                 <div className="border border-gray-600 mt-6 rounded-md overflow-auto p-4 space-y-3">

//                     {rows.map(row => (

//                         <div key={row} className="flex items-center">

//                             <span className="w-8 font-bold">
//                                 {row}
//                             </span>

//                             <div className="flex items-center justify-center flex-1">

//                                 {seats
//                                     .filter(seat => seat.rowNo === row)
//                                     .map(seat => {

//                                         const isBooked = seat.status === "BOOKED";
//                                         const isSelected = selected.includes(seat.seatId);

//                                         let cssClass = "border-gray-500 hover:bg-gray-700";

//                                         if (isBooked) {
//                                             cssClass = "bg-gray-700 border-gray-700 cursor-not-allowed";
//                                         }
//                                         else if (isSelected) {
//                                             cssClass = "bg-cyan-400 text-black border-cyan-400";
//                                         }

//                                         return (

//                                             <button
//                                                 key={seat.seatId}
//                                                 type="button"
//                                                 title={`${seat.rowNo}${seat.seatNo}`}
//                                                 disabled={isBooked}
//                                                 onClick={() => handleChange(seat.seatId)}
//                                                 className={`border m-1 w-7 h-7 rounded-sm text-xs ${cssClass}`}
//                                             >
//                                                 {seat.seatNo}
//                                             </button>

//                                         );

//                                     })}

//                             </div>

//                         </div>

//                     ))}

//                     {/* Screen */}
//                     <div className="w-full text-center mt-8 text-gray-400">
//                         Screen This Way
//                     </div>

//                     <div className="mx-10 h-1 bg-cyan-400 rounded-full" />

//                 </div>


//                 {/* Selection Summary */}
//                 <div className="mt-6 bg-gray-800 border border-gray-700 rounded-xl p-5">

//                     <h2 className="text-xl font-bold mb-3">
//                         Selected Seats
//                     </h2>

//                     {selected.length === 0 ? (

//                         <p className="text-gray-400">
//                             No seats selected.
//                         </p>

//                     ) : (

//                         <>
//                             <p>
//                                 {selectedSeatLabels.join(", ")}
//                             </p>

//                             <div className="flex justify-between mt-4">

//                                 <p>
//                                     {selected.length} Ticket(s)
//                                 </p>

//                                 <p className="text-xl font-bold text-cyan-400">
//                                     Total: ₹{totalAmount}
//                                 </p>

//                             </div>
//                         </>

//                     )}

//                 </div>


//                 {/* Checkout */}
//                 <div className="flex justify-center">

//                     <button
//                         type="button"
//                         onClick={handleCheckout}
//                         disabled={selected.length === 0}
//                         className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-700 disabled:text-gray-400 disabled:cursor-not-allowed px-8 py-3 rounded-xl mt-6 font-bold"
//                     >
//                         Checkout
//                     </button>

//                 </div>

//             </div>
//             </div>

//         </div>

//     );

// }

// export default SeatLayout;









import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getSeatLayout } from '../services/showService';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import {
  formatCertificate,
  formatDate,
  formatDuration,
  formatShowTime,
} from '../utils/movieFormat';
import { formatShowFormat } from '../utils/showFormat';

function formatLanguageLabel(language) {
  if (!language) return '';
  const str = String(language).trim();
  if (str === str.toUpperCase() || str.includes('_')) {
    return str
      .toLowerCase()
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
  return str;
}

function SeatLayout() {
  const { showId } = useParams();
  const { customer } = useAuth();
  const navigate = useNavigate();

  const [movie, setMovie] = useState({});
  const [theatre, setTheatre] = useState({});
  const [show, setShow] = useState({});
  const [seats, setSeats] = useState([]);
  const [selected, setSelected] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [imageError, setImageError] = useState(false);

  // Load seat layout
  useEffect(() => {
    let isMounted = true;

    async function loadLayout() {
      try {
        setLoading(true);
        setError('');
        setImageError(false);

        const layout = await getSeatLayout(showId);
        if (!isMounted) return;

        setMovie(layout?.movie || {});
        setTheatre(layout?.theatre || {});
        setShow(layout?.show || {});
        setSeats(Array.isArray(layout?.seats) ? layout.seats : []);
        setSelected([]);
      } catch (err) {
        if (!isMounted) return;
        setError(err?.message || 'Unable to load seat layout right now.');
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    if (showId) {
      loadLayout();
    } else {
      setLoading(false);
      setError('Invalid show ID.');
    }

    return () => {
      isMounted = false;
    };
  }, [showId]);

  // Select or deselect a seat
  function handleChange(seatId) {
    setSelected((prev) =>
      prev.includes(seatId)
        ? prev.filter((id) => id !== seatId)
        : [...prev, seatId]
    );
  }

  // Group seats by row (furthest row from screen at top, closest at bottom)
  const rows = useMemo(() => {
    return [...new Set(seats.map((seat) => seat.rowNo))].reverse();
  }, [seats]);

  // Selected seat labels sorted cleanly
  const selectedSeatLabels = useMemo(() => {
    return seats
      .filter((seat) => selected.includes(seat.seatId))
      .map((seat) => `${seat.rowNo}${seat.seatNo}`);
  }, [seats, selected]);

  const genreList = Array.isArray(movie?.genre)
    ? movie.genre.filter(Boolean)
    : typeof movie?.genre === 'string'
      ? movie.genre
          .split(',')
          .map((g) => g.trim())
          .filter(Boolean)
      : [];

  const ticketPrice = Number(show?.ticketPrice) || 0;
  const totalAmount = selected.length * ticketPrice;
  const formattedLanguage = formatLanguageLabel(show?.showLanguage);
  const formattedFormat = show?.showFormat
    ? formatShowFormat(show.showFormat)
    : '';

  // Checkout button
  function handleCheckout() {
    if (selected.length === 0) return;

    const checkoutData = {
      showId: Number(showId),
      selectedSeats: selected,
      selectedSeatLabels,
      movie,
      theatre,
      show,
    };

    if (!customer) {
      navigate('/login', {
        state: {
          redirectTo: '/checkout',
          checkoutData,
        },
      });
      return;
    }

    navigate('/checkout', {
      state: checkoutData,
    });
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#120724] via-[#1a0b33] to-[#0f061c] text-violet-100">
        <Header />
        <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
          <div className="flex items-center gap-5 rounded-2xl border border-violet-500/20 bg-purple-950/60 p-5">
            <div className="h-32 w-22 shrink-0 animate-pulse rounded-xl bg-violet-900/40" />
            <div className="flex-1 space-y-3">
              <div className="h-7 w-1/2 animate-pulse rounded-lg bg-violet-900/40" />
              <div className="h-5 w-1/3 animate-pulse rounded-full bg-violet-900/35" />
              <div className="h-4 w-1/4 animate-pulse rounded bg-violet-900/35" />
            </div>
          </div>

          <div className="rounded-2xl border border-violet-500/20 bg-purple-950/50 p-6 space-y-3">
            {[1, 2, 3, 4, 5].map((r) => (
              <div
                key={r}
                className="mx-auto h-8 w-full max-w-2xl animate-pulse rounded-lg bg-violet-900/35"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#120724] via-[#1a0b33] to-[#0f061c] text-violet-100">
        <Header />
        <div className="px-4 py-16 sm:px-6">
          <div
            role="alert"
            className="mx-auto max-w-xl rounded-2xl border border-rose-400/30 bg-purple-950/70 p-8 text-center shadow-xl shadow-purple-950/60"
          >
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-rose-400/30 bg-rose-950/50 text-rose-300">
              !
            </div>
            <h2 className="text-xl font-bold text-violet-50">
              Could Not Load Seat Layout
            </h2>
            <p className="mt-2 text-sm text-violet-200/80">{error}</p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="cursor-pointer rounded-lg border border-violet-400/30 bg-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-500"
              >
                Try Again
              </button>
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="cursor-pointer rounded-lg border border-violet-500/25 bg-purple-900/50 px-4 py-2 text-sm font-medium text-violet-200 transition hover:bg-purple-900/80"
              >
                Go Back
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#120724] via-[#1a0b33] to-[#0f061c] text-violet-100">
      <Header />

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        {/* Back Button */}
        <div>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-violet-500/25 bg-purple-950/60 px-3.5 py-2 text-sm font-medium text-violet-200 transition hover:border-violet-400/50 hover:bg-violet-900/40 hover:text-white"
          >
            <span aria-hidden="true">←</span>
            <span>Back</span>
          </button>
        </div>

        {/* Movie, Theatre & Show Summary Banner */}
        <section className="flex flex-col justify-between gap-5 rounded-2xl border border-violet-500/20 bg-purple-950/60 p-5 shadow-xl shadow-purple-950/50 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4 sm:items-center sm:gap-5">
            {/* Poster */}
            <div className="aspect-[2/3] w-20 shrink-0 overflow-hidden rounded-xl border border-violet-400/25 bg-purple-900/40 sm:w-24">
              {imageError || !movie?.poster ? (
                <div className="flex h-full w-full items-center justify-center bg-violet-950 p-2 text-center text-[11px] font-medium text-violet-300/70">
                  No Poster
                </div>
              ) : (
                <img
                  src={movie.poster}
                  alt={movie.title || 'Movie poster'}
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            {/* Movie & Theatre Info */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-xl font-bold tracking-tight text-violet-50 sm:text-2xl">
                  {movie?.title || 'Untitled Movie'}
                </h1>
                {movie?.certificate && (
                  <span className="rounded-md border border-violet-300/35 bg-violet-900/60 px-2 py-0.5 text-xs font-semibold tracking-wider text-violet-100">
                    {formatCertificate(movie.certificate)}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-xs text-violet-200/85">
                {movie?.duration && (
                  <span className="rounded-md border border-violet-500/20 bg-violet-950/60 px-2 py-0.5 font-medium">
                    {formatDuration(movie.duration)}
                  </span>
                )}
                {genreList.map((g) => (
                  <span
                    key={g}
                    className="rounded-full border border-violet-500/25 bg-violet-900/40 px-2.5 py-0.5 font-medium text-violet-200"
                  >
                    {g}
                  </span>
                ))}
              </div>

              {theatre?.name && (
                <div className="pt-1">
                  <p className="text-sm font-semibold text-violet-100 sm:text-base">
                    {theatre.name}
                  </p>
                  {theatre.city && (
                    <p className="text-xs text-violet-300/75">{theatre.city}</p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Show Date, Time, Format & Ticket Price */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-violet-500/15 pt-4 lg:flex-col lg:items-end lg:justify-center lg:border-t-0 lg:pt-0">
            <div className="space-y-1 lg:text-right">
              <p className="text-sm font-semibold text-violet-100">
                {show?.showDate ? formatDate(show.showDate) : ''}
                {show?.showDate && show?.showTime ? ' • ' : ''}
                <span className="text-fuchsia-300">
                  {show?.showTime ? formatShowTime(show.showTime) : ''}
                </span>
              </p>

              <div className="flex flex-wrap items-center gap-1.5 lg:justify-end">
                {formattedLanguage && (
                  <span className="rounded-md border border-violet-400/20 bg-violet-900/70 px-2 py-0.5 text-xs font-semibold text-violet-100">
                    {formattedLanguage}
                  </span>
                )}
                {formattedFormat && (
                  <span className="rounded-md border border-fuchsia-400/35 bg-fuchsia-950/55 px-2 py-0.5 text-xs font-semibold text-fuchsia-200">
                    {formattedFormat}
                  </span>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-amber-400/25 bg-amber-950/30 px-3.5 py-1.5 text-right">
              <span className="text-xs uppercase tracking-wider text-amber-200/80">
                Price{' '}
              </span>
              <span className="text-base font-bold text-amber-300">
                ₹{ticketPrice}
              </span>
              <span className="text-xs text-amber-200/75"> / ticket</span>
            </div>
          </div>
        </section>

        {/* Seat Legend & Auditorium Canvas */}
        <section className="rounded-2xl border border-violet-500/20 bg-purple-950/60 p-4 shadow-xl shadow-purple-950/50 sm:p-6">
          {/* Seat Legend */}
          <div className="mb-6 flex flex-wrap items-center justify-center gap-6 border-b border-violet-500/15 pb-4 sm:gap-8">
            <div className="flex items-center gap-2">
              <span className="h-5 w-5 rounded-md border border-violet-400/45 bg-violet-950/70" />
              <span className="text-xs font-medium text-violet-200 sm:text-sm">
                Available
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="h-5 w-5 rounded-md border border-fuchsia-300 bg-gradient-to-b from-violet-500 to-fuchsia-600 shadow-sm shadow-fuchsia-500/40" />
              <span className="text-xs font-medium text-violet-200 sm:text-sm">
                Selected
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="h-5 w-5 rounded-md border border-violet-900/60 bg-violet-950/30 opacity-45" />
              <span className="text-xs font-medium text-violet-300/70 sm:text-sm">
                Booked
              </span>
            </div>
          </div>

          {/* Scrollable Seat Grid */}
          {rows.length === 0 ? (
            <div className="py-12 text-center text-sm text-violet-300/75">
              No seat map configured for this show.
            </div>
          ) : (
            <div className="overflow-x-auto pb-2">
              <div className="mx-auto min-w-max space-y-2.5 px-2">
                {rows.map((row) => (
                  <div key={row} className="flex items-center gap-3">
                    <span className="w-7 shrink-0 text-center text-xs font-bold tracking-wider text-violet-300/80 sm:text-sm">
                      {row}
                    </span>

                    <div className="flex flex-1 items-center justify-center gap-1.5 sm:gap-2">
                      {seats
                        .filter((seat) => seat.rowNo === row)
                        .map((seat) => {
                          const isBooked = seat.status === 'BOOKED';
                          const isSelected = selected.includes(seat.seatId);

                          let seatStyle =
                            'cursor-pointer border-violet-400/45 bg-violet-950/70 text-violet-100 hover:-translate-y-0.5 hover:border-fuchsia-300/70 hover:bg-violet-800/70 hover:text-white';

                          if (isBooked) {
                            seatStyle =
                              'cursor-not-allowed border-violet-900/50 bg-violet-950/30 text-violet-500/40 opacity-45';
                          } else if (isSelected) {
                            seatStyle =
                              'cursor-pointer border-fuchsia-300 bg-gradient-to-b from-violet-500 to-fuchsia-600 font-bold text-white shadow-md shadow-fuchsia-700/40 scale-105';
                          }

                          return (
                            <button
                              key={seat.seatId}
                              type="button"
                              aria-label={`Row ${seat.rowNo} Seat ${seat.seatNo}${isBooked ? ' (Booked)' : isSelected ? ' (Selected)' : ''}`}
                              aria-pressed={isSelected}
                              title={`${seat.rowNo}${seat.seatNo}`}
                              disabled={isBooked}
                              onClick={() => handleChange(seat.seatId)}
                              className={`flex h-7 w-7 items-center justify-center rounded-md border text-[11px] font-medium transition-all duration-150 sm:h-8 sm:w-8 sm:text-xs ${seatStyle}`}
                            >
                              {seat.seatNo}
                            </button>
                          );
                        })}
                    </div>

                    {/* Right row label for visual symmetry on wide screens */}
                    <span className="hidden w-7 shrink-0 text-center text-xs font-bold tracking-wider text-violet-300/50 sm:inline-block sm:text-sm">
                      {row}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Curved Screen Indicator */}
          <div className="mx-auto mt-10 max-w-xl px-4 text-center">
            <div className="mx-auto h-2 w-full rounded-full bg-gradient-to-r from-transparent via-fuchsia-400 to-transparent shadow-[0_6px_24px_rgba(217,70,239,0.55)]" />
            <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-violet-300/75">
              Screen This Way
            </p>
          </div>
        </section>

        {/* Selection Summary & Checkout Bar */}
        <section className="flex flex-col justify-between gap-4 rounded-2xl border border-violet-500/25 bg-purple-950/75 p-5 shadow-xl shadow-purple-950/60 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-violet-300/80">
              Selected Seats ({selected.length})
            </h2>

            {selected.length === 0 ? (
              <p className="text-sm text-violet-300/70">
                Tap available seats above to select them.
              </p>
            ) : (
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {selectedSeatLabels.map((label) => (
                  <span
                    key={label}
                    className="rounded-md border border-fuchsia-400/35 bg-violet-900/60 px-2.5 py-0.5 text-xs font-bold text-fuchsia-200"
                  >
                    {label}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-5 border-t border-violet-500/15 pt-4 sm:justify-end sm:border-t-0 sm:pt-0">
            <div className="sm:text-right">
              <p className="text-xs text-violet-300/75">
                {selected.length} {selected.length === 1 ? 'Ticket' : 'Tickets'}
              </p>
              <p className="text-xl font-bold text-amber-300 sm:text-2xl">
                ₹{totalAmount}
              </p>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              disabled={selected.length === 0}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-xl border border-fuchsia-300/40 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-7 py-3 text-sm font-bold tracking-wide text-white shadow-lg shadow-fuchsia-900/45 transition-all duration-200 hover:scale-[1.02] hover:from-violet-500 hover:via-purple-500 hover:to-fuchsia-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:border-violet-800/40 disabled:bg-none disabled:bg-violet-950/50 disabled:text-violet-400/40 disabled:shadow-none disabled:hover:scale-100"
            >
              Proceed to Checkout
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default SeatLayout;
