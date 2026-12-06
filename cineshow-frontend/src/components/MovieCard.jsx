// import React, { useState } from 'react'
// import { Link, useNavigate } from 'react-router-dom';
// import { formatCertificate, formatDate } from '../utils/movieFormat';

// function MovieCard({ movie }) {
//   const [imageError, setImageError] = useState(false);
//   const navigate =useNavigate()

//   return (
//     // <Link to={`/movies/${movie.movieId}`}
//     <div onClick={() => navigate(`/movies/${movie.movieId}`)}
//      className="block bg-gray-800 rounded-lg overflow-hidden hover:scale-105 transition-transform cursor-pointer">

//       {imageError || !movie.poster ? (

//         <div className="w-full aspect-[2/3] bg-gray-700 flex items-center justify-center">
//           <span className="text-gray-400">
//             No Poster Available
//           </span>
//         </div>

//       ) : (

//         <img
//           src={movie.poster}
//           alt={movie.title}
//           onError={() => setImageError(true)}
//           className="w-full aspect-[2/3] object-cover"
//         />

//       )}

//       <h2>{movie.title}</h2>
//       <p>{movie.genre}</p>
//       <p>{formatCertificate(movie.certificate)}</p>
//       {movie.imdbRating ? (
//         <p>★ {movie.imdbRating} IMDb</p>
//       ):(
//         <p>Release Date : {formatDate(movie.releaseDate)} </p>
//       )}
//     </div>
//   )
// }

// export default MovieCard












import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatCertificate, formatDate } from '../utils/movieFormat';

function MovieCard({ movie }) {
  const [imageError, setImageError] = useState(false);
  const navigate = useNavigate();

  if (!movie) return null;

  const formattedCert = movie.certificate
    ? formatCertificate(movie.certificate)
    : '';

  const hasRating = movie.imdbRating != null && movie.imdbRating !== '';

  const genreList = Array.isArray(movie.genre)
    ? movie.genre.filter(Boolean)
    : typeof movie.genre === 'string'
      ? movie.genre
          .split(',')
          .map((g) => g.trim())
          .filter(Boolean)
      : [];

  const visibleGenres = genreList.slice(0, 3);

  const handleOpenDetails = () => {
    if (movie.movieId != null) {
      navigate(`/movies/${movie.movieId}`);
    }
  };

  return (
    <article
      onClick={handleOpenDetails}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpenDetails();
        }
      }}
      className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-violet-500/20 bg-purple-950/60 shadow-lg shadow-purple-950/50 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/50 hover:shadow-violet-900/40 focus:outline-none focus:ring-2 focus:ring-violet-400/60"
    >
      {/* Poster Container */}
      <div className="relative aspect-[2/3] w-full shrink-0 overflow-hidden bg-purple-900/40">
        {imageError || !movie.poster ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-purple-950 via-violet-950 to-indigo-950 p-4 text-center">
            <span className="rounded-md border border-violet-400/30 bg-violet-900/50 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-violet-200">
              No Poster
            </span>
            <span className="text-xs text-violet-300/65">
              Poster unavailable
            </span>
          </div>
        ) : (
          <img
            src={movie.poster}
            alt={movie.title || 'Movie poster'}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}

        {/* Subtle bottom gradient for polish */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-purple-950 via-purple-950/45 to-transparent" />

        {/* Top-Left: Certificate Badge */}
        {formattedCert && (
          <span className="absolute left-2.5 top-2.5 rounded-md border border-violet-300/30 bg-purple-950/75 px-2 py-0.5 text-xs font-semibold tracking-wider text-violet-100 backdrop-blur-md">
            {formattedCert}
          </span>
        )}

        {/* Top-Right: IMDb Rating Badge */}
        {hasRating && (
          <div className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded-md border border-violet-400/30 bg-violet-950/75 px-2 py-0.5 text-xs font-bold text-amber-300 backdrop-blur-md">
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

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between gap-3 p-3.5">
        <div className="space-y-2">
          <h3
            title={movie.title}
            className="line-clamp-1 text-base font-semibold text-violet-50 transition-colors group-hover:text-violet-300"
          >
            {movie.title || 'Untitled Movie'}
          </h3>

          {/* Uniform Genre Row (capped to 3 pills) */}
          <div className="flex min-h-[26px] flex-wrap items-center gap-1.5">
            {visibleGenres.length > 0 ? (
              visibleGenres.map((genre) => (
                <span
                  key={genre}
                  className="rounded-full border border-violet-500/25 bg-violet-900/40 px-2.5 py-0.5 text-xs font-medium text-violet-200"
                >
                  {genre}
                </span>
              ))
            ) : (
              <span className="text-xs text-violet-300/50">General</span>
            )}
          </div>
        </div>

        {/* Consistent Bottom Metadata Line */}
        <div className="flex items-center justify-between border-t border-violet-500/15 pt-2 text-xs text-violet-300/80">
          {hasRating ? (
            <span className="font-semibold text-amber-300/95">
              ★ {movie.imdbRating} / 10
            </span>
          ) : movie.releaseDate ? (
            <span className="font-medium text-violet-200/85">
              Release: {formatDate(movie.releaseDate)}
            </span>
          ) : (
            <span className="text-violet-300/50">Release: TBA</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default MovieCard;