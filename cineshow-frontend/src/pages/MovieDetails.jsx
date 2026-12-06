
// import React, { useEffect, useState } from 'react'
// import { getMovieDetails } from '../services/movieService'
// import { useParams } from 'react-router-dom'

// function MovieDetails() {
//     const { movieId } = useParams()
//     const [movie, setMovie] = useState({})
//     const [imageError, setImageError] = useState(false);

//     useEffect(() => {

//         async function loadMovieDetails(movieId) {
//             const mov = await getMovieDetails(movieId)
//             setMovie(mov)
//         }

//         loadMovieDetails(movieId)

//     }, [movieId])
    


//     return (
//         <div>
//             <div className='grid grid-cols-3 p-5 '>
//                 <div className='col-span-1 items-center p-5 h-10'>
//                     {imageError || !movie.poster ? (

//                         <div className="w-full aspect-[2/3] bg-gray-700 flex items-center justify-center">
//                             <span className="text-gray-400">
//                                 No Poster Available
//                             </span>
//                         </div>

//                     ) : (

//                         <img
//                             src={movie.poster}
//                             alt={movie.title}
//                             onError={() => setImageError(true)}
//                             className="w-full aspect-[2/3] object-cover"
//                         />

//                     )}
//                 </div>
//                 <div className='col-span-2 p-5'>
//                     <h2>{movie.title}</h2>
//                     <p>{movie.genre}</p>
//                     <p>{movie.language}</p>
//                     <p>{movie.duration}</p>
//                     <p>IMDb : {movie.imdbRating} </p>
//                     <p>Release : {movie.releaseDate}</p>
//                     <p> {movie.certificate} </p>
//                     <p> Director : {movie.director} </p>
//                     <p> {movie.description} </p>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default MovieDetails



















import React, { useEffect, useState } from 'react';
import { getMovieDetails, getMovieCast } from '../services/movieService';
import { useParams, useNavigate } from 'react-router-dom';
import { formatCertificate, formatDate, formatDuration } from '../utils/movieFormat';
import Header from '../components/Header';

function MovieDetails() {
  const { movieId } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [castError, setCastError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadMovieAndCast() {
      setLoading(true);
      setFetchError(null);
      setCastError(null);
      setCast([]);
      setImageError(false);

      try {
        const mov = await getMovieDetails(movieId);
        if (!isMounted) return;

        if (!mov) {
          setFetchError('Movie details could not be found.');
          setMovie(null);
          setLoading(false);
          return;
        }

        setMovie(mov);
        setLoading(false);

        // Fetch cast separately so a cast failure doesn't block movie details
        try {
          const castData = await getMovieCast(movieId);
          if (!isMounted) return;
          setCast(Array.isArray(castData) ? castData : []);
        } catch (cErr) {
          if (!isMounted) return;
          setCastError(cErr?.message || 'Unable to load cast information.');
        }
      } catch (err) {
        if (!isMounted) return;
        setFetchError(
          err?.message || 'Unable to load movie details right now.'
        );
        setMovie(null);
        setLoading(false);
      }
    }

    if (movieId) {
      loadMovieAndCast();
    } else {
      setLoading(false);
      setFetchError('Invalid movie ID.');
    }

    return () => {
      isMounted = false;
    };
  }, [movieId]);

  const handleBookTickets = () => {
    const targetId = movie?.movieId ?? movieId;
    navigate(`/shows/movie/${targetId}`);
  };

  // Normalize genre whether it comes as an array or comma-separated string
  const genreList = Array.isArray(movie?.genre)
    ? movie.genre.filter(Boolean)
    : typeof movie?.genre === 'string'
      ? movie.genre
          .split(',')
          .map((g) => g.trim())
          .filter(Boolean)
      : [];

  const actorNames = cast
    .map((item) => (typeof item === 'string' ? item : item?.actor))
    .filter(Boolean);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#120724] via-[#1a0b33] to-[#0f061c] text-violet-100">
        <Header />
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="grid grid-cols-1 gap-8 rounded-2xl border border-violet-500/20 bg-purple-950/50 p-6 md:grid-cols-12 md:p-8">
            <div className="md:col-span-4">
              <div className="aspect-[2/3] w-full animate-pulse rounded-xl bg-violet-900/40" />
            </div>
            <div className="flex flex-col justify-center space-y-4 md:col-span-8">
              <div className="h-9 w-2/3 animate-pulse rounded-lg bg-violet-900/40" />
              <div className="flex gap-2">
                <div className="h-6 w-20 animate-pulse rounded-full bg-violet-900/40" />
                <div className="h-6 w-24 animate-pulse rounded-full bg-violet-900/40" />
              </div>
              <div className="h-12 w-48 animate-pulse rounded-xl bg-violet-800/45" />
              <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3">
                <div className="h-16 animate-pulse rounded-xl bg-violet-900/35" />
                <div className="h-16 animate-pulse rounded-xl bg-violet-900/35" />
                <div className="h-16 animate-pulse rounded-xl bg-violet-900/35" />
              </div>
              <div className="h-24 w-full animate-pulse rounded-xl bg-violet-900/35" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (fetchError || !movie) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#120724] via-[#1a0b33] to-[#0f061c] text-violet-100">
        <Header />
        <div className="px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-xl rounded-2xl border border-rose-400/30 bg-purple-950/70 p-8 text-center shadow-xl shadow-purple-950/60">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-rose-400/30 bg-rose-950/50 text-rose-300">
              !
            </div>
            <h2 className="text-xl font-bold text-violet-50">
              Could Not Load Movie
            </h2>
            <p className="mt-2 text-sm text-violet-200/80">
              {fetchError || 'This movie is currently unavailable.'}
            </p>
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

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
        {/* Back Navigation */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-violet-500/25 bg-purple-950/60 px-3.5 py-2 text-sm font-medium text-violet-200 transition hover:border-violet-400/50 hover:bg-violet-900/40 hover:text-white"
        >
          <span aria-hidden="true">←</span>
          <span>Back</span>
        </button>

        {/* Main Details Card */}
        <div className="grid grid-cols-1 gap-8 rounded-2xl border border-violet-500/20 bg-purple-950/60 p-5 shadow-2xl shadow-purple-950/60 sm:p-7 md:grid-cols-12 lg:gap-10 lg:p-8">
          {/* Poster Column */}
          <div className="md:col-span-4">
            <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl border border-violet-400/25 bg-purple-900/40 shadow-lg">
              {imageError || !movie.poster ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-purple-950 via-violet-950 to-indigo-950 p-6 text-center">
                  <span className="rounded-md border border-violet-400/30 bg-violet-900/50 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-violet-200">
                    No Poster
                  </span>
                  <p className="text-xs text-violet-300/70">
                    Poster image unavailable
                  </p>
                </div>
              ) : (
                <img
                  src={movie.poster}
                  alt={movie.title || 'Movie poster'}
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              )}

              {/* Top-Left Certificate Badge */}
              {movie.certificate && (
                <span className="absolute left-3 top-3 rounded-md border border-violet-300/30 bg-purple-950/80 px-2.5 py-0.5 text-xs font-semibold tracking-wider text-violet-100 backdrop-blur-md">
                  {formatCertificate(movie.certificate)}
                </span>
              )}

              {/* Top-Right IMDb Badge */}
              {movie.imdbRating != null && movie.imdbRating !== '' && (
                <div className="absolute right-3 top-3 flex items-center gap-1 rounded-md border border-violet-400/30 bg-violet-950/80 px-2.5 py-0.5 text-xs font-bold text-amber-300 backdrop-blur-md">
                  <svg
                    aria-hidden="true"
                    className="h-3.5 w-3.5 fill-amber-400"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span>{movie.imdbRating}</span>
                </div>
              )}
            </div>
          </div>

          {/* Info Column */}
          <div className="flex flex-col justify-between gap-6 md:col-span-8">
            <div className="space-y-5">
              {/* Title, Genres & Prominent Book Tickets CTA */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-violet-50 sm:text-3xl lg:text-4xl">
                    {movie.title || 'Untitled Movie'}
                  </h1>

                  {genreList.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {genreList.map((g) => (
                        <span
                          key={g}
                          className="rounded-full border border-violet-500/30 bg-violet-900/45 px-3 py-1 text-xs font-medium text-violet-200"
                        >
                          {g}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleBookTickets}
                  className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-fuchsia-300/40 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-6 py-3 text-sm font-bold tracking-wide text-white shadow-lg shadow-fuchsia-900/45 transition-all duration-200 hover:scale-[1.02] hover:from-violet-500 hover:via-purple-500 hover:to-fuchsia-500 hover:shadow-violet-600/50 active:scale-[0.98]"
                >
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
                    />
                  </svg>
                  <span>Book Tickets</span>
                </button>
              </div>

              {/* Metadata Grid */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3.5">
                  <p className="text-xs font-medium uppercase tracking-wider text-violet-300/70">
                    Language
                  </p>
                  <p className="mt-1 text-sm font-semibold text-violet-50">
                    {movie.language || 'N/A'}
                  </p>
                </div>

                <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3.5">
                  <p className="text-xs font-medium uppercase tracking-wider text-violet-300/70">
                    Duration
                  </p>
                  <p className="mt-1 text-sm font-semibold text-violet-50">
                    {movie.duration ? `${formatDuration(movie.duration)}` : 'N/A'}
                  </p>
                </div>

                <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3.5">
                  <p className="text-xs font-medium uppercase tracking-wider text-violet-300/70">
                    Release Date
                  </p>
                  <p className="mt-1 text-sm font-semibold text-violet-50">
                    {movie.releaseDate ? formatDate(movie.releaseDate) : 'TBA'}
                  </p>
                </div>

                <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3.5">
                  <p className="text-xs font-medium uppercase tracking-wider text-violet-300/70">
                    IMDb Rating
                  </p>
                  <p className="mt-1 text-sm font-semibold text-amber-300">
                    {movie.imdbRating != null && movie.imdbRating !== ''
                      ? `${movie.imdbRating} / 10`
                      : 'Not Rated'}
                  </p>
                </div>

                <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3.5">
                  <p className="text-xs font-medium uppercase tracking-wider text-violet-300/70">
                    Certificate
                  </p>
                  <p className="mt-1 text-sm font-semibold text-violet-50">
                    {movie.certificate ? formatCertificate(movie.certificate) : 'N/A'}
                  </p>
                </div>

                <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3.5">
                  <p className="text-xs font-medium uppercase tracking-wider text-violet-300/70">
                    Director
                  </p>
                  <p className="mt-1 text-sm font-semibold text-violet-50">
                    {movie.director || 'Unknown'}
                  </p>
                </div>
              </div>

              {/* Synopsis */}
              <div className="rounded-xl border border-violet-500/20 bg-purple-950/45 p-4">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-violet-300/80">
                  Synopsis
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-violet-100/90 sm:text-base">
                  {movie.description || 'No synopsis available for this movie.'}
                </p>
              </div>

              {/* Cast Section */}
              <div className="rounded-xl border border-violet-500/20 bg-purple-950/45 p-4">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-violet-300/80">
                  Cast
                </h2>

                {castError ? (
                  <p className="mt-2 text-sm text-rose-300">{castError}</p>
                ) : actorNames.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {actorNames.map((actor) => (
                      <span
                        key={actor}
                        className="rounded-lg border border-violet-400/25 bg-violet-900/45 px-3 py-1.5 text-sm font-medium text-violet-100"
                      >
                        {actor}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-violet-300/70">
                    Cast details not available.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
