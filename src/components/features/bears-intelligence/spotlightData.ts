export type SpotlightKind = 'split' | 'stat-slam' | 'streak';
export type SubjectType = 'player' | 'team';

export interface SpotlightMetric {
  label: string;
  value: string;
  context?: string;
}

export interface SpotlightWeek {
  week: number;
  value: number;
  label?: string;
}

export interface SpotlightEntry {
  id: string;
  kind: SpotlightKind;
  subjectType: SubjectType;
  subjectId: string;
  season?: number;
  headline: string;
  primaryMetric: SpotlightMetric;
  comparison?: SpotlightMetric;
  supportingFacts?: SpotlightMetric[];
  artworkRef?: string;
  weeks?: SpotlightWeek[];
  streakLength?: number;
  streakDirection?: 'up' | 'down';
  sourceRefs: string[];
  definitionVersion: string;
  asOf: string;
}

export const SAMPLE_SPOTLIGHTS: SpotlightEntry[] = [
  {
    id: 'cw-rating-split',
    kind: 'split',
    subjectType: 'player',
    subjectId: '4431611',
    season: 2026,
    headline: 'Williams vs the league',
    primaryMetric: {label: 'Caleb Williams', value: '98.1', context: 'Passer rating'},
    comparison: {label: 'NFL average', value: '90.4', context: 'Passer rating'},
    supportingFacts: [
      {label: 'Attempts', value: '487'},
      {label: 'Comp %', value: '67.4%'},
      {label: 'TD / INT', value: '20 / 6'},
    ],
    sourceRefs: ['https://nflreadr.nflverse.com/articles/dictionary_pbp.html'],
    definitionVersion: '2026-11',
    asOf: '2026-11-27',
  },
  {
    id: 'cw-rating-slam',
    kind: 'stat-slam',
    subjectType: 'player',
    subjectId: '4431611',
    season: 2026,
    headline: 'Franchise quarterback',
    primaryMetric: {label: 'Pass yards', value: '2,978', context: '2026 regular season'},
    supportingFacts: [
      {label: 'Touchdowns', value: '20'},
      {label: 'Passer rating', value: '98.1'},
      {label: 'Games started', value: '14'},
    ],
    artworkRef: 'caleb-williams-18',
    sourceRefs: ['https://nflreadr.nflverse.com/articles/dictionary_pbp.html'],
    definitionVersion: '2026-11',
    asOf: '2026-11-27',
  },
  {
    id: 'cw-rating-streak',
    kind: 'streak',
    subjectType: 'player',
    subjectId: '4431611',
    season: 2026,
    headline: 'Passer rating by week',
    primaryMetric: {label: 'Current streak', value: '3 games', context: 'Rating ≥ 90'},
    comparison: {label: 'Season avg', value: '90.4'},
    weeks: [
      {week:1,value:72,label:'72.0'},{week:2,value:85,label:'85.1'},
      {week:3,value:62,label:'62.4'},{week:4,value:94,label:'94.0'},
      {week:5,value:79,label:'79.3'},{week:6,value:56,label:'56.2'},
      {week:7,value:89,label:'89.5'},{week:8,value:96,label:'96.1'},
      {week:9,value:67,label:'67.8'},{week:10,value:83,label:'83.4'},
      {week:11,value:76,label:'76.2'},{week:12,value:92,label:'92.0'},
    ],
    streakLength: 3,
    streakDirection: 'up',
    sourceRefs: ['https://nflreadr.nflverse.com/articles/dictionary_pbp.html'],
    definitionVersion: '2026-11',
    asOf: '2026-11-27',
  },
];
