import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getMyBookings } from '../services/customerService';
import Header from '../components/Header';
import { formatDate, formatShowTime } from '../utils/movieFormat';
import { formatShowFormat } from '../utils/showFormat';

function formatLanguageLabel(language) {
  if (!language) return '';
  const str = String(language).trim();
  if (str === str.toUpperCase() || str.includes('_')) {
    return str
      .toLowerCase()
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
  return str;
}

function formatStatusLabel(status) {
  if (!status) return '';
  const str = String(status).trim();
  if (str === str.toUpperCase() || str.includes('_')) {
    return str
      .toLowerCase()
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
  return str;
}

function getStatusBadgeStyle(status) {
  const normalized = String(status || '').trim().toUpperCase();
  if (normalized === 'CONFIRMED' || normalized === 'BOOKED') {
    return 'border-emerald-400/35 bg-emerald-950/60 text-emerald-300';
  }
  if (normalized === 'CANCELLED' || normalized === 'FAILED') {
    return 'border-rose-400/35 bg-rose-950/60 text-rose-300';
  }
  if (normalized === 'PENDING') {
    return 'border-amber-400/35 bg-amber-950/60 text-amber-300';
  }
  return 'border-violet-400/35 bg-violet-900/60 text-violet-200';
}

function BookingCard({ booking, onOpen }) {
  const [imageError, setImageError] = useState(false);

  const formattedLanguage = formatLanguageLabel(booking.showLanguage);
  const formattedFormat = booking.showFormat
    ? formatShowFormat(booking.showFormat)
    : '';
  const statusLabel = formatStatusLabel(booking.bookingStatus);
  const statusStyle = getStatusBadgeStyle(booking.bookingStatus);

  const handleActivate = () => {
    if (booking.bookingId != null) {
      onOpen(booking.bookingId);
    }
  };

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={handleActivate}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleActivate();
        }
      }}
      className="group flex cursor-pointer flex-col gap-4 rounded-2xl border border-violet-500/20 bg-purple-950/60 p-4 shadow-lg shadow-purple-950/50 transition-all duration-200 hover:-translate-y-0.5 hover:border-fuchsia-400/45 hover:bg-purple-950/80 hover:shadow-violet-900/40 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/50 sm:flex-row sm:items-center sm:p-5"
    >
      {/* Poster */}
      <div className="aspect-[2/3] w-20 shrink-0 overflow-hidden rounded-xl border border-violet-400/25 bg-purple-900/40 sm:w-24">
        {imageError || !booking.poster ? (
          <div className="flex h-full w-full items-center justify-center bg-violet-950 p-2 text-center text-[11px] font-medium text-violet-300/70">
            No Poster
          </div>
        ) : (
          <img
            src={booking.poster}
            alt={booking.title || 'Movie poster'}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}
      </div>

      {/* Main Details */}
      <div className="flex flex-1 flex-col justify-between gap-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-violet-50 transition-colors group-hover:text-fuchsia-200 sm:text-xl">
                {booking.title || 'Untitled Movie'}
              </h2>
              {booking.bookingId != null && (
                <span className="rounded-md border border-violet-500/25 bg-violet-950/70 px-2 py-0.5 font-mono text-xs font-semibold text-violet-300">
                  #{booking.bookingId}
                </span>
              )}
            </div>

            {(booking.name || booking.city || booking.screenName) && (
              <p className="mt-1 text-xs text-violet-300/80 sm:text-sm">
                {[booking.name, booking.city].filter(Boolean).join(', ')}
                {booking.screenName && (
                  <span className="text-violet-300/60">
                    {' '}
                    · {booking.screenName}
                  </span>
                )}
              </p>
            )}
          </div>

          {statusLabel && (
            <span
              className={`rounded-full border px-3 py-0.5 text-xs font-semibold tracking-wide ${statusStyle}`}
            >
              {statusLabel}
            </span>
          )}
        </div>

        {/* Show Date, Time, Language/Format & Seats Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-violet-500/15 pt-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {booking.showDate && (
              <span className="rounded-lg border border-violet-500/20 bg-violet-950/60 px-2.5 py-1 font-medium text-violet-100">
                {formatDate(booking.showDate)}
              </span>
            )}

            {booking.showTime && (
              <span className="rounded-lg border border-violet-500/20 bg-violet-950/60 px-2.5 py-1 font-semibold text-fuchsia-300">
                {formatShowTime(booking.showTime)}
              </span>
            )}

            {formattedLanguage && (
              <span className="rounded-lg border border-violet-400/20 bg-violet-900/60 px-2.5 py-1 font-medium text-violet-100">
                {formattedLanguage}
              </span>
            )}

            {formattedFormat && (
              <span className="rounded-lg border border-fuchsia-400/30 bg-fuchsia-950/50 px-2.5 py-1 font-semibold text-fuchsia-200">
                {formattedFormat}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            {booking.totalSeatsCount != null && (
              <span className="rounded-full border border-amber-400/25 bg-amber-950/35 px-3 py-0.5 text-xs font-semibold text-amber-300">
                {booking.totalSeatsCount}{' '}
                {booking.totalSeatsCount === 1 ? 'Ticket' : 'Tickets'}
              </span>
            )}

            <span className="text-xs font-semibold text-fuchsia-300 transition-transform duration-200 group-hover:translate-x-0.5">
              View Details →
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

function MyBookings() {
  const { token } = useAuth();
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadBookings() {
      try {
        setLoading(true);
        setError('');

        const result = await getMyBookings(token);
        if (!isMounted) return;

        const list = Array.isArray(result)
          ? result
          : Array.isArray(result?.bookings)
            ? result.bookings
            : [];
        setBookings(list);
      } catch (err) {
        if (!isMounted) return;
        setError(err?.message || 'Unable to load your bookings.');
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    if (token) {
      loadBookings();
    } else {
      setLoading(false);
      setError('Please log in to view your bookings.');
    }

    return () => {
      isMounted = false;
    };
  }, [token]);

  const handleOpenBooking = (bookingId) => {
    navigate(`/booking/${bookingId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#120724] via-[#1a0b33] to-[#0f061c] text-violet-100">
      <Header />

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-10">
        {/* Page Header */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-violet-50 sm:text-3xl">
              My Bookings
            </h1>
            <p className="mt-1 text-sm text-violet-300/75">
              Select any booking to view your tickets, seats, and payment receipt.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/profile')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-violet-500/25 bg-purple-950/60 px-4 py-2 text-sm font-medium text-violet-200 transition hover:border-violet-400/50 hover:bg-violet-900/40 hover:text-white"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Profile</span>
          </button>
        </div>

        {/* Content States */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="flex items-center gap-4 rounded-2xl border border-violet-500/20 bg-purple-950/55 p-5"
              >
                <div className="h-32 w-22 shrink-0 animate-pulse rounded-xl bg-violet-900/40" />
                <div className="flex-1 space-y-3">
                  <div className="h-6 w-1/2 animate-pulse rounded-lg bg-violet-900/40" />
                  <div className="h-4 w-1/3 animate-pulse rounded bg-violet-900/35" />
                  <div className="h-7 w-2/3 animate-pulse rounded-lg bg-violet-900/30" />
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
              Could Not Load Bookings
            </h2>
            <p className="mt-2 text-sm text-violet-200/80">{error}</p>
            <div className="mt-6 flex items-center justify-center gap-3">
              {!token ? (
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center rounded-xl border border-fuchsia-300/40 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-fuchsia-900/40 transition hover:from-violet-500 hover:via-purple-500 hover:to-fuchsia-500"
                >
                  Login
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="cursor-pointer rounded-xl border border-violet-400/30 bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-500"
                >
                  Try Again
                </button>
              )}
              <Link
                to="/"
                className="rounded-xl border border-violet-500/25 bg-purple-900/50 px-5 py-2.5 text-sm font-medium text-violet-200 transition hover:bg-purple-900/80"
              >
                Home
              </Link>
            </div>
          </div>
        ) : bookings.length === 0 ? (
          <div className="rounded-2xl border border-violet-500/20 bg-purple-950/55 p-12 text-center shadow-xl shadow-purple-950/45">
            <h2 className="text-xl font-bold text-violet-50">
              No Bookings Yet
            </h2>
            <p className="mt-2 text-sm text-violet-300/75">
              You haven&apos;t booked any movie tickets yet. Explore now showing
              movies to grab your seats.
            </p>
            <Link
              to="/"
              className="mt-6 inline-flex items-center justify-center rounded-xl border border-fuchsia-300/40 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-6 py-3 text-sm font-bold tracking-wide text-white shadow-lg shadow-fuchsia-900/45 transition hover:from-violet-500 hover:via-purple-500 hover:to-fuchsia-500"
            >
              Browse Movies
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking, idx) => (
              <BookingCard
                key={booking.bookingId ?? idx}
                booking={booking}
                onOpen={handleOpenBooking}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyBookings;
