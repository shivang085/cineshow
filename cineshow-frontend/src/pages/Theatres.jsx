// import Header from "../components/Header";

// import React, { useEffect, useState } from 'react'
// import { getTheatresByCity } from '../services/theatreService'
// import { useNavigate } from 'react-router-dom'

// function Theatres() {

//   const navigate = useNavigate()

//   const [theatres, setTheatres] = useState([])
//   const [city, setCity] = useState("")
//   const [citiesList, setCitiesList] = useState([])

//   let isCitiesLoaded = false;

//   useEffect(() => {

//     async function loadTheatres(city) {
//       const tht = await getTheatresByCity(city)
//       setTheatres(tht);
//       if(!isCitiesLoaded){
//         setCitiesList(
//           [...new Set(tht.map((theatre) => theatre.city))]
//         )
//         isCitiesLoaded = true;
//       }
//     }
//     loadTheatres(city)

//   }, [city])

//   return (
//     <div className='bg-gray-900 min-h-screen text-cyan-200 px-40'>
//       <Header />
//       <div className='bg-cyan-950 min-h-10 rounded-xl border-2 border-cyan-500'>
//         <div className='p-3'>
//           <label className='mr-2'>Select City :</label>
//           <select className='rounded-md border-1' value={city} onChange={(e) => setCity(e.target.value)}>
//             <option className='bg-cyan-900' value="">Choose a City</option>
//             {
//               citiesList.map((citie) => (
//                 <option className='bg-cyan-900' key={citie} value={citie}>{citie}</option>
//               ))
//             }
//           </select>
//         </div>
//       </div>
//       <div className='bg-cyan-950 min-h-10 rounded-xl border-2 border-cyan-500 mt-5 grid grid-cols-1 p-5 gap-10'>
//         {
//           theatres.map((theatre) => (
//             <div className='border-1 rounded-3xl p-2 flex justify-between'>
//               <p className='text-xl text-center'>{theatre.name}</p>
//               <div className='text-sm mx-5 text-center'>
//                 <p>{theatre.buildingName}, {theatre.street}, {theatre.area}</p>
//                 <p>{theatre.city}, {theatre.state}, {theatre.pinCode}</p>
//               </div>
//               <div className='flex justify-center mt-2'>
//                 <button onClick={() => navigate(`/shows/theatre/${theatre.theatreId}`)}
//                  className='bg-violet-900 rounded-xl p-2 border-violet-300 border-2 text-violet-200 font-bold cursor-pointer'>
//                   Browse Shows
//                 </button>
//               </div>
//             </div>
//           ))
//         }

//       </div>
        
//     </div>
//   )
// }

// export default Theatres


















import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { getTheatresByCity } from '../services/theatreService';

function Theatres() {
  const navigate = useNavigate();

  const [theatres, setTheatres] = useState([]);
  const [city, setCity] = useState('');
  const [citiesList, setCitiesList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Persists across renders so the full city dropdown isn't overwritten when filtering
  const isCitiesLoadedRef = useRef(false);

  useEffect(() => {
    let isMounted = true;

    async function loadTheatres() {
      setLoading(true);
      setError('');

      try {
        const tht = await getTheatresByCity(city);
        if (!isMounted) return;

        const safeList = Array.isArray(tht) ? tht : [];
        setTheatres(safeList);

        if (!isCitiesLoadedRef.current && safeList.length > 0) {
          const uniqueCities = [
            ...new Set(safeList.map((theatre) => theatre.city).filter(Boolean)),
          ];
          setCitiesList(uniqueCities);
          isCitiesLoadedRef.current = true;
        }
      } catch (err) {
        if (!isMounted) return;
        setError(err?.message || 'Unable to load theatres right now.');
        setTheatres([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadTheatres();

    return () => {
      isMounted = false;
    };
  }, [city]);

  const formatAddress = (theatre) => {
    const line1 = [theatre.buildingName, theatre.street, theatre.area]
      .filter(Boolean)
      .join(', ');
    const line2 = [theatre.city, theatre.state, theatre.pinCode]
      .filter(Boolean)
      .join(', ');
    return { line1, line2 };
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#120724] via-[#1a0b33] to-[#0f061c] text-violet-100">
      <Header />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:py-10">
        {/* Page Heading */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-violet-50 sm:text-3xl">
              Browse Theatres
            </h1>
            {/* <p className="mt-1 text-sm text-violet-300/75">
              Select a city or pick a cinema to explore available showtimes.
            </p> */}
          </div>
          <span className="ml-4 hidden h-1 flex-1 rounded-full bg-gradient-to-r from-violet-500/40 to-transparent sm:block" />
        </div>

        {/* City Filter Bar */}
        <section
          aria-label="Filter theatres by city"
          className="flex flex-col gap-3 rounded-2xl border border-violet-500/20 bg-purple-950/60 p-4 shadow-lg shadow-purple-950/40 sm:flex-row sm:items-center sm:justify-between sm:px-6"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
            <label
              htmlFor="city-select"
              className="text-xs font-semibold uppercase tracking-wider text-violet-300/85"
            >
              Select City
            </label>

            <select
              id="city-select"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="cursor-pointer rounded-xl border border-violet-400/30 bg-violet-950/80 px-4 py-2.5 text-sm font-medium text-violet-50 transition focus:border-fuchsia-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30 sm:min-w-[220px]"
            >
              <option className="bg-[#1a0b33] text-violet-100" value="">
                All Cities
              </option>
              {citiesList.map((cityItem) => (
                <option
                  className="bg-[#1a0b33] text-violet-100"
                  key={cityItem}
                  value={cityItem}
                >
                  {cityItem}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-3">
            {city && (
              <button
                type="button"
                onClick={() => setCity('')}
                className="cursor-pointer rounded-lg border border-violet-500/25 bg-violet-900/40 px-3 py-1.5 text-xs font-medium text-violet-200 transition hover:border-violet-400/50 hover:text-white"
              >
                Clear Filter
              </button>
            )}
            {!loading && !error && (
              <span className="rounded-full border border-violet-500/25 bg-violet-900/40 px-3 py-1 text-xs font-medium text-violet-200">
                {theatres.length}{' '}
                {theatres.length === 1 ? 'Theatre' : 'Theatres'}
              </span>
            )}
          </div>
        </section>

        {/* Theatres List Container */}
        <section aria-label="Theatres list" className="space-y-4">
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-violet-500/20 bg-purple-950/50 p-5 sm:flex-row sm:items-center"
                >
                  <div className="space-y-2.5">
                    <div className="h-6 w-52 animate-pulse rounded-lg bg-violet-900/45" />
                    <div className="h-4 w-72 animate-pulse rounded-lg bg-violet-900/35" />
                  </div>
                  <div className="h-10 w-36 animate-pulse rounded-xl bg-violet-800/45" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div
              role="alert"
              className="rounded-2xl border border-rose-400/30 bg-purple-950/65 p-8 text-center"
            >
              <p className="text-base font-semibold text-rose-200">{error}</p>
              <button
                type="button"
                onClick={() => setCity((prev) => prev)}
                className="mt-4 cursor-pointer rounded-xl border border-violet-400/30 bg-violet-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-violet-500"
              >
                Try Again
              </button>
            </div>
          ) : theatres.length === 0 ? (
            <div className="rounded-2xl border border-violet-500/20 bg-purple-950/55 p-10 text-center">
              <p className="text-base font-semibold text-violet-100">
                No theatres found{city ? ` in ${city}` : ''}
              </p>
              <p className="mt-1 text-sm text-violet-300/75">
                Try choosing a different city from the dropdown above.
              </p>
            </div>
          ) : (
            theatres.map((theatre, index) => {
              const { line1, line2 } = formatAddress(theatre);

              return (
                <article
                  key={theatre.theatreId ?? theatre.name ?? index}
                  className="group flex flex-col justify-between gap-5 rounded-2xl border border-violet-500/20 bg-purple-950/60 p-5 shadow-lg shadow-purple-950/40 transition-all duration-200 hover:border-violet-400/45 hover:bg-purple-950/80 sm:flex-row sm:items-center sm:p-6"
                >
                  {/* Theatre Name & Address */}
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="text-lg font-bold text-violet-50 transition-colors group-hover:text-violet-200 sm:text-xl">
                        {theatre.name}
                      </h2>
                      {theatre.city && (
                        <span className="rounded-full border border-violet-500/30 bg-violet-900/45 px-2.5 py-0.5 text-xs font-medium text-violet-200">
                          {theatre.city}
                        </span>
                      )}
                    </div>

                    {(line1 || line2) && (
                      <div className="text-sm text-violet-200/75">
                        {line1 && <p>{line1}</p>}
                        {line2 && (
                          <p className="text-xs text-violet-300/65">{line2}</p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Action Button */}
                  <div className="shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/shows/theatre/${theatre.theatreId}`)
                      }
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-fuchsia-300/35 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-fuchsia-950/45 transition-all duration-200 hover:scale-[1.02] hover:from-violet-500 hover:via-purple-500 hover:to-fuchsia-500 hover:shadow-violet-700/45 active:scale-[0.98] sm:w-auto"
                    >
                      <span>Browse Shows</span>
                      <span aria-hidden="true">→</span>
                    </button>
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

export default Theatres;
