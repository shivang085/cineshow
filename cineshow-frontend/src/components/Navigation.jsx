// import React from 'react'
// import { useNavigate } from 'react-router-dom'

// function Navigation() {

//   const navigate = useNavigate()

//   return (
//     <div className='flex gap-4 px-20 py-6 '>
//         <button onClick={() => navigate("/movies/all")} className='flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-800 cursor-pointer'>
//             Book By Movie
//         </button>

//         <button onClick={() => navigate("/theatres")} className='flex-1 bg-gray-700 text-white py-3 rounded-lg hover:bg-gray-800 cursor-pointer'>
//             Book By Theatre
//         </button>
      
//     </div>
//   )
// }

// export default Navigation











import React from 'react';
import { useNavigate } from 'react-router-dom';

function Navigation({ activeMode = '' }) {
  const navigate = useNavigate();

  const items = [
    {
      id: 'movie',
      label: 'Book By Movie',
      path: '/movies/all',
    },
    {
      id: 'theatre',
      label: 'Book By Theatre',
      path: '/theatres',
    },
  ];

  return (
    <nav
      aria-label="Booking mode"
      className="border-b border-violet-500/15 bg-[#17092e]/85"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3.5 sm:flex-row sm:gap-4 sm:px-6">
        {items.map((item) => {
          const isActive = activeMode === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.path)}
              className={`flex-1 cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? 'border border-fuchsia-300/45 bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-800/40'
                  : 'border border-violet-500/25 bg-purple-950/55 text-violet-100/90 hover:border-violet-400/50 hover:bg-violet-900/45 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default Navigation;

