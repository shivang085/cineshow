// import React from 'react'
// import MovieCard from './MovieCard'
// import { useNavigate } from 'react-router-dom'

// function MovieSection({title, movies}) {
//   const navigate = useNavigate()

//   return (
//     <div className='text-white px-20'>
//         <div className='flex justify-between'>
//             <h2 className='text-xl font-bold py-3'>{title}</h2>
//             <button onClick={() => navigate(`/movies/all`)} className='text-lg bg-purple-700 rounded-xl px-5 cursor-pointer hover:bg-purple-900'>View All</button>
//         </div>
//       <div className='grid grid-cols-5 gap-4'>
//         {movies.slice(0,5).map((movie) => (
//             <MovieCard
//                 key={movie.movieId}
//                 movie = {movie}
//             />
//         ))}
//       </div>
//     </div>
//   )
// }

// export default MovieSection
























import React from 'react';
import { useNavigate } from 'react-router-dom';
import MovieCard from './MovieCard';

function MovieSection({ title, movies = [], viewAllPath = '/movies/all' }) {
  const navigate = useNavigate();
  const visibleMovies = Array.isArray(movies) ? movies.slice(0, 5) : [];

  return (
    <section className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-1 items-center gap-4">
          <h2 className="text-xl font-bold tracking-tight text-violet-50 sm:text-2xl">
            {title}
          </h2>
          <span className="hidden h-1 flex-1 rounded-full bg-gradient-to-r from-violet-500/40 to-transparent sm:block" />
        </div>

        <button
          type="button"
          onClick={() => navigate(viewAllPath)}
          className="shrink-0 cursor-pointer rounded-xl border border-violet-400/30 bg-violet-900/45 px-4 py-2 text-xs font-semibold text-violet-100 transition-all duration-200 hover:border-violet-300/60 hover:bg-violet-700/70 hover:text-white active:scale-[0.98] sm:text-sm"
        >
          View All →
        </button>
      </div>

      {/* Cards Grid or Empty State */}
      {visibleMovies.length === 0 ? (
        <div className="rounded-2xl border border-violet-500/20 bg-purple-950/50 p-8 text-center text-sm text-violet-300/75">
          No movies available in {title.toLowerCase()}.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {visibleMovies.map((movie, index) => (
            <MovieCard
              key={movie.movieId ?? movie.id ?? `${movie.title}-${index}`}
              movie={movie}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default MovieSection;
