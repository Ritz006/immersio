export const HERO = {
  mixerImage:
    'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=900&q=80',
  studioImage:
    'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=1800&q=80',
}

export const STATS = [
  { value: '48,290', label: 'TRACKS LABELED', tone: 'cyan' },
  { value: '1,240', label: 'ACTIVE ANNOTATORS', tone: 'coral' },
  { value: '92.4%', label: 'CONSENSUS ACCURACY', tone: 'cyan' },
]

export const QUEUE_TRACKS = [
  {
    id: '1',
    title: 'Midnight City Synthesis',
    meta: 'Electronics • 120 BPM',
    xp: '2x XP',
    xpTone: 'coral',
    art: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: '2',
    title: 'Velvet Oscillator',
    meta: 'Synthwave • 104 BPM',
    xp: '1.5x XP',
    xpTone: 'cyan',
    art: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: '3',
    title: 'Temple Harmonics',
    meta: 'Classical • 86 BPM',
    xp: '3x XP',
    xpTone: 'coral',
    art: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=200&q=80',
  },
]

export const MISSION = {
  title: 'THE MONSOON RAGATHON',
  description:
    'Annotate 50 tracks from the South Asian Classical archive focusing on Raag Malhar variations. High complexity.',
  endsIn: 'Ends in 48h',
  reward: '+5000 XP',
  progressLabel: '22/50 tracks',
  progress: 22 / 50,
}

export const RESEARCHER = {
  name: 'Alex Mercer',
  title: 'Acoustic Analyst III',
  nextRank: 'Sonic Architect',
  xpNeeded: '8,450 XP needed',
  rankProgress: 0.62,
  streak: '14',
  annotations: '1.2k',
  avatar: '/profile-avatar.jpg',
}
