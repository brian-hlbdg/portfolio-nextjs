export const DIST_LABELS = ['1','2–3','4–6','7–10','11+'] as const;
export const DOWN_LABELS = ['1st','2nd','3rd','4th'] as const;

export interface SituationalCell {
  down: 1|2|3|4;
  distanceBand: 0|1|2|3|4;
  chiPlays: number;
  chiYardsPerPlay: number|null;
  chiFirstDownRate: number|null;
  chiEpa: number|null;
  leaguePlays: number;
  leagueYardsPerPlay: number|null;
  leagueFirstDownRate: number|null;
  leagueEpa: number|null;
}

export interface SituationalData {
  cells: SituationalCell[];
}

export type SituationalMetric = 'epa'|'yards'|'firstDown';

export const METRIC_LABELS: Record<SituationalMetric,string> = {
  epa: 'EPA / play',
  yards: 'Yards / play',
  firstDown: 'First down %',
};

export function chiValue(c: SituationalCell, m: SituationalMetric): number|null {
  return m==='epa'?c.chiEpa : m==='yards'?c.chiYardsPerPlay : c.chiFirstDownRate;
}
export function leagueValue(c: SituationalCell, m: SituationalMetric): number|null {
  return m==='epa'?c.leagueEpa : m==='yards'?c.leagueYardsPerPlay : c.leagueFirstDownRate;
}
export function formatMetric(v: number|null, m: SituationalMetric): string {
  if (v===null) return '—';
  if (m==='firstDown') return Math.round(v*100)+'%';
  if (m==='yards') return v.toFixed(1);
  return (v>0?'+':'')+v.toFixed(2);
}
export function deltaLabel(chi: number|null, league: number|null, m: SituationalMetric): string {
  if (chi===null||league===null) return '';
  const d = chi-league;
  if (m==='firstDown') return (d>0?'+':'')+Math.round(d*100)+' pp';
  return (d>0?'+':'')+d.toFixed(2);
}
