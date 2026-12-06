
// import React, { useEffect, useState } from 'react'
// import { getShowsByMovie, getShowsByTheatre } from '../services/showService'
// import { useParams } from 'react-router-dom'
// import { getMovieDetails } from '../services/movieService'
// import { getTheatreDetails, getTheatresByCity } from '../services/theatreService'
// import ShowPill from '../components/ShowPill'
// import Header from '../components/Header'

// function ShowsByTheatre() {
//     const { theatreId } = useParams()
//     const [theatre, setTheatre] = useState({})
//     const [shows, setShows] = useState([])
//     const [date, setDate] = useState("")
//     const [imageError, setImageError] = useState(false);

//     useEffect(() => {

//         async function loadTheatreDetails(theatreId) {
//             const tht = await getTheatreDetails(theatreId)
//             setTheatre(tht)
//         }

//         loadTheatreDetails(theatreId)

//     }, [theatreId])

//     useEffect (() => {
//         async function loadShows(theatreId, date) {
//             const shws = await getShowsByTheatre(theatreId, date)
//             setShows(shws)
//         }

//         loadShows(theatreId, date)
//     }, [theatreId, date])

//     return (
//         <div className='bg-gray-950 min-h-screen text-white p-5'>
//           <Header />
//             <div className='bg-red-900'>
//                 <div className='bg-pink-800 p-3'>
//                     <p className='text-2xl'> {theatre.name} </p>
//                     <p> {theatre.buildingName} </p>
//                     <p> {theatre.street} </p>
//                     <p> {theatre.area} </p>
//                     <p> {theatre.city} </p>
//                     <p> {theatre.state} </p>
//                     <p> {theatre.pincode} </p>
//                 </div>
//             </div>
//             <div>
//                 {/* dates boxes to select from and default should be today */}
//             </div>
//             <div className='bg-gray-800 p-5'>
//                 {shows.map((movieShow) => (
//                     <div key={movieShow.movieId} className='bg-gray-900 border-2 rounded-lg p-3'>
//                         <div className='grid grid-cols-3'>
//                           <div>
//                             <img className='h-20' src={movieShow.poster} />
//                           </div>
//                           <div className='text-xl p-2'> {movieShow.title} </div>
//                           <div className='text-sm'>
//                             <p> {movieShow.genre} </p>
//                             <p> {movieShow.certificate} </p>
//                             <p> {movieShow.duration} </p>
//                           </div>

//                         </div>
//                         <div className='grid grid-cols-6 gap-5'>
//                             {movieShow.shows.map((show) => (
//                                 <ShowPill show={show} />
//                             ))}
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     )
// }

// export default ShowsByTheatre


































import React, { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getShowsByTheatre } from '../services/showService';
import { getTheatreDetails } from '../services/theatreService';
import ShowPill from '../components/ShowPill';
import Header from '../components/Header';
import { formatCertificate, formatDuration } from '../utils/movieFormat';

// Formats a local Date object to YYYY-MM-DD without UTC timezone shift
function toLocalISODate(dateObj) {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Generates the next `count` days starting from today
function getUpcomingDates(count = 7) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return Array.from({ length: count }, (_, idx) => {
    const d = new Date(today);
    d.setDate(today.getDate() + idx);

    return {
      iso: toLocalISODate(d),
      dayLabel:
        idx === 0
          ? 'TODAY'
          : idx === 1
            ? 'TOM'
            : d.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase(),
      dateNum: String(d.getDate()).padStart(2, '0'),
      monthLabel: d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
    };
  });
}

function ShowsByTheatre() {
  const { theatreId } = useParams();
  const navigate = useNavigate();

  const dateOptions = useMemo(() => getUpcomingDates(7), []);
  const [date, setDate] = useState(() => toLocalISODate(new Date()));

  const [theatre, setTheatre] = useState(null);
  const [theatreLoading, setTheatreLoading] = useState(true);
  const [theatreError, setTheatreError] = useState('');

  const [shows, setShows] = useState([]);
  const [showsLoading, setShowsLoading] = useState(true);
  const [showsError, setShowsError] = useState('');
  const [failedPosters, setFailedPosters] = useState({});

  useEffect(() => {
    let isMounted = true;

    async function loadTheatreDetails() {
      setTheatreLoading(true);
      setTheatreError('');

      try {
        const tht = await getTheatreDetails(theatreId);
        if (!isMounted) return;

        if (!tht) {
          setTheatreError('Theatre details could not be found.');
          setTheatre(null);
        } else {
          setTheatre(tht);
        }
      } catch (err) {
        if (!isMounted) return;
        setTheatreError(err?.message || 'Unable to load theatre details.');
        setTheatre(null);
      } finally {
        if (isMounted) setTheatreLoading(false);
      }
    }

    if (theatreId) {
      loadTheatreDetails();
    } else {
      setTheatreLoading(false);
      setTheatreError('Invalid theatre ID.');
    }

    return () => {
      isMounted = false;
    };
  }, [theatreId]);

  useEffect(() => {
    let isMounted = true;

    async function loadShows() {
      setShowsLoading(true);
      setShowsError('');

      try {
        const shws = await getShowsByTheatre(theatreId, date);
        if (!isMounted) return;
        setShows(Array.isArray(shws) ? shws : []);
      } catch (err) {
        if (!isMounted) return;
        setShowsError(err?.message || 'Failed to load showtimes.');
        setShows([]);
      } finally {
        if (isMounted) setShowsLoading(false);
      }
    }

    if (theatreId && date) {
      loadShows();
    }

    return () => {
      isMounted = false;
    };
  }, [theatreId, date]);

  const formatAddress = (tht) => {
    if (!tht) return { line1: '', line2: '' };
    const line1 = [tht.buildingName, tht.street, tht.area]
      .filter(Boolean)
      .join(', ');
    const line2 = [tht.city, tht.state, tht.pincode ?? tht.pinCode]
      .filter(Boolean)
      .join(', ');
    return { line1, line2 };
  };

  const normalizeGenres = (genre) => {
    if (Array.isArray(genre)) return genre.filter(Boolean);
    if (typeof genre === 'string') {
      return genre
        .split(',')
        .map((g) => g.trim())
        .filter(Boolean);
    }
    return [];
  };

  const handlePosterError = (key) => {
    setFailedPosters((prev) => ({ ...prev, [key]: true }));
  };

  const { line1, line2 } = formatAddress(theatre);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#120724] via-[#1a0b33] to-[#0f061c] text-violet-100">
      <Header />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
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

        {/* Theatre Header Card */}
        {theatreLoading ? (
          <div className="rounded-2xl border border-violet-500/20 bg-purple-950/60 p-6">
            <div className="h-8 w-64 animate-pulse rounded-lg bg-violet-900/45" />
            <div className="mt-3 h-4 w-80 animate-pulse rounded-lg bg-violet-900/35" />
          </div>
        ) : theatreError || !theatre ? (
          <div
            role="alert"
            className="rounded-2xl border border-rose-400/30 bg-purple-950/70 p-5 text-sm text-rose-200"
          >
            {theatreError || 'Theatre information unavailable.'}
          </div>
        ) : (
          <section className="rounded-2xl border border-violet-500/20 bg-purple-950/60 p-6 shadow-xl shadow-purple-950/50">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-2xl font-bold tracking-tight text-violet-50 sm:text-3xl">
                    {theatre.name}
                  </h1>
                  {theatre.city && (
                    <span className="rounded-full border border-violet-400/35 bg-violet-900/55 px-3 py-0.5 text-xs font-semibold text-violet-200">
                      {theatre.city}
                    </span>
                  )}
                </div>

                {(line1 || line2) && (
                  <div className="mt-2 space-y-0.5 text-sm text-violet-200/80">
                    {line1 && <p>{line1}</p>}
                    {line2 && (
                      <p className="text-xs text-violet-300/70">{line2}</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Date Selector Strip (Default: Today) */}
        <section
          aria-label="Select show date"
          className="rounded-2xl border border-violet-500/20 bg-purple-950/55 p-4 shadow-lg shadow-purple-950/40"
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-violet-300/80">
              Select Date
            </h2>
            <span className="text-xs text-violet-300/70">{date}</span>
          </div>

          <div className="flex gap-2.5 overflow-x-auto pb-1">
            {dateOptions.map((item) => {
              const isSelected = date === item.iso;

              return (
                <button
                  key={item.iso}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setDate(item.iso)}
                  className={`flex min-w-[72px] shrink-0 cursor-pointer flex-col items-center rounded-xl border px-3.5 py-2.5 transition-all duration-200 ${
                    isSelected
                      ? 'border-fuchsia-300/50 bg-gradient-to-b from-violet-600 to-purple-700 text-white shadow-md shadow-violet-800/45'
                      : 'border-violet-500/20 bg-violet-950/50 text-violet-200/80 hover:border-violet-400/45 hover:bg-violet-900/45 hover:text-white'
                  }`}
                >
                  <span
                    className={`text-[10px] font-bold tracking-wider ${
                      isSelected ? 'text-fuchsia-200' : 'text-violet-300/70'
                    }`}
                  >
                    {item.dayLabel}
                  </span>
                  <span className="mt-0.5 text-lg font-bold leading-tight">
                    {item.dateNum}
                  </span>
                  <span
                    className={`text-[11px] font-medium ${
                      isSelected ? 'text-violet-100' : 'text-violet-300/70'
                    }`}
                  >
                    {item.monthLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Movies & Showtimes List */}
        <section aria-label="Movies playing at this theatre" className="space-y-5">
          {showsLoading ? (
            <div className="space-y-4">
              {[1, 2].map((skeleton) => (
                <div
                  key={skeleton}
                  className="rounded-2xl border border-violet-500/20 bg-purple-950/50 p-5"
                >
                  <div className="mb-4 flex items-center gap-4">
                    <div className="h-24 w-16 animate-pulse rounded-xl bg-violet-900/45" />
                    <div className="space-y-2.5">
                      <div className="h-6 w-48 animate-pulse rounded-lg bg-violet-900/45" />
                      <div className="h-4 w-32 animate-pulse rounded-full bg-violet-900/35" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6">
                    {[1, 2, 3, 4].map((slot) => (
                      <div
                        key={slot}
                        className="h-16 animate-pulse rounded-xl bg-violet-900/35"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : showsError ? (
            <div
              role="alert"
              className="rounded-2xl border border-rose-400/30 bg-purple-950/65 p-6 text-center"
            >
              <p className="text-sm font-medium text-rose-200">{showsError}</p>
              <button
                type="button"
                onClick={() => setDate((prev) => prev)}
                className="mt-3 cursor-pointer rounded-lg border border-violet-400/30 bg-violet-600 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-violet-500"
              >
                Retry
              </button>
            </div>
          ) : shows.length === 0 ? (
            <div className="rounded-2xl border border-violet-500/20 bg-purple-950/55 p-10 text-center">
              <p className="text-base font-semibold text-violet-100">
                No shows scheduled on this date
              </p>
              <p className="mt-1 text-sm text-violet-300/75">
                Select another date above to check upcoming movies at this theatre.
              </p>
            </div>
          ) : (
            shows.map((movieShow, mIndex) => {
              const posterKey = movieShow.movieId ?? mIndex;
              const genres = normalizeGenres(movieShow.genre);
              const showList = Array.isArray(movieShow.shows)
                ? movieShow.shows
                : [];

              return (
                <article
                  key={posterKey}
                  className="rounded-2xl border border-violet-500/20 bg-purple-950/60 p-5 shadow-lg shadow-purple-950/40 transition-colors hover:border-violet-400/35"
                >
                  {/* Movie Info Header */}
                  <div className="mb-4 flex flex-col gap-4 border-b border-violet-500/15 pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                      {/* 2:3 Poster Thumbnail */}
                      <div className="aspect-[2/3] w-16 shrink-0 overflow-hidden rounded-xl border border-violet-400/25 bg-purple-900/40 sm:w-20">
                        {failedPosters[posterKey] || !movieShow.poster ? (
                          <div className="flex h-full w-full items-center justify-center bg-violet-950 p-1 text-center text-[10px] font-medium text-violet-300/70">
                            No Poster
                          </div>
                        ) : (
                          <img
                            src={movieShow.poster}
                            alt={movieShow.title || 'Movie poster'}
                            onError={() => handlePosterError(posterKey)}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>

                      {/* Title, Certificate, Duration & Genres */}
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          {movieShow.movieId ? (
                            <Link
                              to={`/movies/${movieShow.movieId}`}
                              className="text-lg font-bold text-violet-50 transition-colors hover:text-violet-300 sm:text-xl"
                            >
                              {movieShow.title}
                            </Link>
                          ) : (
                            <h3 className="text-lg font-bold text-violet-50 sm:text-xl">
                              {movieShow.title}
                            </h3>
                          )}

                          {movieShow.certificate && (
                            <span className="rounded-md border border-violet-300/35 bg-violet-900/60 px-2 py-0.5 text-xs font-semibold tracking-wider text-violet-100">
                              {formatCertificate(movieShow.certificate)}
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-xs text-violet-200/80">
                          {movieShow.duration && (
                            <span className="rounded-lg border border-violet-500/20 bg-violet-950/60 px-2.5 py-0.5 font-medium">
                              {formatDuration(movieShow.duration)}
                            </span>
                          )}

                          {genres.map((g) => (
                            <span
                              key={g}
                              className="rounded-full border border-violet-500/30 bg-violet-900/40 px-2.5 py-0.5 font-medium text-violet-200"
                            >
                              {g}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <span className="self-start rounded-full border border-violet-500/25 bg-violet-900/40 px-3 py-1 text-xs font-medium text-violet-200 sm:self-center">
                      {showList.length}{' '}
                      {showList.length === 1 ? 'Show' : 'Shows'}
                    </span>
                  </div>

                  {/* Showtime Pills Grid */}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                    {showList.map((show, sIndex) => (
                      <ShowPill
                        key={show.showId ?? show.id ?? `${show.showTime}-${sIndex}`}
                        show={show}
                      />
                    ))}
                  </div>
                </article>
              );
            })
          )}
        </section>
      </main>
    </div>
  );
}

export default ShowsByTheatre;