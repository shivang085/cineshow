// import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// function Header({ homepage = false }) {

//     const { customer, logout } = useAuth();
//     const navigate = useNavigate();

//     function handleLogout() {
//         logout();
//         navigate("/");
//     }

//     return (
//         <div className="flex justify-between items-center px-20 py-4 bg-gray-900 text-white">

//             <Link to="/">
//                 <div>
//                     <h1 className="text-3xl font-bold">Cineshow</h1>
//                     <p className="text-sm text-gray-400">
//                         Your Movie Destination
//                     </p>
//                 </div>
//             </Link>

//             <div className="flex items-center gap-4">

//                 {customer ? (
//                     <>
//                         <div>
//                             <div className="bg-violet-500 rounded-lg p-1 ">{customer.email}</div>
//                             <button onClick={() => navigate("/profile")}
//                              className="rounded-lg bg-blue-700 p-1">My Account</button>

//                         </div>

//                         <button
//                             onClick={handleLogout}
//                             className="bg-red-600 px-5 py-2 rounded-lg hover:bg-red-700"
//                         >
//                             Logout
//                         </button>
//                     </>
//                 ) : (
//                     <button
//                         className="bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700"
//                         onClick={() => navigate("/login")}
//                     >
//                         Login/Register
//                     </button>
//                 )}

//                 {homepage && (
//                     <a
//                         href="/admin/login"
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="bg-emerald-600 px-5 py-2 rounded-lg hover:bg-emerald-700"
//                     >
//                         Login as Admin
//                     </a>
//                 )}

//             </div>
//         </div>
//     );
// }

// export default Header;



import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Header({ homepage = false }) {
  const { customer, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="border-b border-violet-500/20 bg-[#120724]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
        {/* Brand & Tagline */}
        <Link to="/" className="group focus:outline-none">
          <h1 className="bg-gradient-to-r from-violet-200 via-purple-200 to-fuchsia-300 bg-clip-text text-2xl font-bold tracking-tight text-transparent transition-opacity group-hover:opacity-90 sm:text-3xl">
            Cineshow
          </h1>
          <p className="text-xs text-violet-300/75 sm:text-sm">
            Your Movie Destination
          </p>
        </Link>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {customer ? (
            <>
              {/* Account Pill + My Account Link */}
              <div className="flex items-center gap-2 rounded-xl border border-violet-500/25 bg-purple-950/70 p-1.5 pl-3">
                {customer.email && (
                  <span
                    title={customer.email}
                    className="hidden max-w-[180px] truncate text-xs font-medium text-violet-200 md:inline"
                  >
                    {customer.email}
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => navigate('/profile')}
                  className="cursor-pointer rounded-lg border border-violet-400/30 bg-violet-800/70 px-3 py-1.5 text-xs font-semibold text-violet-50 transition hover:border-violet-300/60 hover:bg-violet-700 active:scale-[0.98]"
                >
                  My Account
                </button>
              </div>

              {/* Logout Button */}
              <button
                type="button"
                onClick={handleLogout}
                className="cursor-pointer rounded-xl border border-rose-400/35 bg-rose-950/60 px-4 py-2 text-xs font-semibold text-rose-200 transition hover:border-rose-400/60 hover:bg-rose-900/75 hover:text-white active:scale-[0.98] sm:text-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="cursor-pointer rounded-xl border border-fuchsia-300/35 bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-violet-950/60 transition-all duration-200 hover:from-violet-500 hover:to-purple-500 hover:shadow-violet-700/40 active:scale-[0.98] sm:px-5 sm:py-2.5 sm:text-sm"
            >
              Login / Register
            </button>
          )}

          {homepage && (
            <a
              href="/admin/login"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-violet-400/35 bg-violet-950/75 px-4 py-2 text-xs font-semibold text-violet-200 transition hover:border-fuchsia-400/50 hover:bg-violet-900/70 hover:text-white active:scale-[0.98] sm:py-2.5 sm:text-sm"
            >
              Admin Login
            </a>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;