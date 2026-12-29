'use client';
import {useState} from 'react';
import type {PlayerBeyond,TriviaQuestion} from './beyondData';

function TriviaCard({q,onScore}:{q:TriviaQuestion;onScore:(correct:boolean)=>void}){
  const [chosen,setChosen]=useState<string|null>(null);
  const answered=chosen!==null;
  const correct=chosen===q.correctId;
  function pick(id:string){
    if(answered)return;
    setChosen(id);
    onScore(id===q.correctId);
  }
  return(
    <div className={'bi-trivia-card'+(answered?' answered':'')}>
      <p className="bi-trivia-q">{q.question}</p>
      <ul className="bi-trivia-opts" role="list">
        {q.options.map(o=>{
          const state=answered?(o.id===q.correctId?'correct':o.id===chosen?'wrong':''):undefined;
          return(
            <li key={o.id}>
              <button
                type="button"
                className={'bi-trivia-opt'+(state?' '+state:'')}
                aria-pressed={chosen===o.id}
                aria-disabled={answered&&chosen!==o.id&&o.id!==q.correctId}
                onClick={()=>pick(o.id)}
              >
                <span className="bi-trivia-letter" aria-hidden="true">{o.id.toUpperCase()}</span>
                {o.text}
              </button>
            </li>
          );
        })}
      </ul>
      {answered&&<p className="bi-trivia-explain" role="status">
        <strong>{correct?'Correct':'Not quite'} — </strong>{q.explanation}{' '}
        <a href={q.sourceUrl} target="_blank" rel="noreferrer">Source ↗</a>
      </p>}
    </div>
  );
}

export function BeyondNumbers({data,playerId}:{data:PlayerBeyond;playerId:string}){
  const [score,setScore]=useState(0);
  const [answered,setAnswered]=useState(0);
  function onScore(correct:boolean){
    setAnswered(n=>n+1);
    if(correct)setScore(n=>n+1);
  }
  return(
    <div className="bi-beyond" key={playerId}>
      {data.facts.length>0&&<>
        <h3 className="bi-beyond-heading">Player facts</h3>
        <ul className="bi-beyond-facts" role="list">
          {data.facts.map(f=>(
            <li key={f.id} className="bi-beyond-fact">
              <p>{f.text}</p>
              <a href={f.sourceUrl} target="_blank" rel="noreferrer">{f.sourceLabel} ↗</a>
            </li>
          ))}
        </ul>
      </>}
      {data.trivia.length>0&&<>
        <div className="bi-trivia-header">
          <h3 className="bi-beyond-heading">Trivia</h3>
          {answered>0&&<span className="bi-trivia-score" role="status">{score} / {answered} correct</span>}
        </div>
        <div className="bi-trivia-cards">
          {data.trivia.map(q=><TriviaCard key={q.id} q={q} onScore={onScore}/>)}
        </div>
      </>}
    </div>
  );
}
