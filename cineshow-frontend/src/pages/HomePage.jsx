// import Header from "../components/Header";
// import Navigation from "../components/Navigation";
// import MovieSection from "../components/MovieSection";

// import React, { useEffect, useState } from 'react'
// import { getNowShowingMovies, getUpcomingMovies } from "../services/movieService";


// function HomePage() {
//     const [nowShowingMovies, setNowShowing] = useState([]);
//     const [upcomingMovies, setUpcoming] = useState([]);

//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");

//     useEffect(() => {

//         async function loadMovies() {
//             try {
//                 const [nowShowing, upcoming] = await Promise.all([
//                     getNowShowingMovies(),
//                     getUpcomingMovies()
//                 ]);

//                 setNowShowing(nowShowing)
//                 setUpcoming(upcoming)
//             } catch (error) {
//                 setError(error.message);
//             } finally {
//                 setLoading(false)
//             }
//         }

//         loadMovies()
        
//     }, [])
    


//   return (
//         <div className="min-h-screen bg-gray-950">
//             <Header />
//             <Navigation />
//             <main>
//                 {loading && (
//                     <p className="text-white text-center font-bold text-2xl py-10">Loading Movies ...</p>
//                 )}
//                 {error && (
//                     <p className="text-red-700 text-center font-bold text-2xl py-10">{error}</p>
//                 )}
//                 {!loading && !error && (
//                     <>
//                     <MovieSection title="Now Showing" movies={nowShowingMovies}/>
//                     <MovieSection title="Upcoming" movies={upcomingMovies}/>
//                     </>
//                 )}
//             </main>
//         </div>
//   )
// }

// export default HomePage














import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Navigation from '../components/Navigation';
import MovieSection from '../components/MovieSection';
import { getNowShowingMovies, getUpcomingMovies } from '../services/movieService';

function HomePage() {
  const [nowShowingMovies, setNowShowing] = useState([]);
  const [upcomingMovies, setUpcoming] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadMovies(isMountedRef = { current: true }) {
    setLoading(true);
    setError('');

    try {
      const [nowShowing, upcoming] = await Promise.all([
        getNowShowingMovies(),
        getUpcomingMovies(),
      ]);

      if (!isMountedRef.current) return;
      setNowShowing(Array.isArray(nowShowing) ? nowShowing : []);
      setUpcoming(Array.isArray(upcoming) ? upcoming : []);
    } catch (err) {
      if (!isMountedRef.current) return;
      setError(err?.message || 'Failed to load movies. Please try again.');
    } finally {
      if (isMountedRef.current) {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    const isMountedRef = { current: true };
    loadMovies(isMountedRef);

    return () => {
      isMountedRef.current = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#120724] via-[#1a0b33] to-[#0f061c] text-violet-100">
      <Header homepage={true} />
      <Navigation />

      <main className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 lg:py-10">
        {loading && (
          <div className="space-y-8">
            {[1, 2].map((section) => (
              <div key={section} className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="h-7 w-44 animate-pulse rounded-lg bg-violet-900/45" />
                  <div className="h-9 w-24 animate-pulse rounded-xl bg-violet-900/35" />
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                  {[1, 2, 3, 4, 5].map((card) => (
                    <div
                      key={card}
                      className="aspect-[2/3] animate-pulse rounded-xl border border-violet-500/15 bg-purple-950/50"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div
            role="alert"
            className="mx-auto max-w-xl rounded-2xl border border-rose-400/30 bg-purple-950/70 p-8 text-center shadow-xl shadow-purple-950/60"
          >
            <p className="text-base font-semibold text-rose-200">{error}</p>
            <button
              type="button"
              onClick={() => loadMovies()}
              className="mt-4 cursor-pointer rounded-xl border border-violet-400/35 bg-violet-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-violet-500"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            <MovieSection title="Now Showing" movies={nowShowingMovies} />
            <MovieSection title="Upcoming" movies={upcomingMovies} />
          </>
        )}
      </main>
    </div>
  );
}

export default HomePage;