
////////////////////////////////////////////////////////////////////////
/// WITH FRONTEND FILTER ///////////////////////////////////
////////////////////////////////////////
////////////////////////////////////




import React, { useEffect, useMemo, useState } from 'react';
import { getMovies } from '../services/movieService';
import MovieCard from '../components/MovieCard';
import Header from '../components/Header';

function AllMovies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('ALL');
  const [selectedCert, setSelectedCert] = useState('ALL');

  const fetchAllMovies = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getMovies();
      const list = Array.isArray(data)
        ? data
        : Array.isArray(data?.movies)
          ? data.movies
          : [];
      setMovies(list);
    } catch (err) {
      setError(err?.message || 'Unable to load movies right now.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    async function loadMovies() {
      try {
        setLoading(true);
        setError('');
        const data = await getMovies();
        if (!isMounted) return;

        const list = Array.isArray(data)
          ? data
          : Array.isArray(data?.movies)
            ? data.movies
            : [];
        setMovies(list);
      } catch (err) {
        if (!isMounted) return;
        setError(err?.message || 'Unable to load movies right now.');
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadMovies();

    return () => {
      isMounted = false;
    };
  }, []);

  // Derive unique genre and certificate filter options from loaded movies
  const genreOptions = useMemo(() => {
    const genreSet = new Set();
    movies.forEach((movie) => {
      if (Array.isArray(movie?.genre)) {
        movie.genre.forEach((g) => g && genreSet.add(g.trim()));
      } else if (typeof movie?.genre === 'string') {
        movie.genre
          .split(',')
          .map((g) => g.trim())
          .filter(Boolean)
          .forEach((g) => genreSet.add(g));
      }
    });
    return ['ALL', ...Array.from(genreSet).sort()];
  }, [movies]);

  const certOptions = useMemo(() => {
    const certSet = new Set();
    movies.forEach((movie) => {
      if (movie?.certificate) {
        certSet.add(String(movie.certificate).trim().toUpperCase());
      }
    });
    return ['ALL', ...Array.from(certSet)];
  }, [movies]);

  // Filter movies client-side by search query, genre, and certificate
  const filteredMovies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return movies.filter((movie) => {
      const matchesTitle =
        !q || String(movie?.title || '').toLowerCase().includes(q);

      const movieGenres = Array.isArray(movie?.genre)
        ? movie.genre.map((g) => g.trim().toLowerCase())
        : typeof movie?.genre === 'string'
          ? movie.genre.split(',').map((g) => g.trim().toLowerCase())
          : [];

      const matchesGenre =
        selectedGenre === 'ALL' ||
        movieGenres.includes(selectedGenre.toLowerCase());

      const matchesCert =
        selectedCert === 'ALL' ||
        String(movie?.certificate || '').trim().toUpperCase() === selectedCert;

      return matchesTitle && matchesGenre && matchesCert;
    });
  }, [movies, searchQuery, selectedGenre, selectedCert]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedGenre !== 'ALL' ||
    selectedCert !== 'ALL';

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedGenre('ALL');
    setSelectedCert('ALL');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#120724] via-[#1a0b33] to-[#0f061c] text-violet-100">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
        {/* Page Heading & Filter Bar */}
        <div className="mb-8 flex flex-col gap-5 rounded-2xl border border-violet-500/20 bg-purple-950/60 p-5 shadow-xl shadow-purple-950/50 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-violet-50 sm:text-3xl">
                All Movies
              </h1>
            </div>

            {!loading && !error && (
              <span className="rounded-full border border-violet-400/30 bg-violet-950/75 px-3.5 py-1 text-xs font-semibold text-violet-200">
                Showing {filteredMovies.length} of {movies.length}{' '}
                {movies.length === 1 ? 'Movie' : 'Movies'}
              </span>
            )}
          </div>

          {/* Search & Filter Controls */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
            {/* Search Input */}
            <div className="sm:col-span-6">
              <label htmlFor="movie-search" className="sr-only">
                Search movies by title
              </label>
              <input
                id="movie-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by movie title..."
                className="w-full rounded-xl border border-violet-500/25 bg-violet-950/60 px-4 py-2.5 text-sm text-violet-50 placeholder-violet-300/45 transition focus:border-fuchsia-400/60 focus:bg-violet-950/80 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/25"
              />
            </div>

            {/* Genre Select */}
            <div className="sm:col-span-3">
              <label htmlFor="genre-filter" className="sr-only">
                Filter by genre
              </label>
              <select
                id="genre-filter"
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="w-full cursor-pointer rounded-xl border border-violet-500/25 bg-violet-950/60 px-3.5 py-2.5 text-sm text-violet-100 transition focus:border-fuchsia-400/60 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/25"
              >
                {genreOptions.map((genre) => (
                  <option key={genre} value={genre} className="bg-[#1a0b33]">
                    {genre === 'ALL' ? 'All Genres' : genre}
                  </option>
                ))}
              </select>
            </div>

            {/* Certificate Select */}
            <div className="sm:col-span-3">
              <label htmlFor="cert-filter" className="sr-only">
                Filter by certificate
              </label>
              <select
                id="cert-filter"
                value={selectedCert}
                onChange={(e) => setSelectedCert(e.target.value)}
                className="w-full cursor-pointer rounded-xl border border-violet-500/25 bg-violet-950/60 px-3.5 py-2.5 text-sm text-violet-100 transition focus:border-fuchsia-400/60 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/25"
              >
                {certOptions.map((cert) => (
                  <option key={cert} value={cert} className="bg-[#1a0b33]">
                    {cert === 'ALL'
                      ? 'All Certificates'
                      : cert.replaceAll('_', ' ')}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {hasActiveFilters && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleResetFilters}
                className="cursor-pointer text-xs font-semibold text-fuchsia-300 transition hover:text-fuchsia-200 hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>

        {/* Content States */}
        {loading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 sm:gap-6">
            {Array.from({ length: 10 }).map((_, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-xl border border-violet-500/20 bg-purple-950/50"
              >
                <div className="aspect-[2/3] w-full animate-pulse bg-violet-900/40" />
                <div className="space-y-2.5 p-3.5">
                  <div className="h-5 w-3/4 animate-pulse rounded bg-violet-900/45" />
                  <div className="flex gap-1.5">
                    <div className="h-5 w-14 animate-pulse rounded-full bg-violet-900/35" />
                    <div className="h-5 w-16 animate-pulse rounded-full bg-violet-900/35" />
                  </div>
                  <div className="h-4 w-1/2 animate-pulse rounded bg-violet-900/30" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div
            role="alert"
            className="mx-auto max-w-md rounded-2xl border border-rose-400/30 bg-purple-950/70 p-8 text-center shadow-xl shadow-purple-950/60"
          >
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-rose-400/30 bg-rose-950/50 text-rose-300">
              !
            </div>
            <h2 className="text-xl font-bold text-violet-50">
              Could Not Load Movies
            </h2>
            <p className="mt-2 text-sm text-violet-200/80">{error}</p>
            <button
              type="button"
              onClick={fetchAllMovies}
              className="mt-6 cursor-pointer rounded-xl border border-violet-400/30 bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-500"
            >
              Try Again
            </button>
          </div>
        ) : filteredMovies.length === 0 ? (
          <div className="rounded-2xl border border-violet-500/20 bg-purple-950/55 p-12 text-center shadow-xl shadow-purple-950/45">
            <h2 className="text-xl font-bold text-violet-50">
              {movies.length === 0
                ? 'No Movies Available'
                : 'No Matching Movies'}
            </h2>
            <p className="mt-2 text-sm text-violet-300/75">
              {movies.length === 0
                ? 'Check back soon for upcoming releases and showtimes.'
                : 'Try adjusting your search term, genre, or certificate filter.'}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 cursor-pointer rounded-xl border border-fuchsia-300/40 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-fuchsia-900/40 transition hover:from-violet-500 hover:via-purple-500 hover:to-fuchsia-500"
              >
                Reset Filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 sm:gap-6">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie.movieId} movie={movie} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default AllMovies;
















////////////////////////////////////////////////////////////////////////
/// WITHOUT FILTER TO BE IMPLEMENTED IN BACKEND ///////////////////////////////////
//////////////////////////////////////////////////////////
////////////////////////////////////////












// import React, { useEffect, useState } from 'react';
// import { getMovies } from '../services/movieService';
// import MovieCard from '../components/MovieCard';
// import Header from '../components/Header';

// function AllMovies() {
//   const [movies, setMovies] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   const fetchAllMovies = async () => {
//     try {
//       setLoading(true);
//       setError('');
//       const data = await getMovies();
//       const list = Array.isArray(data)
//         ? data
//         : Array.isArray(data?.movies)
//           ? data.movies
//           : [];
//       setMovies(list);
//     } catch (err) {
//       setError(err?.message || 'Unable to load movies right now.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     let isMounted = true;

//     async function loadMovies() {
//       try {
//         setLoading(true);
//         setError('');
//         const data = await getMovies();
//         if (!isMounted) return;

//         const list = Array.isArray(data)
//           ? data
//           : Array.isArray(data?.movies)
//             ? data.movies
//             : [];
//         setMovies(list);
//       } catch (err) {
//         if (!isMounted) return;
//         setError(err?.message || 'Unable to load movies right now.');
//       } finally {
//         if (isMounted) setLoading(false);
//       }
//     }

//     loadMovies();

//     return () => {
//       isMounted = false;
//     };
//   }, []);

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-[#120724] via-[#1a0b33] to-[#0f061c] text-violet-100">
//       <Header />

//       <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
//         {/* Page Heading */}
//         <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
//           <div>
//             <h1 className="text-2xl font-bold tracking-tight text-violet-50 sm:text-3xl">
//               All Movies
//             </h1>
//           </div>

//           {!loading && !error && movies.length > 0 && (
//             <span className="rounded-full border border-violet-400/30 bg-purple-950/75 px-3.5 py-1 text-xs font-semibold text-violet-200">
//               {movies.length} {movies.length === 1 ? 'Movie' : 'Movies'}
//             </span>
//           )}
//         </div>

//         {/* Content States */}
//         {loading ? (
//           <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 sm:gap-6">
//             {Array.from({ length: 10 }).map((_, idx) => (
//               <div
//                 key={idx}
//                 className="overflow-hidden rounded-xl border border-violet-500/20 bg-purple-950/50"
//               >
//                 <div className="aspect-[2/3] w-full animate-pulse bg-violet-900/40" />
//                 <div className="space-y-2.5 p-3.5">
//                   <div className="h-5 w-3/4 animate-pulse rounded bg-violet-900/45" />
//                   <div className="flex gap-1.5">
//                     <div className="h-5 w-14 animate-pulse rounded-full bg-violet-900/35" />
//                     <div className="h-5 w-16 animate-pulse rounded-full bg-violet-900/35" />
//                   </div>
//                   <div className="h-4 w-1/2 animate-pulse rounded bg-violet-900/30" />
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : error ? (
//           <div
//             role="alert"
//             className="mx-auto max-w-md rounded-2xl border border-rose-400/30 bg-purple-950/70 p-8 text-center shadow-xl shadow-purple-950/60"
//           >
//             <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-rose-400/30 bg-rose-950/50 text-rose-300">
//               !
//             </div>
//             <h2 className="text-xl font-bold text-violet-50">
//               Could Not Load Movies
//             </h2>
//             <p className="mt-2 text-sm text-violet-200/80">{error}</p>
//             <button
//               type="button"
//               onClick={fetchAllMovies}
//               className="mt-6 cursor-pointer rounded-xl border border-violet-400/30 bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-500"
//             >
//               Try Again
//             </button>
//           </div>
//         ) : movies.length === 0 ? (
//           <div className="rounded-2xl border border-violet-500/20 bg-purple-950/55 p-12 text-center shadow-xl shadow-purple-950/45">
//             <h2 className="text-xl font-bold text-violet-50">
//               No Movies Available
//             </h2>
//             <p className="mt-2 text-sm text-violet-300/75">
//               Check back soon for upcoming releases and showtimes.
//             </p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 sm:gap-6">
//             {movies.map((movie) => (
//               <MovieCard key={movie.movieId} movie={movie} />
//             ))}
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }

// export default AllMovies;
