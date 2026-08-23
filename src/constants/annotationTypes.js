export const ANNOTATION_TYPES = {
  NAVARASA: 'navarasa',
  VALENCE: 'valence',
  AROUSAL: 'arousal',
}

export const NAVARASA = [
  { id: 'shringara', name: 'Shringara', gloss: 'Love / Beauty', color: '#f472b6' },
  { id: 'hasya', name: 'Hasya', gloss: 'Joy / Amusement', color: '#2dd4bf' },
  { id: 'karuna', name: 'Karuna', gloss: 'Compassion / Sorrow', color: '#60a5fa' },
  { id: 'raudra', name: 'Raudra', gloss: 'Anger / Fury', color: '#f87171' },
  { id: 'veera', name: 'Veera', gloss: 'Courage / Pride', color: '#fb923c' },
  { id: 'bhayanaka', name: 'Bhayanaka', gloss: 'Fear / Anxiety', color: '#a78bfa' },
  { id: 'bibhatsa', name: 'Bibhatsa', gloss: 'Disgust / Aversion', color: '#84cc16' },
  { id: 'adbhuta', name: 'Adbhuta', gloss: 'Wonder / Awe', color: '#fbbf24' },
  { id: 'shanta', name: 'Shanta', gloss: 'Peace / Tranquility', color: '#e5e7eb' },
]

export const LISTEN_DURATIONS = [
  { id: 30, label: '30 seconds', seconds: 30 },
  { id: 60, label: '1 minute', seconds: 60 },
  { id: 120, label: '2 minutes', seconds: 120 },
  { id: 'full', label: 'Entire track', seconds: null },
]

export const GENRES = ['Electronic', 'Classical', 'Jazz', 'Rock', 'Pop', 'Ambient']
