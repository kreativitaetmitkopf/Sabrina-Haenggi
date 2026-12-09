// Merkt sich, über welche Kampagne (z.B. Wochenblatt, Facebook) jemand
// zum ersten Mal auf die Seite kam, damit Anfragen später zugeordnet werden können.
const KEY = 'first-touch-source';

export const captureSource = (search: string) => {
  try {
    const params = new URLSearchParams(search);
    const utm = params.get('utm_source');
    if (utm && !localStorage.getItem(KEY)) {
      const clean = utm.toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 30);
      if (clean) localStorage.setItem(KEY, clean);
    }
  } catch {
    // nicht kritisch
  }
};

export const getSource = (): string => {
  try {
    return localStorage.getItem(KEY) || '';
  } catch {
    return '';
  }
};

export const withSource = (base: string) => {
  const s = getSource();
  return s ? `${base}__${s}` : base;
};
