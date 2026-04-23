export function formatINR(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function getStatus(roas) {
  if (roas >= 2) return 'SCALE';
  if (roas >= 1) return 'IMPROVE';
  return 'PAUSE';
}
