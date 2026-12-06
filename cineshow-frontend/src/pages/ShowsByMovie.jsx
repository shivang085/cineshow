
// import React, { useEffect, useState } from 'react'
// import { getShowsByMovie } from '../services/showService'
// import { useParams } from 'react-router-dom'
// import { getMovieDetails } from '../services/movieService'

// function ShowsByMovie() {
//     const { movieId } = useParams()
//     const [movie, setMovie] = useState({})
//     const [shows, setShows] = useState([])
//     const [date, setDate] = useState("2026-12-02")
//     const [imageError, setImageError] = useState(false);

//     useEffect(() => {

//         async function loadMovieDetails(movieId) {
//             const mov = await getMovieDetails(movieId)
//             setMovie(mov)
//         }

//         loadMovieDetails(movieId)

//     }, [movieId])

//     useEffect (() => {
//         async function loadShows(movieId, date) {
//             const shws = await getShowsByMovie(movieId, date)
//             setShows(shws)
//         }

//         loadShows(movieId, date)
//     }, [movieId, date])


//     return (
//         <div className='bg-gray-950 min-h-screen text-white p-5'>
//             <div className='bg-red-900 grid grid-cols-4 '>
//                 <div className='bg-green-800 h-40 p-3 flex items-center justify-center'>
//                     <img className='w-full h-full aspect-[2/3] object-contain' src={movie.poster} />
//                 </div>
//                 <div className='bg-pink-800 p-3'>
//                     <p className='text-2xl'> {movie.title} </p>
//                     <p> {movie.certificate} </p>
//                     <p> {movie.genre} </p>
//                     <p> {movie.duration} </p>
//                 </div>
//             </div>
//             <div>
//                 {/* dates boxes to select from and default should be today */}
//             </div>
//             <div className='bg-gray-800 p-5'>
//                 {shows.map((theatreShow) => (
//                     <div className='bg-gray-900 border-2 rounded-lg p-3'>
//                         <p className='text-xl p-2'> {theatreShow.theatreName} </p>
//                         <div className='grid grid-cols-6 gap-5'>
//                             {theatreShow.shows.map((show) => (
//                                 <div className='flex-col justify-center items-center border-1 rounded-lg'>
//                                     <p className='text-lg text-center'>{show.showTime}</p>
//                                     <div className='grid grid-cols-2'>
//                                         <div className='text-sm text-center'>
//                                             {show.showLanguage}
//                                         </div>
//                                         <div className='text-sm text-center'>
//                                             {show.showFormat}
//                                         </div>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     )
// }

// export default ShowsByMovie









import React, { useEffect, useMemo, useState } from 'react';
import { getShowsByMovie } from '../services/showService';
import { getMovieDetails } from '../services/movieService';
import { useParams, useNavigate } from 'react-router-dom';
import { formatCertificate, formatDuration } from '../utils/movieFormat';
import ShowPill from '../components/ShowPill';
import Header from '../components/Header';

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

function ShowsByMovie() {
  const { movieId } = useParams();
  const navigate = useNavigate();

  const dateOptions = useMemo(() => getUpcomingDates(7), []);
  const [date, setDate] = useState(() => toLocalISODate(new Date()));

  const [movie, setMovie] = useState(null);
  const [movieLoading, setMovieLoading] = useState(true);
  const [movieError, setMovieError] = useState('');
  const [imageError, setImageError] = useState(false);

  const [shows, setShows] = useState([]);
  const [showsLoading, setShowsLoading] = useState(true);
  const [showsError, setShowsError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadMovieDetails() {
      setMovieLoading(true);
      setMovieError('');
      setImageError(false);

      try {
        const mov = await getMovieDetails(movieId);
        if (!isMounted) return;

        if (!mov) {
          setMovieError('Movie details could not be found.');
          setMovie(null);
        } else {
          setMovie(mov);
        }
      } catch (err) {
        if (!isMounted) return;
        setMovieError(err?.message || 'Unable to load movie details.');
        setMovie(null);
      } finally {
        if (isMounted) setMovieLoading(false);
      }
    }

    if (movieId) {
      loadMovieDetails();
    } else {
      setMovieLoading(false);
      setMovieError('Invalid movie ID.');
    }

    return () => {
      isMounted = false;
    };
  }, [movieId]);

  useEffect(() => {
    let isMounted = true;

    async function loadShows() {
      setShowsLoading(true);
      setShowsError('');

      try {
        const shws = await getShowsByMovie(movieId, date);
        if (!isMounted) return;
        setShows(Array.isArray(shws) ? shws : []);
      } catch (err) {
        if (!isMounted) return;
        setShowsError(err?.message || 'Failed to fetch showtimes.');
        setShows([]);
      } finally {
        if (isMounted) setShowsLoading(false);
      }
    }

    if (movieId && date) {
      loadShows();
    }

    return () => {
      isMounted = false;
    };
  }, [movieId, date]);

  const genreList = Array.isArray(movie?.genre)
    ? movie.genre.filter(Boolean)
    : typeof movie?.genre === 'string'
      ? movie.genre
          .split(',')
          .map((g) => g.trim())
          .filter(Boolean)
      : [];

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

        {/* Movie Summary Banner */}
        {movieLoading ? (
          <div className="flex items-center gap-5 rounded-2xl border border-violet-500/20 bg-purple-950/60 p-5">
            <div className="h-32 w-22 shrink-0 animate-pulse rounded-xl bg-violet-900/40" />
            <div className="flex-1 space-y-3">
              <div className="h-7 w-1/2 animate-pulse rounded-lg bg-violet-900/40" />
              <div className="h-5 w-1/3 animate-pulse rounded-full bg-violet-900/35" />
            </div>
          </div>
        ) : movieError || !movie ? (
          <div className="rounded-2xl border border-rose-400/30 bg-purple-950/70 p-5 text-sm text-rose-200">
            {movieError || 'Movie information unavailable.'}
          </div>
        ) : (
          <section className="flex flex-col gap-5 rounded-2xl border border-violet-500/20 bg-purple-950/60 p-5 shadow-xl shadow-purple-950/50 sm:flex-row sm:items-center">
            {/* Compact 2:3 Poster */}
            <div className="aspect-[2/3] w-24 shrink-0 overflow-hidden rounded-xl border border-violet-400/25 bg-purple-900/40 sm:w-28">
              {imageError || !movie.poster ? (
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

            {/* Movie Title & Quick Metadata */}
            <div className="flex-1 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-bold tracking-tight text-violet-50 sm:text-3xl">
                  {movie.title || 'Untitled Movie'}
                </h1>

                {movie.certificate && (
                  <span className="rounded-md border border-violet-300/35 bg-violet-900/60 px-2.5 py-0.5 text-xs font-semibold tracking-wider text-violet-100">
                    {formatCertificate(movie.certificate)}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs text-violet-200/85 sm:text-sm">
                {movie.duration && (
                  <span className="rounded-lg border border-violet-500/20 bg-violet-950/60 px-2.5 py-1 font-medium">
                    {formatDuration(movie.duration)}
                  </span>
                )}

                {genreList.map((g) => (
                  <span
                    key={g}
                    className="rounded-full border border-violet-500/30 bg-violet-900/40 px-3 py-1 text-xs font-medium text-violet-200"
                  >
                    {g}
                  </span>
                ))}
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

        {/* Theatres & Showtimes List */}
        <section aria-label="Available theatres and showtimes" className="space-y-4">
          {showsLoading ? (
            <div className="space-y-4">
              {[1, 2].map((skeleton) => (
                <div
                  key={skeleton}
                  className="rounded-2xl border border-violet-500/20 bg-purple-950/50 p-5"
                >
                  <div className="mb-4 h-6 w-56 animate-pulse rounded-lg bg-violet-900/45" />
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
                No shows available on this date
              </p>
              <p className="mt-1 text-sm text-violet-300/75">
                Try selecting another date above to check upcoming schedules.
              </p>
            </div>
          ) : (
            shows.map((theatreShow, tIndex) => (
              <div
                key={theatreShow.theatreId ?? theatreShow.theatreName ?? tIndex}
                className="rounded-2xl border border-violet-500/20 bg-purple-950/60 p-5 shadow-lg shadow-purple-950/40 transition-colors hover:border-violet-400/35"
              >
                {/* Theatre Header */}
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-violet-500/15 pb-3">
                  <div>
                    <h3 className="text-lg font-bold text-violet-50">
                      {theatreShow.theatreName}
                    </h3>
                    {theatreShow.location && (
                      <p className="text-xs text-violet-300/75">
                        {theatreShow.location}
                      </p>
                    )}
                  </div>
                  <span className="rounded-full border border-violet-500/25 bg-violet-900/40 px-3 py-0.5 text-xs font-medium text-violet-200">
                    {theatreShow.shows?.length || 0}{' '}
                    {theatreShow.shows?.length === 1 ? 'Show' : 'Shows'}
                  </span>
                </div>

                {/* Showtime Pills Grid */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                  {(theatreShow.shows || []).map((show, sIndex) => (
                    <ShowPill key={show.showId ?? sIndex} show={show} />
                  ))}
                </div>
              </div>
            ))
          )}
        </section>
      </div>
    </div>
  );
}

export default ShowsByMovie;