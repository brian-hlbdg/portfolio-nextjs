'use client';
import {useState} from 'react';
import {ORG_PEOPLE,ORG_SECTIONS,getOrgByGroup,type OrgPerson,type OrgSection} from './orgData';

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
      <nav className="bi-org-subnav" aria-label="Organization sections">
        {ORG_SECTIONS.map(s=>(
          <button
            key={s.id}
            type="button"
            aria-current={s.id===resolvedSection?'page':undefined}
            aria-disabled={!s.available}
            disabled={!s.available}
            onClick={()=>{if(s.available)onSectionChange(s.id);}}
            className={'bi-org-subnav-btn'+(s.id===resolvedSection?' active':'')}
          >
            <span>{s.label}</span>
            <small>{s.description}</small>
            {!s.available&&<span className="bi-org-coming-soon" aria-hidden="true">Soon</span>}
          </button>
        ))}
      </nav>
      <OrgSection
        key={resolvedSection}
        section={resolvedSection}
        activeSubject={initialSubject}
        onSubject={onSubjectChange}
      />
    </div>
  );
}
