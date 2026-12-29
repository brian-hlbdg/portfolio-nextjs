import type {SpotlightEntry} from './spotlightData';

function SpotlightSplit({entry}:{entry:SpotlightEntry}){
  const {headline,primaryMetric:p,comparison:c,supportingFacts:facts=[]}=entry;
  return(
    <article className="bi-spotlight bi-spotlight-split" aria-label={headline}>
      <header className="bi-spotlight-header"><small>BEARS INTELLIGENCE · SPLIT</small><h3>{headline}</h3></header>
      <div className="bi-spotlight-split-cols">
        <div className="bi-spotlight-col primary">
          <span className="bi-spotlight-val">{p.value}</span>
          <span className="bi-spotlight-label">{p.label}</span>
          {p.context&&<span className="bi-spotlight-ctx">{p.context}</span>}
        </div>
        {c&&<div className="bi-spotlight-col comparison">
          <span className="bi-spotlight-val">{c.value}</span>
          <span className="bi-spotlight-label">{c.label}</span>
          {c.context&&<span className="bi-spotlight-ctx">{c.context}</span>}
        </div>}
      </div>
      {facts.length>0&&<dl className="bi-spotlight-facts">{facts.map(f=><div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>}
    </article>
  );
}

function SpotlightStatSlam({entry}:{entry:SpotlightEntry}){
  const {headline,primaryMetric:p,supportingFacts:facts=[],artworkRef}=entry;
  return(
    <article className="bi-spotlight bi-spotlight-slam" aria-label={headline}>
      {artworkRef&&<div className="bi-spotlight-art" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={'/images/bears-intelligence/'+artworkRef+'.webp'} alt="" onError={e=>{(e.currentTarget.parentElement as HTMLElement).style.display='none';}}/>
      </div>}
      <div className="bi-spotlight-slam-body">
        <header className="bi-spotlight-header"><small>BEARS INTELLIGENCE · STAT SLAM</small><h3>{headline}</h3></header>
        <div className="bi-spotlight-primary">
          <span className="bi-spotlight-val">{p.value}</span>
          <span className="bi-spotlight-label">{p.label}</span>
          {p.context&&<span className="bi-spotlight-ctx">{p.context}</span>}
        </div>
        {facts.length>0&&<dl className="bi-spotlight-facts">{facts.map(f=><div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>}
      </div>
    </article>
  );
}

function SpotlightStreak({entry}:{entry:SpotlightEntry}){
  const {headline,primaryMetric:p,comparison:c,weeks=[],streakLength,streakDirection}=entry;
  const vals=weeks.map(w=>w.value);
  const max=Math.max(1,...vals.map(Math.abs));
  const benchmark=c?parseFloat(c.value):null;
  return(
    <article className="bi-spotlight bi-spotlight-streak" aria-label={headline}>
      <header className="bi-spotlight-header"><small>BEARS INTELLIGENCE · STREAK</small><h3>{headline}</h3></header>
      <div className="bi-spotlight-streak-meta">
        <div>
          <span className="bi-spotlight-val">{p.value}</span>
          <span className="bi-spotlight-label">{p.label}</span>
          {p.context&&<span className="bi-spotlight-ctx">{p.context}</span>}
        </div>
        {streakLength&&<span className={'bi-streak-badge '+(streakDirection==='up'?'up':'down')} aria-label={streakLength+' game streak '+streakDirection}>
          {streakDirection==='up'?'↑':'↓'} {streakLength} in a row
        </span>}
      </div>
      <div className="bi-spotlight-bars" role="img" aria-label={'Weekly values for '+headline}>
        {weeks.map(w=>{
          const pct=Math.abs(w.value)/max*100;
          const above=benchmark!==null?w.value>=benchmark:true;
          return(
            <div key={w.week} className="bi-spotlight-bar-col" title={'Week '+w.week+(w.label?': '+w.label:'')}>
              <div className="bi-spotlight-bar-track">
                <div className={'bi-spotlight-bar-fill '+(above?'above':'below')} style={{height:pct+'%'}}/>
              </div>
              <span className="bi-spotlight-bar-week" aria-hidden="true">W{w.week}</span>
            </div>
          );
        })}
      </div>
      {benchmark!==null&&c&&<p className="bi-spotlight-benchmark" aria-hidden="true">— {c.value} {c.label}</p>}
    </article>
  );
}

export function Spotlight({entry}:{entry:SpotlightEntry}){
  if(entry.kind==='split')return <SpotlightSplit entry={entry}/>;
  if(entry.kind==='stat-slam')return <SpotlightStatSlam entry={entry}/>;
  if(entry.kind==='streak')return <SpotlightStreak entry={entry}/>;
  return null;
}
