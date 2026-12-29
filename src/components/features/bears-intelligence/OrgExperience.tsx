'use client';
import {useEffect,useRef,useState} from 'react';
import {ORG_SECTIONS,getOrgByGroup,type OrgPerson,type OrgSection} from './orgData';

function SectionPicker({selected,onSelect}:{selected:OrgSection;onSelect:(id:string)=>void}){
  const [open,setOpen]=useState(false);
  const rootRef=useRef<HTMLDivElement>(null);
  const current=ORG_SECTIONS.find(s=>s.id===selected)??ORG_SECTIONS[0];
  useEffect(()=>{
    if(!open)return;
    const close=(e:MouseEvent)=>{if(!rootRef.current?.contains(e.target as Node))setOpen(false);};
    const esc=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false);};
    document.addEventListener('mousedown',close);
    document.addEventListener('keydown',esc);
    return()=>{document.removeEventListener('mousedown',close);document.removeEventListener('keydown',esc);};
  },[open]);
  return(
    <div className="bi-org-picker" ref={rootRef}>
      <button type="button" className="bi-picker-trigger bi-org-picker-trigger" onClick={()=>setOpen(o=>!o)} aria-expanded={open} aria-haspopup="listbox">
        <span>{current.label}</span>
        <small>{current.description} · SECTION</small>
        <span aria-hidden="true">⌄</span>
      </button>
      {open&&<ul className="bi-org-picker-list" role="listbox" aria-label="Organization sections">
        {ORG_SECTIONS.map(s=>(
          <li key={s.id}>
            <button type="button" role="option" aria-selected={s.id===current.id} disabled={!s.available}
              onClick={()=>{if(s.available){onSelect(s.id);setOpen(false);}}}>
              <div><strong>{s.label}</strong><small>{s.description}</small></div>
              <span className="bi-org-picker-end">
                {!s.available&&<span className="bi-org-coming-soon">Soon</span>}
                {s.id===current.id&&<span className="bi-org-picker-check" aria-hidden="true">✓</span>}
              </span>
            </button>
          </li>
        ))}
      </ul>}
    </div>
  );
}

function PersonCard({person,selected,onSelect}:{person:OrgPerson;selected:boolean;onSelect:()=>void}){
  return(
    <button type="button" className={'bi-org-card'+(selected?' selected':'')} onClick={onSelect} aria-pressed={selected}>
      <div className="bi-org-card-role"><small>{person.currentRole}</small></div>
      <strong className="bi-org-card-name">{person.name}</strong>
      <small className="bi-org-card-tenure">Since {person.startSeason}</small>
    </button>
  );
}

function PersonProfile({person}:{person:OrgPerson}){
  return(
    <section className="bi-org-profile" aria-label={person.name+' profile'}>
      <header className="bi-org-profile-header">
        <div>
          <small className="bi-org-role-label">{person.currentRole} · Since {person.startSeason}</small>
          <h2 className="bi-org-profile-name">{person.name}</h2>
        </div>
      </header>
      <p className="bi-org-bio">{person.bio}</p>

      {person.career.length>0&&<>
        <h3 className="bi-org-subhead">Career timeline</h3>
        <ol className="bi-org-career" aria-label="Career history">
          {person.career.map((e,i)=>(
            <li key={i} className="bi-org-career-entry">
              <div className="bi-org-career-seasons">{e.seasons}</div>
              <div>
                <strong>{e.role}</strong>
                <span>{e.organization}</span>
                <a href={e.sourceRef} target="_blank" rel="noreferrer" className="bi-org-source">Source ↗</a>
              </div>
            </li>
          ))}
        </ol>
      </>}

      {person.facts.length>0&&<>
        <h3 className="bi-org-subhead">Key facts</h3>
        <ul className="bi-org-facts" role="list">
          {person.facts.map(f=>(
            <li key={f.id} className="bi-org-fact">
              <p>{f.text}</p>
              <a href={f.sourceUrl} target="_blank" rel="noreferrer">{f.sourceLabel} ↗</a>
            </li>
          ))}
        </ul>
      </>}

      {person.sourceRefs.length>0&&<p className="bi-org-sources">
        Sources: {person.sourceRefs.map((url,i)=>(
          <span key={url}>{i>0?' · ':''}<a href={url} target="_blank" rel="noreferrer">{new URL(url).hostname.replace('www.','')}</a></span>
        ))}
      </p>}
    </section>
  );
}

function OrgSection({section,activeSubject,onSubject}:{section:OrgSection;activeSubject?:string;onSubject:(id:string)=>void}){
  const group=section==='sideline'?'coaching':'front-office';
  const people=getOrgByGroup(group as OrgPerson['group']);
  const active=people.find(p=>p.id===activeSubject)??people[0];
  if(!people.length){
    return <section className="bi-panel"><h2>Profiles unavailable</h2><p>No verified entries for this section.</p></section>;
  }
  return(
    <div className="bi-org-section-layout">
      <nav className="bi-org-roster" aria-label={section==='sideline'?'Coaching staff':'Front office'}>
        {people.map(p=><PersonCard key={p.id} person={p} selected={p.id===active?.id} onSelect={()=>onSubject(p.id)}/>)}
        <p className="bi-org-roster-note">Additional profiles pending verification.</p>
      </nav>
      {active&&<PersonProfile person={active}/>}
    </div>
  );
}

export function OrgExperience({initialSection,initialSubject,onSectionChange,onSubjectChange,season}:{
  initialSection?:string;
  initialSubject?:string;
  onSectionChange:(s:string)=>void;
  onSubjectChange:(id:string)=>void;
  season:number;
}){
  const validSections=ORG_SECTIONS.filter(s=>s.available).map(s=>s.id);
  const resolvedSection=(validSections.includes(initialSection as OrgSection)?initialSection:'sideline') as OrgSection;

  return(
    <div className="bi-org-root">
      <section className="bi-section-title">
        <div><small>05 / ORGANIZATION INTELLIGENCE</small><h2>Building the Bears</h2></div>
        <p>Verified coaching and front-office profiles · {season} season.</p>
      </section>
      <div className="bi-org-toolbar">
        <SectionPicker selected={resolvedSection} onSelect={onSectionChange}/>
      </div>
      <OrgSection
        key={resolvedSection}
        section={resolvedSection}
        activeSubject={initialSubject}
        onSubject={onSubjectChange}
      />
    </div>
  );
}
