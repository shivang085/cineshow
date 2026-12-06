import React from 'react';
import { formatShowFormat } from '../utils/showFormat';
import { useNavigate } from 'react-router-dom';
import { formatShowTime } from '../utils/movieFormat';

function formatLanguageLabel(language) {
  if (!language) return '';
  const str = String(language).trim();
  // Format ALL_CAPS or snake_case enums (e.g., "HINDI" -> "Hindi", "TAMIL_DUBBED" -> "Tamil Dubbed")
  if (str === str.toUpperCase() || str.includes('_')) {
    return str
      .toLowerCase()
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
  return str;
}

function ShowPill({ show }) {
  const navigate = useNavigate();

  if (!show) return null;

  const formattedLanguage = formatLanguageLabel(show.showLanguage);
  const formattedFormat = show.showFormat
    ? formatShowFormat(show.showFormat)
    : '';

  const handleShowSelect = () => {
    const targetShowId = show.showId ?? show.id;
    if (targetShowId) {
      navigate(`/seats/${targetShowId}`);
    }
  };

  return (
    <button
      type="button"
      onClick={handleShowSelect}
      className="group flex min-h-[76px] w-full cursor-pointer flex-col items-center justify-center rounded-xl border border-violet-400/30 bg-violet-950/60 px-3 py-2.5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-fuchsia-300/60 hover:bg-gradient-to-b hover:from-violet-600/80 hover:to-purple-700/80 hover:shadow-md hover:shadow-violet-800/40 active:scale-[0.98]"
    >
      <span className="text-base font-bold tracking-wide text-violet-50 group-hover:text-white">
        {formatShowTime(show.showTime)}
      </span>

      {(formattedLanguage || formattedFormat) && (
        <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5 text-xs font-semibold leading-none">
          {formattedLanguage && (
            <span className="rounded-md border border-violet-400/20 bg-violet-900/80 px-2 py-1 text-violet-100 group-hover:border-white/25 group-hover:bg-white/15 group-hover:text-white">
              {formattedLanguage}
            </span>
          )}
          {formattedFormat && (
            <span className="rounded-md border border-fuchsia-400/35 bg-fuchsia-950/55 px-2 py-1 tracking-wide text-fuchsia-200 group-hover:border-white/40 group-hover:bg-white/20 group-hover:text-white">
              {formattedFormat}
            </span>
          )}
        </div>
      )}
    </button>
  );
}

export default ShowPill;