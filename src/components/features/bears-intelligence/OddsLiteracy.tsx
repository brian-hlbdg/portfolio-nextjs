'use client';
import {useState} from 'react';
import type {OddsMarket,BearsGame} from './gameData';

function fmt(odds:number):string{return odds>0?'+'+odds:String(odds);}
function pct(p:number|null):string{return p===null?'—':Math.round(p*100)+'%';}

function OddsGlossary(){
  const [open,setOpen]=useState(false);
  return(
    <details className="bi-odds-glossary" open={open} onToggle={e=>setOpen((e.currentTarget as HTMLDetailsElement).open)}>
      <summary>What do these numbers mean? {open?'▲':'▼'}</summary>
      <dl className="bi-odds-glossary-dl">
        <div>
          <dt>Moneyline</dt>
          <dd>A straight bet on who wins the game. No point spread involved — your team just has to win.</dd>
        </div>
        <div>
          <dt>Positive odds (+155)</dt>
          <dd>The underdog. A $100 bet profits $155 if correct — plus your original $100 back. The team is expected to lose more often than win.</dd>
        </div>
        <div>
          <dt>Negative odds (−188)</dt>
          <dd>The favorite. You must risk $188 to profit $100. The team is expected to win, so the payout is smaller.</dd>
        </div>
        <div>
          <dt>Break-even %</dt>
          <dd>How often your bet must win to be profitable at exactly zero gain. Below that rate, you lose money long-term. It is not a win probability — it reflects what the market is pricing in.</dd>
        </div>
        <div>
          <dt>Spread</dt>
          <dd>A handicap applied to the final score. If the Bears are −3.5, they must win by 4+ points for a spread bet to pay. At +3.5, they can lose by up to 3 and still cover.</dd>
        </div>
        <div>
          <dt>Push</dt>
          <dd>When the margin lands exactly on a whole-number spread or the total lands exactly on the line. Most books refund the wager. Half-point lines (e.g. −3.5) cannot push.</dd>
        </div>
        <div>
          <dt>Total (over/under)</dt>
          <dd>A bet on the combined score of both teams. Over means you need more points than the line; under means fewer. Neither team-specific outcome matters — only the final combined score.</dd>
        </div>
        <div>
          <dt>Vig (vigorish)</dt>
          <dd>The book's built-in edge. Raw implied probabilities on both sides of a market always sum to more than 100% — that gap is the vig. A standard −110/−110 spread carries roughly 4.76% vig. The normalized probabilities remove the vig to show a fair-market estimate.</dd>
        </div>
      </dl>
    </details>
  );
}

export function OddsLiteracy({game,market}:{game:BearsGame;market:OddsMarket}){
  const bearsHome=game.home==='CHI';
  const opp=bearsHome?game.away:game.home;

  const bearsML=bearsHome?market.homeMoneyline:market.awayMoneyline;
  const oppML  =bearsHome?market.awayMoneyline:market.homeMoneyline;
  const bearsMLProb=bearsHome?market.homeMLProb:market.awayMLProb;
  const oppMLProb  =bearsHome?market.awayMLProb:market.homeMLProb;

  // spreadLine is home-relative in nflverse (negative = home favored)
  const bearsSpread    = bearsHome ? market.spreadLine : -market.spreadLine;
  const oppSpread      = -bearsSpread;
  const bearsSpreadOdds= bearsHome ? market.homeSpreadOdds : market.awaySpreadOdds;
  const oppSpreadOdds  = bearsHome ? market.awaySpreadOdds : market.homeSpreadOdds;
  const bearsSpreadProb= bearsHome ? market.homeSpreadProb  : market.awaySpreadProb;
  const oppSpreadProb  = bearsHome ? market.awaySpreadProb  : market.homeSpreadProb;

  const halfPoint=Math.floor(Math.abs(bearsSpread))!==Math.abs(bearsSpread);

  // Normalized probabilities (vig-removed)
  function normalize(p1:number|null,p2:number|null):[number|null,number|null]{
    if(!p1||!p2)return[null,null];
    const t=p1+p2;
    return[Math.round(p1/t*100)/100,Math.round(p2/t*100)/100];
  }
  const[bearsMLNorm,oppMLNorm]=normalize(bearsMLProb,oppMLProb);
  const[bearsSPNorm,oppSPNorm]=normalize(bearsSpreadProb,oppSpreadProb);
  const[overNorm,underNorm]=normalize(market.overProb,market.underProb);

  const spreadCoverText=bearsSpread<0
    ?`Win by ${Math.ceil(Math.abs(bearsSpread))}+ points`
    :bearsSpread===0?'Win outright'
    :`Win outright or lose by ${Math.floor(Math.abs(bearsSpread))} or fewer`;
  const oppCoverText=oppSpread<0
    ?`Win by ${Math.ceil(Math.abs(oppSpread))}+ points`
    :`Win outright or lose by ${Math.floor(Math.abs(oppSpread))} or fewer`;

  return(
    <section className="bi-panel bi-odds-panel" aria-label="Market expectations">
      <header className="bi-heading">
        <div>
          <small>MARKET EXPECTATIONS</small>
          <h2>Reading the numbers</h2>
          <p>Pre-game market lines from nflverse · educational context only, not a prediction or wagering recommendation</p>
        </div>
      </header>

      <div className="bi-odds-markets">
        {/* Moneyline */}
        <div className="bi-odds-market">
          <div className="bi-odds-market-label">Moneyline <span>Who wins outright</span></div>
          <div className="bi-odds-sides">
            <div className="bi-odds-side bears">
              <span className="bi-odds-team">CHI</span>
              <span className="bi-odds-price">{fmt(bearsML)}</span>
              <span className="bi-odds-prob">{pct(bearsMLProb)} break-even</span>
              <span className="bi-odds-norm">{pct(bearsMLNorm)} fair-market est.</span>
              <span className="bi-odds-explain">{bearsML>0?`Profit $${bearsML} on $100 risk`:`Risk $${Math.abs(bearsML)} for $100 profit`}</span>
            </div>
            <div className="bi-odds-side opp">
              <span className="bi-odds-team">{opp}</span>
              <span className="bi-odds-price">{fmt(oppML)}</span>
              <span className="bi-odds-prob">{pct(oppMLProb)} break-even</span>
              <span className="bi-odds-norm">{pct(oppMLNorm)} fair-market est.</span>
              <span className="bi-odds-explain">{oppML>0?`Profit $${oppML} on $100 risk`:`Risk $${Math.abs(oppML)} for $100 profit`}</span>
            </div>
          </div>
          {market.moneylineVig!==null&&<p className="bi-odds-vig">Market vig: {market.moneylineVig.toFixed(2)}% — the book's built-in edge on this market</p>}
        </div>

        {/* Spread */}
        <div className="bi-odds-market">
          <div className="bi-odds-market-label">Spread <span>Margin of victory</span></div>
          <div className="bi-odds-sides">
            <div className="bi-odds-side bears">
              <span className="bi-odds-team">CHI</span>
              <span className="bi-odds-price">{bearsSpread>0?'+':''}{bearsSpread} ({fmt(bearsSpreadOdds)})</span>
              <span className="bi-odds-prob">{pct(bearsSpreadProb)} break-even</span>
              <span className="bi-odds-norm">{pct(bearsSPNorm)} fair-market est.</span>
              <span className="bi-odds-explain">{spreadCoverText}</span>
            </div>
            <div className="bi-odds-side opp">
              <span className="bi-odds-team">{opp}</span>
              <span className="bi-odds-price">{oppSpread>0?'+':''}{oppSpread} ({fmt(oppSpreadOdds)})</span>
              <span className="bi-odds-prob">{pct(oppSpreadProb)} break-even</span>
              <span className="bi-odds-norm">{pct(oppSPNorm)} fair-market est.</span>
              <span className="bi-odds-explain">{oppCoverText}</span>
            </div>
          </div>
          {!halfPoint&&<p className="bi-odds-push">Whole-number spread — a {Math.abs(bearsSpread)}-point Bears margin is a push; most books refund the wager.</p>}
        </div>

        {/* Total */}
        <div className="bi-odds-market">
          <div className="bi-odds-market-label">Total <span>Combined final score</span></div>
          <div className="bi-odds-sides">
            <div className="bi-odds-side">
              <span className="bi-odds-team">Over {market.totalLine}</span>
              <span className="bi-odds-price">{fmt(market.overOdds)}</span>
              <span className="bi-odds-prob">{pct(market.overProb)} break-even</span>
              <span className="bi-odds-norm">{pct(overNorm)} fair-market est.</span>
              <span className="bi-odds-explain">Combined score {market.totalLine + 0.5}+ points</span>
            </div>
            <div className="bi-odds-side">
              <span className="bi-odds-team">Under {market.totalLine}</span>
              <span className="bi-odds-price">{fmt(market.underOdds)}</span>
              <span className="bi-odds-prob">{pct(market.underProb)} break-even</span>
              <span className="bi-odds-norm">{pct(underNorm)} fair-market est.</span>
              <span className="bi-odds-explain">Combined score {market.totalLine - 0.5} or fewer</span>
            </div>
          </div>
        </div>
      </div>

      <OddsGlossary/>
      <p className="bi-insight">Lines from nflverse/nflfastR schedules data. Break-even % shows the win rate required to profit; fair-market est. removes the vig using proportional normalization. These are pre-game market snapshots — not Bears Intelligence predictions.</p>
    </section>
  );
}
