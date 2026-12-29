export interface MetricDefinition {
  id: string;
  label: string;
  unit?: string;
  definition: string;
  formula?: string;
  denominator?: string;
  exclusions?: string;
  sourceUrl: string;
  version: string;
}

export const METRIC_DEFINITIONS: Record<string, MetricDefinition> = {
  epa_per_att: {
    id: 'epa_per_att',
    label: 'EPA / attempt',
    unit: 'points per attempt',
    definition: 'Average Expected Points Added per pass attempt. EPA measures the change in scoring probability a play produces — positive means the offense improved its position, negative means it hurt it.',
    formula: 'Sum of EPA on attempts with recorded EPA ÷ attempts with recorded EPA',
    denominator: 'Pass attempts with a non-missing EPA value',
    exclusions: 'Sacks, two-point attempts, and plays missing EPA from the source dataset.',
    sourceUrl: 'https://www.opensourcefootball.com/posts/2020-09-28-nflfastr-ep-wp-and-cp-models/',
    version: '2026-11',
  },
  epa_per_carry: {
    id: 'epa_per_carry',
    label: 'EPA / carry',
    unit: 'points per carry',
    definition: 'Average Expected Points Added per rushing attempt. Measures whether a carry moved the drive forward in terms of scoring probability, independent of raw yardage.',
    formula: 'Sum of EPA on carries with recorded EPA ÷ carries with recorded EPA',
    denominator: 'Rush attempts with a non-missing EPA value',
    exclusions: 'QB kneels, two-point attempts, and carries missing EPA.',
    sourceUrl: 'https://www.opensourcefootball.com/posts/2020-09-28-nflfastr-ep-wp-and-cp-models/',
    version: '2026-11',
  },
  success_rate: {
    id: 'success_rate',
    label: 'Success rate',
    unit: '%',
    definition: 'The share of carries that produced positive EPA. A "successful" rush advances the drive\'s scoring probability regardless of raw yardage — a 2-yard gain on 3rd-and-1 succeeds; a 4-yard gain on 3rd-and-8 does not.',
    formula: 'Carries with EPA > 0 ÷ carries with recorded EPA × 100',
    denominator: 'Rush attempts with a non-missing EPA value',
    exclusions: 'Carries missing EPA are excluded from both numerator and denominator.',
    sourceUrl: 'https://www.opensourcefootball.com/posts/2020-09-28-nflfastr-ep-wp-and-cp-models/',
    version: '2026-11',
  },
  passer_rating: {
    id: 'passer_rating',
    label: 'Passer rating',
    unit: 'rating (0 – 158.3)',
    definition: 'The NFL\'s official efficiency composite for a quarterback. It combines four equally weighted components — completion percentage, yards per attempt, touchdown rate, and interception rate — each clamped to a 0–2.375 range before averaging.',
    formula: '(clamp(comp/att − 0.3, ×5) + clamp(yds/att − 3, ×0.25) + clamp(td/att, ×20) + clamp(2.375 − int/att, ×25)) ÷ 6 × 100',
    denominator: 'Pass attempts (sacks excluded from denominator)',
    exclusions: 'Sacks and two-point attempts are excluded.',
    sourceUrl: 'https://operations.nfl.com/the-game/history-of-the-game/stats-explained/',
    version: '2026-11',
  },
  completion_pct: {
    id: 'completion_pct',
    label: 'Completion %',
    unit: '%',
    definition: 'The share of pass attempts that were caught by a receiver.',
    formula: 'Completions ÷ attempts × 100',
    denominator: 'Pass attempts (sacks excluded)',
    exclusions: 'Sacks and two-point attempts.',
    sourceUrl: 'https://nflreadr.nflverse.com/articles/dictionary_pbp.html',
    version: '2026-11',
  },
  vs_league: {
    id: 'vs_league',
    label: 'vs league avg',
    unit: 'pp (percentage points)',
    definition: 'This player\'s completion rate minus the league average in the same depth zone and direction, in percentage points. Positive means above average; negative means below.',
    formula: 'Player completion % − league completion % for this depth / direction zone',
    denominator: 'All qualifying pass attempts league-wide with recorded air yards and location',
    exclusions: 'Plays with missing air yards or unclassified direction are excluded from both values.',
    sourceUrl: 'https://nflreadr.nflverse.com/articles/dictionary_pbp.html',
    version: '2026-11',
  },
  ypc: {
    id: 'ypc',
    label: 'Yards per carry',
    unit: 'yards',
    definition: 'Average rushing yards gained per carry.',
    formula: 'Total rushing yards ÷ attempts',
    denominator: 'Rush attempts with a recorded rusher ID and rushing yards',
    exclusions: 'QB kneels and two-point attempts.',
    sourceUrl: 'https://nflreadr.nflverse.com/articles/dictionary_pbp.html',
    version: '2026-11',
  },
  league_ypc: {
    id: 'league_ypc',
    label: 'League YPC',
    unit: 'yards',
    definition: 'The league-wide average yards per carry in this run gap, computed across all rushers with a recorded location and yards value. Used as a context benchmark for this corridor.',
    formula: 'Total yards in this gap league-wide ÷ total attempts in this gap league-wide',
    denominator: 'All rush attempts in this gap with a recorded location and rushing yards',
    exclusions: 'Unknown-gap carries and plays missing run location.',
    sourceUrl: 'https://nflreadr.nflverse.com/articles/dictionary_pbp.html',
    version: '2026-11',
  },
  adot: {
    id: 'adot',
    label: 'Avg depth of target',
    unit: 'yards (air)',
    definition: 'Average air yards on targeted pass attempts — how far downfield the ball travels before reaching (or missing) the receiver. Higher ADOT signals a deeper route tree.',
    formula: 'Sum of air yards on targets with recorded air yards ÷ number of such targets',
    denominator: 'Targets with a non-missing air yards value',
    exclusions: 'Targets with missing air yards are excluded from the average.',
    sourceUrl: 'https://nflreadr.nflverse.com/articles/dictionary_pbp.html',
    version: '2026-11',
  },
  yac: {
    id: 'yac',
    label: 'Yards after catch',
    unit: 'yards',
    definition: 'Average yards gained by the receiver after the moment of the catch. Separates the receiver\'s run-after-catch ability from the depth of the route.',
    formula: 'Total YAC on completions with recorded YAC ÷ such completions',
    denominator: 'Completions with a non-missing YAC value',
    exclusions: 'Receptions with missing YAC are excluded from the average.',
    sourceUrl: 'https://nflreadr.nflverse.com/articles/dictionary_pbp.html',
    version: '2026-11',
  },
};

export function getMetric(id: string): MetricDefinition | undefined {
  return METRIC_DEFINITIONS[id];
}
