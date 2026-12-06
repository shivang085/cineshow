import React, { useState } from 'react';
import { addMovie } from '../../services/movieService';
import AdminHeader from '../../components/admin/AdminHeader';
import { useAdminAuth } from '../../context/AdminAuthContext';

const INITIAL_MOVIE_STATE = {
  title: '',
  poster: '',
  language: '',
  genre: '',
  duration: '',
  releaseDate: '',
  imdbRating: '',
  certificate: '',
  director: '',
  description: '',
};

function AddMovie() {
  const [movie, setMovie] = useState(INITIAL_MOVIE_STATE);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [previewError, setPreviewError] = useState(false);
  const { token } = useAdminAuth();

  function handleChange(e) {
    const { name, value } = e.target;

    if (name === 'poster') {
      setPreviewError(false);
    }

    setMovie((prevMovie) => ({
      ...prevMovie,
      [name]: value,
    }));
  }

  function validateForm() {
    if (!movie.title.trim()) {
      return 'Movie title is required.';
    }
    if (!movie.language.trim()) {
      return 'Language is required.';
    }
    const parsedDuration = Number(movie.duration);
    if (!movie.duration || Number.isNaN(parsedDuration) || parsedDuration <= 0) {
      return 'Duration must be a positive number (in minutes).';
    }
    if (!movie.releaseDate) {
      return 'Release date is required.';
    }
    if (movie.imdbRating !== '') {
      const rating = Number(movie.imdbRating);
      if (Number.isNaN(rating) || rating < 0 || rating > 10) {
        return 'IMDb rating must be between 0 and 10.';
      }
    }
    return '';
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');

    const validationMessage = validateForm();
    if (validationMessage) {
      setError(validationMessage);
      return;
    }

    setLoading(true);

    try {
      const movieData = {
        ...movie,
        title: movie.title.trim(),
        poster: movie.poster.trim(),
        language: movie.language.trim(),
        genre: movie.genre.trim(),
        director: movie.director.trim(),
        description: movie.description.trim(),
        duration: Number(movie.duration),
        imdbRating:
          movie.imdbRating === '' ? null : Number(movie.imdbRating),
        certificate:
          movie.certificate.trim() === ''
            ? null
            : movie.certificate.trim().toUpperCase(),
      };

      const createdMovie = await addMovie(movieData, token);

      setSuccess(
        `Movie added successfully${
          createdMovie?.movieId ? ` (Movie ID: ${createdMovie.movieId})` : ''
        }.`
      );
      setMovie(INITIAL_MOVIE_STATE);
      setPreviewError(false);
    } catch (err) {
      setError(err?.message || 'Failed to add movie. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    'mt-1.5 w-full rounded-lg border border-violet-500/25 bg-violet-950/55 px-3.5 py-2.5 text-sm text-violet-50 placeholder-violet-300/45 transition focus:border-violet-400 focus:bg-violet-950/80 focus:outline-none focus:ring-2 focus:ring-violet-500/30';

  const labelClass =
    'block text-xs font-semibold uppercase tracking-wider text-violet-200/90';

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#120724] via-[#1a0b33] to-[#0f061c] px-4 py-10 text-violet-100 sm:px-6">
      <div className="mx-auto max-w-4xl">
        {/* Page Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-violet-50 sm:text-3xl">
              Add Movie
            </h1>
            <p className="mt-1 text-sm text-violet-300/75">
              Create a new movie entry for Cineshow listings.
            </p>
          </div>
          <span className="ml-4 hidden h-1 flex-1 rounded-full bg-gradient-to-r from-violet-500/40 to-transparent sm:block" />
        </div>

        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6 rounded-2xl border border-violet-500/20 bg-purple-950/60 p-6 shadow-2xl shadow-purple-950/60 sm:p-8"
        >
          {/* Title & Language */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="title" className={labelClass}>
                Title *
              </label>
              <input
                id="title"
                type="text"
                name="title"
                value={movie.title}
                required
                onChange={handleChange}
                placeholder="e.g., Interstellar"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="language" className={labelClass}>
                Language *
              </label>
              <input
                id="language"
                type="text"
                name="language"
                value={movie.language}
                required
                onChange={handleChange}
                placeholder="e.g., English, Hindi"
                className={inputClass}
              />
            </div>
          </div>

          {/* Poster URL + Live Preview */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 sm:items-start">
            <div className="sm:col-span-9">
              <label htmlFor="poster" className={labelClass}>
                Poster URL
              </label>
              <input
                id="poster"
                type="url"
                name="poster"
                value={movie.poster}
                onChange={handleChange}
                placeholder="https://example.com/poster.jpg"
                className={inputClass}
              />
              <p className="mt-1.5 text-xs text-violet-300/65">
                Optional direct image link (recommended 2:3 vertical aspect ratio).
              </p>
            </div>

            <div className="sm:col-span-3">
              <span className={labelClass}>Preview</span>
              <div className="mt-1.5 flex aspect-[2/3] w-full items-center justify-center overflow-hidden rounded-xl border border-violet-500/25 bg-violet-950/50">
                {movie.poster && !previewError ? (
                  <img
                    src={movie.poster}
                    alt="Poster preview"
                    onError={() => setPreviewError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="px-2 text-center text-xs text-violet-300/60">
                    {movie.poster && previewError ? 'Invalid URL' : 'No Preview'}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Genre & Director */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="genre" className={labelClass}>
                Genre
              </label>
              <input
                id="genre"
                type="text"
                name="genre"
                value={movie.genre}
                onChange={handleChange}
                placeholder="e.g., Sci-Fi, Drama"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="director" className={labelClass}>
                Director
              </label>
              <input
                id="director"
                type="text"
                name="director"
                value={movie.director}
                onChange={handleChange}
                placeholder="e.g., Christopher Nolan"
                className={inputClass}
              />
            </div>
          </div>

          {/* Duration, IMDb Rating, Certificate */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <label htmlFor="duration" className={labelClass}>
                Duration (mins) *
              </label>
              <input
                id="duration"
                type="number"
                name="duration"
                value={movie.duration}
                required
                min="1"
                onChange={handleChange}
                placeholder="e.g., 169"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="imdbRating" className={labelClass}>
                IMDb Rating
              </label>
              <input
                id="imdbRating"
                type="number"
                name="imdbRating"
                value={movie.imdbRating}
                min="0"
                max="10"
                step="0.1"
                onChange={handleChange}
                placeholder="e.g., 8.7"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="certificate" className={labelClass}>
                Certificate
              </label>
              <input
                id="certificate"
                type="text"
                name="certificate"
                value={movie.certificate}
                onChange={handleChange}
                placeholder="e.g., UA, PG-13, A"
                className={inputClass}
              />
            </div>
          </div>

          {/* Release Date */}
          <div className="max-w-sm">
            <label htmlFor="releaseDate" className={labelClass}>
              Release Date *
            </label>
            <input
              id="releaseDate"
              type="date"
              name="releaseDate"
              value={movie.releaseDate}
              required
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className={labelClass}>
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={movie.description}
              onChange={handleChange}
              rows={5}
              placeholder="Write a brief synopsis of the movie..."
              className={inputClass}
            />
          </div>

          {/* Feedback Banners */}
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-rose-400/35 bg-rose-950/55 px-4 py-3 text-sm text-rose-200"
            >
              {error}
            </div>
          )}

          {success && (
            <div
              role="status"
              className="rounded-xl border border-emerald-400/35 bg-emerald-950/50 px-4 py-3 text-sm text-emerald-200"
            >
              {success}
            </div>
          )}

          {/* Submit Action */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              disabled={loading}
              onClick={() => {
                setMovie(INITIAL_MOVIE_STATE);
                setError('');
                setSuccess('');
                setPreviewError(false);
              }}
              className="cursor-pointer rounded-lg border border-violet-500/25 bg-purple-950/60 px-5 py-2.5 text-sm font-medium text-violet-200 transition hover:border-violet-400/45 hover:bg-violet-900/40 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Reset
            </button>

            <button
              type="submit"
              disabled={loading}
              className="cursor-pointer rounded-lg border border-violet-300/40 bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-800/40 transition hover:from-violet-500 hover:to-purple-500 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? 'Adding Movie...' : 'Add Movie'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddMovie;






//===================================================================================================================
//===================================================================================================================
//===================================================================================================================
//===================================================================================================================
//===================================================================================================================
//===================================================================================================================
//===================================================================================================================
//===================================================================================================================
//===================================================================================================================
//===================================================================================================================
//===================================================================================================================
//===================================================================================================================
//===================================================================================================================







// import React, { useState } from 'react'
// import { addMovie } from '../../services/movieService'

// function AddMovie() {
//     const [movie, setMovie] = useState({
//         title: "",
//         poster: "",
//         language: "",
//         genre: "",
//         duration: "",
//         releaseDate: "",
//         imdbRating: "",
//         certificate: "",
//         director: "",
//         description: ""
//     })

//     const [loading, setLoading] = useState(false)
//     const [error, setError] = useState("")
//     const [success, setSuccess] = useState("")

//     function handleChange(e) {
//         const { name, value } = e.target

//         setMovie(prevMovie => ({
//             ...prevMovie,
//             [name]: value
//         }))
//     }

//     async function handleSubmit(e) {
//         e.preventDefault()

//         setLoading(true)
//         setError("")
//         setSuccess("")

//         try {
//             const movieData = {
//                 ...movie,
//                 duration: Number(movie.duration),

//                 imdbRating : movie.imdbRating === "" ?
//                 null : Number(movie.imdbRating),

//                 certificate : movie.imdbRating === "" ?
//                 null : movie.certificate
//             }

//             const createdMovie = await addMovie(movieData)

//             setSuccess(`Movie Added Successfully. Movie ID: ${createdMovie.movieId}`)

//             setMovie({
//                 title: "",
//                 poster: "",
//                 language: "",
//                 genre: "",
//                 duration: "",
//                 releaseDate: "",
//                 imdbRating: "",
//                 certificate: "",
//                 director: "",
//                 description: ""
//             })
//         } 
//         catch (error) {
//             setError(error.message)
//         }
//         finally {
//             setLoading(false)
//         }
//     }


//     return (
//         <div className="min-h-screen bg-gray-950 text-white p-8 flex flex-col items-center">
              // <AdminHeader />
//             <div>
//                 <h1 className="text-3xl font-bold mb-8">Add Movie</h1>
//             </div>

//             <form onSubmit={handleSubmit} className="max-w-5xl space-y-5">
//                 <div>
//                     <label>Title</label>
//                     <input
//                         type="text"
//                         name="title"
//                         value={movie.title}
//                         required
//                         onChange={handleChange}
//                         className="w-full p-3 mt-1 rounded bg-gray-800"
//                     />
//                 </div>

//                 <div>
//                     <label>Poster</label>
//                     <input
//                         type="url"
//                         name="poster"
//                         value={movie.poster}
//                         onChange={handleChange}
//                         className="w-full p-3 mt-1 rounded bg-gray-800"
//                     />
//                 </div>

//                 <div>
//                     <label>Language</label>
//                     <input
//                         type="text"
//                         name="language"
//                         value={movie.language}
//                         required
//                         onChange={handleChange}
//                         className="w-full p-3 mt-1 rounded bg-gray-800"
//                     />
//                 </div>

//                 <div>
//                     <label>Genre</label>
//                     <input
//                         type="text"
//                         name="genre"
//                         value={movie.genre}
//                         onChange={handleChange}
//                         className="w-full p-3 mt-1 rounded bg-gray-800"
//                     />
//                 </div>


//                 <div className="grid grid-cols-2 gap-5">
//                     <div>
//                         <label>Duration</label>
//                         <input
//                             type="number"
//                             name="duration"
//                             value={movie.duration}
//                             required
//                             min="1"
//                             onChange={handleChange}
//                             className="w-full p-3 mt-1 rounded bg-gray-800"
//                         />
//                     </div>

//                     <div>
//                         <label>IMDb Rating</label>
//                         <input
//                             type="number"
//                             name="imdbRating"
//                             value={movie.imdbRating}
//                             min="1"
//                             step="0.1"
//                             max="10"
//                             onChange={handleChange}
//                             className="w-full p-3 mt-1 rounded bg-gray-800"
//                         />
//                     </div>
//                 </div>

//                 <div>
//                     <label>Release Date</label>
//                     <input
//                         type="date"
//                         name="releaseDate"
//                         value={movie.releaseDate}
//                         required
//                         onChange={handleChange}
//                         className="w-full p-3 mt-1 rounded bg-gray-800"
//                     />
//                 </div>

//                 <div>
//                     <label>Certificate</label>
//                     <input
//                         type="text"
//                         name="certificate"
//                         value={movie.certificate}
//                         onChange={handleChange}
//                         placeholder="Enter a valid certificate enum value"
//                         className="w-full p-3 mt-1 rounded bg-gray-800"
//                     />
//                 </div>

//                 <div>
//                     <label>Director</label>
//                     <input
//                         type="text"
//                         name="director"
//                         value={movie.director}
//                         onChange={handleChange}
//                         className="w-full p-3 mt-1 rounded bg-gray-800"
//                     />
//                 </div>

//                 <div>
//                     <label>Description</label>
//                     <textarea
//                         name="description"
//                         value={movie.description}
//                         onChange={handleChange}
//                         rows="5"
//                         className="w-full p-3 mt-1 rounded bg-gray-800"
//                     />
//                 </div>
//                 {error && (
//                     <p className="text-red-400">{error}</p>
//                 )}

//                 {success && (
//                     <p className="text-green-400">{success}</p>
//                 )}

//                 <button 
//                     type='submit'
//                     disabled={loading}
//                     className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg">
//                         {loading ? "Adding Movie... ": "Add Movie"}
//                 </button>

//             </form>

//         </div>
//     )
// }

// export default AddMovie
