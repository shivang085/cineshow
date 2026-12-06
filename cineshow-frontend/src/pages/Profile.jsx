
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getProfileDetails } from '../services/customerService';
import Header from '../components/Header';
import { formatDate } from '../utils/movieFormat';

const GENDER_LABELS = {
  M: 'Male',
  F: 'Female',
  O: 'Other',
  MALE: 'Male',
  FEMALE: 'Female',
  OTHER: 'Other',
};

function formatGender(gender) {
  if (!gender) return 'Not specified';
  const normalized = String(gender).trim().toUpperCase();
  return GENDER_LABELS[normalized] || gender;
}

function Profile() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadProfile() {
      try {
        setLoading(true);
        setError('');

        const data = await getProfileDetails(token);
        if (!isMounted) return;
        setProfile(data);
      } catch (err) {
        if (!isMounted) return;
        setError(err?.message || 'Unable to load profile details.');
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    if (token) {
      loadProfile();
    } else {
      setLoading(false);
      setError('Please log in to view your profile.');
    }

    return () => {
      isMounted = false;
    };
  }, [token]);

  const handleLogout = () => {
    if (typeof logout === 'function') {
      logout();
    }
    navigate('/login', { replace: true });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#120724] via-[#1a0b33] to-[#0f061c] text-violet-100">
        <Header />
        <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
          <div className="h-32 animate-pulse rounded-2xl border border-violet-500/20 bg-purple-950/60" />
          <div className="h-56 animate-pulse rounded-2xl border border-violet-500/20 bg-purple-950/50" />
          <div className="h-44 animate-pulse rounded-2xl border border-violet-500/20 bg-purple-950/50" />
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#120724] via-[#1a0b33] to-[#0f061c] text-violet-100">
        <Header />
        <div className="px-4 py-16 sm:px-6">
          <div
            role="alert"
            className="mx-auto max-w-md rounded-2xl border border-rose-400/30 bg-purple-950/70 p-8 text-center shadow-xl shadow-purple-950/60"
          >
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-rose-400/30 bg-rose-950/50 text-rose-300">
              !
            </div>
            <h1 className="text-xl font-bold text-violet-50">
              Profile Unavailable
            </h1>
            <p className="mt-2 text-sm text-violet-200/80">
              {error || 'Could not retrieve your account details.'}
            </p>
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
        </div>
      </div>
    );
  }

  const fullName = [profile.firstName, profile.middleName, profile.lastName]
    .filter(Boolean)
    .join(' ')
    .trim();

  const initials = [profile.firstName?.[0], profile.lastName?.[0]]
    .filter(Boolean)
    .join('')
    .toUpperCase() || 'U';

  const fullAddress = [
    profile.houseNo,
    profile.street,
    profile.area,
    profile.city,
    profile.state,
    profile.pinCode,
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#120724] via-[#1a0b33] to-[#0f061c] text-violet-100">
      <Header />

      <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6 lg:py-10">
        {/* Profile Hero Card */}
        <section className="flex flex-col justify-between gap-5 rounded-2xl border border-violet-500/20 bg-purple-950/60 p-6 shadow-xl shadow-purple-950/50 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-fuchsia-300/35 bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 text-xl font-bold tracking-wider text-white shadow-lg shadow-fuchsia-900/40">
              {initials}
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-violet-50 sm:text-3xl">
                {fullName || 'Cineshow Member'}
              </h1>
              {profile.email && (
                <p className="mt-0.5 text-sm text-violet-300/80">
                  {profile.email}
                </p>
              )}
              {profile.userId != null && (
                <span className="mt-2 inline-block rounded-full border border-violet-400/25 bg-violet-950/70 px-3 py-0.5 text-xs font-medium text-violet-300">
                  User ID: #{profile.userId}
                </span>
              )}
            </div>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/myBookings')}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-fuchsia-300/40 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-5 py-2.5 text-sm font-bold tracking-wide text-white shadow-lg shadow-fuchsia-900/45 transition-all duration-200 hover:scale-[1.02] hover:from-violet-500 hover:via-purple-500 hover:to-fuchsia-500 active:scale-[0.98]"
            >
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
                />
              </svg>
              <span>My Bookings</span>
            </button>

            {typeof logout === 'function' && (
              <button
                type="button"
                onClick={handleLogout}
                className="cursor-pointer rounded-xl border border-violet-500/25 bg-purple-900/45 px-4 py-2.5 text-sm font-semibold text-violet-200 transition hover:border-rose-400/40 hover:bg-rose-950/45 hover:text-rose-200"
              >
                Logout
              </button>
            )}
          </div>
        </section>

        {/* Personal Details */}
        <section className="rounded-2xl border border-violet-500/20 bg-purple-950/60 p-6 shadow-xl shadow-purple-950/50">
          <h2 className="text-lg font-bold text-violet-50">Personal Details</h2>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300/70">
                First Name
              </p>
              <p className="mt-1 text-sm font-semibold text-violet-50">
                {profile.firstName || 'N/A'}
              </p>
            </div>

            <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300/70">
                Middle Name
              </p>
              <p className="mt-1 text-sm font-semibold text-violet-50">
                {profile.middleName || '—'}
              </p>
            </div>

            <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300/70">
                Last Name
              </p>
              <p className="mt-1 text-sm font-semibold text-violet-50">
                {profile.lastName || 'N/A'}
              </p>
            </div>

            <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300/70">
                Date of Birth
              </p>
              <p className="mt-1 text-sm font-semibold text-violet-50">
                {profile.dob ? formatDate(profile.dob) : 'Not specified'}
              </p>
            </div>

            <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300/70">
                Gender
              </p>
              <p className="mt-1 text-sm font-semibold text-violet-50">
                {formatGender(profile.gender)}
              </p>
            </div>

            <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300/70">
                Phone Number
              </p>
              <p className="mt-1 text-sm font-semibold text-violet-50">
                {profile.phoneNo || 'Not specified'}
              </p>
            </div>

            <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3.5 sm:col-span-2 lg:col-span-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300/70">
                Email Address
              </p>
              <p className="mt-1 text-sm font-semibold text-violet-50">
                {profile.email || 'Not specified'}
              </p>
            </div>
          </div>
        </section>

        {/* Address Details */}
        <section className="rounded-2xl border border-violet-500/20 bg-purple-950/60 p-6 shadow-xl shadow-purple-950/50">
          <h2 className="text-lg font-bold text-violet-50">Address</h2>

          {fullAddress && (
            <p className="mt-2 rounded-xl border border-violet-500/15 bg-violet-950/40 px-4 py-2.5 text-sm text-violet-200/90">
              {fullAddress}
            </p>
          )}

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300/70">
                House / Flat No.
              </p>
              <p className="mt-1 text-sm font-semibold text-violet-50">
                {profile.houseNo || '—'}
              </p>
            </div>

            <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300/70">
                Street
              </p>
              <p className="mt-1 text-sm font-semibold text-violet-50">
                {profile.street || '—'}
              </p>
            </div>

            <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300/70">
                Area / Locality
              </p>
              <p className="mt-1 text-sm font-semibold text-violet-50">
                {profile.area || '—'}
              </p>
            </div>

            <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300/70">
                City
              </p>
              <p className="mt-1 text-sm font-semibold text-violet-50">
                {profile.city || '—'}
              </p>
            </div>

            <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300/70">
                State
              </p>
              <p className="mt-1 text-sm font-semibold text-violet-50">
                {profile.state || '—'}
              </p>
            </div>

            <div className="rounded-xl border border-violet-500/20 bg-violet-950/50 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300/70">
                PIN Code
              </p>
              <p className="mt-1 text-sm font-semibold text-violet-50">
                {profile.pinCode || '—'}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Profile;
