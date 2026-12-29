'use client';
import {useState} from 'react';
import type {SituationalData,SituationalCell,SituationalMetric} from './situationalData';
import {DIST_LABELS,DOWN_LABELS,METRIC_LABELS,chiValue,leagueValue,formatMetric,deltaLabel} from './situationalData';

function Cell({cell,metric,dimmed}:{cell:SituationalCell|undefined;metric:SituationalMetric;dimmed:boolean}){
  if(!cell||cell.chiPlays<3) return <div className={'bi-sit-cell bi-sit-sparse'+(dimmed?' bi-sit-dim':'')}>—</div>;
  const chi=chiValue(cell,metric),league=leagueValue(cell,metric);
  const cls=chi!==null&&league!==null?(chi>league?'bi-sit-pos':'bi-sit-neg'):'';
  return(
    <div className={`bi-sit-cell ${cls}${dimmed?' bi-sit-dim':''}`}>
      <strong>{formatMetric(chi,metric)}</strong>
      <small>{cell.chiPlays}p</small>
    </div>
  );
}

export function SituationalExplorer({data}:{data:SituationalData}){
  const [metric,setMetric]=useState<SituationalMetric>('epa');
  const [selDown,setSelDown]=useState<number|null>(null);
  const [selDist,setSelDist]=useState<number|null>(null);

  const cellMap=new Map(data.cells.map(c=>[`${c.down}-${c.distanceBand}`,c]));

  const heroCell=(selDown!==null&&selDist!==null)?cellMap.get(`${selDown}-${selDist}`):null;

  function toggleDown(d:number){setSelDown(p=>p===d?null:d);}
  function toggleDist(db:number){setSelDist(p=>p===db?null:db);}

  return(
    <section className="bi-panel bi-sit-panel">
      <header className="bi-heading">
        <div><small>INSIDE THE NUMBERS</small><h2>Down and distance</h2><p>Chicago offense across every game situation · click headers to focus</p></div>
        <div className="bi-controls">
          {(['epa','yards','firstDown'] as SituationalMetric[]).map(m=>
            <button key={m} aria-pressed={metric===m} onClick={()=>setMetric(m)}>{METRIC_LABELS[m]}</button>
          )}
        </div>
      </header>

      {heroCell&&heroCell.chiPlays>=3&&(()=>{
        const chi=chiValue(heroCell,metric),league=leagueValue(heroCell,metric);
        const better=chi!==null&&league!==null&&chi>league;
        return(
          <div className="bi-sit-hero" aria-live="polite">
            <div className="bi-sit-hero-label">
              <small>DOWN &amp; DISTANCE</small>
              <strong>{DOWN_LABELS[selDown!-1]} &amp; {DIST_LABELS[selDist!]}</strong>
            </div>
            <div className={`bi-sit-hero-chi${better?' bi-sit-pos':' bi-sit-neg'}`}>
              <small>CHI</small>
              <strong>{formatMetric(chi,metric)}</strong>
              <span>{heroCell.chiPlays} plays</span>
            </div>
            <div className="bi-sit-hero-league">
              <small>NFL AVG</small>
              <strong>{formatMetric(league,metric)}</strong>
              <span>{heroCell.leaguePlays} plays</span>
            </div>
            <div className="bi-sit-hero-delta">
              <small>vs AVG</small>
              <strong>{deltaLabel(chi,league,metric)||'—'}</strong>
              <span>{chi!==null&&league!==null?(chi>league?'above avg':'below avg'):''}</span>
            </div>
          </div>
        );
      })()}

      <div className="bi-sit-scroll" tabIndex={0} role="region" aria-label="Scrollable down and distance matrix">
        <div className="bi-sit-matrix">
          {/* header row */}
          <div className="bi-sit-corner"/>
          {([0,1,2,3,4] as const).map(db=>(
            <button key={db} className={`bi-sit-col-head${selDist===db?' bi-sit-sel':''}`}
              aria-pressed={selDist===db} onClick={()=>toggleDist(db)}>
              {DIST_LABELS[db]}
            </button>
          ))}
          {/* data rows */}
          {([1,2,3,4] as const).map(d=>(
            <>
              <button key={`h${d}`} className={`bi-sit-row-head${selDown===d?' bi-sit-sel':''}`}
                aria-pressed={selDown===d} onClick={()=>toggleDown(d)}>
                {DOWN_LABELS[d-1]}
              </button>
              {([0,1,2,3,4] as const).map(db=>{
                const dimmed=(selDown!==null&&selDown!==d)||(selDist!==null&&selDist!==db);
                return <Cell key={`${d}-${db}`} cell={cellMap.get(`${d}-${db}`)} metric={metric} dimmed={dimmed}/>;
              })}
            </>
          ))}
        </div>
      </div>

      <div className="bi-sit-legend">
        <span className="bi-sit-pos">■</span> above NFL avg &nbsp;
        <span className="bi-sit-neg">■</span> below NFL avg
      </div>
      <p className="bi-insight">All recorded Chicago offensive scrimmage plays (pass and run) in regular season. League average computed from all teams at the same down and distance. Cells with fewer than 3 plays suppressed. First down % counts TDs as first-down equivalents.</p>
    </section>
  );
}
