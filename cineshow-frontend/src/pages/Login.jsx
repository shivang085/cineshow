
// import React, { useState } from 'react'
// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import Header from '../components/Header';

// function Login() {
//     const { login } = useAuth()
//     const navigate = useNavigate()
//     const location = useLocation()

//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");

//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState("");

//     // We'll add the submit handler here.
//     async function handleSubmit(e) {

//         e.preventDefault();

//         setLoading(true);
//         setError("");

//         try {

//             await login(email, password);

//             console.log(location.state)

//             // After Successful Login
//             const redirectTo = location.state?.redirectTo || "/";
//             const checkoutData = location.state?.checkoutData;

//             navigate(redirectTo, {
//                 replace: true,
//                 state: checkoutData
//             });

//         }
//         catch (err) {
//             setError(err.message);
//         }
//         finally {
//             setLoading(false);
//         }
//     }

//     return (
//         <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">


//             <div className="w-full max-w-md bg-gray-900 p-8 rounded-xl">

//                 <h1 className="text-3xl font-bold text-center mb-2">
//                     Welcome Back
//                 </h1>

//                 <p className="text-gray-400 text-center mb-8">
//                     Login to your Cineshow account
//                 </p>

//                 <form onSubmit={handleSubmit} className="space-y-5">

//                     <div>
//                         <label className="block mb-2">
//                             Email
//                         </label>

//                         <input
//                             type="email"
//                             value={email}
//                             onChange={(e) => setEmail(e.target.value)}
//                             required
//                             className="w-full p-3 rounded bg-gray-800 border border-gray-700"
//                             placeholder="Enter your email"
//                         />
//                     </div>

//                     <div>
//                         <label className="block mb-2">
//                             Password
//                         </label>

//                         <input
//                             type="password"
//                             value={password}
//                             onChange={(e) => setPassword(e.target.value)}
//                             required
//                             className="w-full p-3 rounded bg-gray-800 border border-gray-700"
//                             placeholder="Enter your password"
//                         />
//                     </div>

//                     {error && (
//                         <p className="text-red-400">{error}</p>
//                     )}

//                     <button
//                         type="submit"
//                         disabled={loading}
//                         className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 p-3 rounded-lg"
//                     >
//                         {loading ? "Logging in..." : "Login"}
//                     </button>

//                 </form>

//                 <p className="text-center text-gray-400 mt-6">
//                     Don't have an account?{" "}
//                     <Link to="/register" className="text-blue-400 hover:underline">
//                         Register
//                     </Link>
//                 </p>

//             </div>
//         </div>
//     );
// }

// export default Login




















import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setError('');

    try {
      await login(email, password);

      const redirectTo = location.state?.redirectTo || '/';
      const checkoutData = location.state?.checkoutData;

      navigate(redirectTo, {
        replace: true,
        state: checkoutData,
      });
    } catch (err) {
      setError(err?.message || 'Unable to log in. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#120724] via-[#1a0b33] to-[#0f061c] text-violet-100">
      <Header />

      <div className="mx-auto flex max-w-6xl items-center justify-center px-4 py-12 sm:px-6 lg:py-16">
        <div className="w-full max-w-md rounded-2xl border border-violet-500/20 bg-purple-950/65 p-6 shadow-2xl shadow-purple-950/60 sm:p-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold tracking-tight text-violet-50 sm:text-3xl">
              Welcome Back
            </h1>
            <p className="mt-1.5 text-sm text-violet-300/75">
              Login to your Cineshow account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label
                htmlFor="login-email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-violet-200/90"
              >
                Email
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-xl border border-violet-500/25 bg-violet-950/60 px-3.5 py-2.5 text-sm text-violet-50 placeholder-violet-300/45 transition focus:border-fuchsia-400/60 focus:bg-violet-950/80 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/25"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-violet-200/90"
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-xl border border-violet-500/25 bg-violet-950/60 px-3.5 py-2.5 text-sm text-violet-50 placeholder-violet-300/45 transition focus:border-fuchsia-400/60 focus:bg-violet-950/80 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/25"
                placeholder="Enter your password"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-rose-400/35 bg-rose-950/55 px-3.5 py-2.5 text-xs font-medium text-rose-200"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl border border-fuchsia-300/40 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-5 py-3 text-sm font-bold tracking-wide text-white shadow-lg shadow-fuchsia-900/45 transition-all duration-200 hover:scale-[1.01] hover:from-violet-500 hover:via-purple-500 hover:to-fuchsia-500 active:scale-[0.99] disabled:cursor-not-allowed disabled:border-violet-800/40 disabled:bg-violet-950/50 disabled:bg-none disabled:text-violet-400/40 disabled:shadow-none disabled:hover:scale-100"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-violet-300/75">
            Don&apos;t have an account?{' '}
            <Link
              to="/register"
              className="font-semibold text-fuchsia-300 transition hover:text-fuchsia-200 hover:underline"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;