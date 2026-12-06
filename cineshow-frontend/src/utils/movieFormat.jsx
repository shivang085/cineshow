
// 1. Certificate enum -> readable label
const CERTIFICATE_LABELS = {
  U: 'U',
  UA_7_PLUS: 'UA 7+',
  UA_13_PLUS: 'UA 13+',
  UA_16_PLUS: 'UA 16+',
  A: 'A',
};

export function formatCertificate(cert) {
  if (!cert) return '';
  const normalized = String(cert).trim().toUpperCase();
  return CERTIFICATE_LABELS[normalized] ?? normalized.replaceAll('_', ' ');
}

// 2. YYYY-MM-DD -> readable date (e.g., "6 Dec 2026")
// Parsed as local calendar date (y, m - 1, d) so YYYY-MM-DD never shifts by a day in any timezone
export function formatDate(dateStr, options = { day: 'numeric', month: 'short', year: 'numeric' }) {
  if (!dateStr) return '';

  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(dateStr).trim());
  let dateObj;

  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]) - 1;
    const day = Number(match[3]);
    dateObj = new Date(year, month, day);
  } else {
    dateObj = new Date(dateStr);
  }

  if (Number.isNaN(dateObj.getTime())) return String(dateStr);

  return new Intl.DateTimeFormat('en-IN', options).format(dateObj);
}

// 3. Duration in minutes -> "Xh Ym" (or "Xh" / "Ym")
export function formatDuration(minutes) {
  const mins = Number(minutes);
  if (!Number.isFinite(mins) || mins <= 0) return '';

  const wholeMins = Math.round(mins);
  const hours = Math.floor(wholeMins / 60);
  const remMins = wholeMins % 60;

  if (hours === 0) return `${remMins}m`;
  if (remMins === 0) return `${hours}h`;
  return `${hours}h ${remMins}m`;
}

// 4. 24-hour time ("14:30:00" or "14:30") -> readable 12-hour format ("2:30 PM")
export function formatShowTime(timeStr) {
  if (!timeStr) return '';

  const parts = String(timeStr).trim().split(':');
  if (parts.length < 2) return String(timeStr);

  const hours24 = Number(parts[0]);
  const minutes = Number(parts[1]);

  if (
    Number.isNaN(hours24) ||
    Number.isNaN(minutes) ||
    hours24 < 0 ||
    hours24 > 23 ||
    minutes < 0 ||
    minutes > 59
  ) {
    return String(timeStr);
  }

  const period = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const paddedMins = String(minutes).padStart(2, '0');

  return `${hours12}:${paddedMins} ${period}`;
}
