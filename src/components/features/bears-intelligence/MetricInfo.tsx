'use client';
import {useEffect,useId,useRef,useState} from 'react';
import {getMetric} from './metricDefinitions';

export function MetricInfo({metricId}:{metricId:string}){
  const [open,setOpen]=useState(false);
  const popoverId=useId();
  const ref=useRef<HTMLSpanElement>(null);
  const def=getMetric(metricId);
  useEffect(()=>{
    if(!open)return;
    function onKey(e:KeyboardEvent){if(e.key==='Escape')setOpen(false);}
    function onOutside(e:MouseEvent){if(ref.current&&!ref.current.contains(e.target as Node))setOpen(false);}
    document.addEventListener('keydown',onKey);
    document.addEventListener('mousedown',onOutside);
    return()=>{document.removeEventListener('keydown',onKey);document.removeEventListener('mousedown',onOutside);};
  },[open]);
  if(!def)return null;
  return(
    <span ref={ref} className="bi-metric-info">
      <button type="button" className="bi-metric-info-btn" aria-expanded={open} aria-controls={open?popoverId:undefined} aria-label={'About '+def.label} onClick={()=>setOpen(o=>!o)}>ⓘ</button>
      {open&&<div id={popoverId} className="bi-metric-popover" role="dialog" aria-label={def.label+' definition'}>
        <header>
          <strong>{def.label}</strong>
          {def.unit&&<small>{def.unit}</small>}
          <button type="button" onClick={()=>setOpen(false)} aria-label="Close definition">×</button>
        </header>
        <p>{def.definition}</p>
        {(def.formula||def.denominator||def.exclusions)&&<dl>
          {def.formula&&<><dt>Formula</dt><dd><code>{def.formula}</code></dd></>}
          {def.denominator&&<><dt>Denominator</dt><dd>{def.denominator}</dd></>}
          {def.exclusions&&<><dt>Exclusions</dt><dd>{def.exclusions}</dd></>}
        </dl>}
        <footer><a href={def.sourceUrl} target="_blank" rel="noreferrer">Source ↗</a><span>v{def.version}</span></footer>
      </div>}
    </span>
  );
}
