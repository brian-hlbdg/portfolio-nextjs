'use client';
import {CHANGELOG,TAG_LABELS,type ChangelogTag} from './changelogData';

const TAG_CLASS:Record<ChangelogTag,string>={
  feature:'bi-cl-tag-feature',
  fix:'bi-cl-tag-fix',
  data:'bi-cl-tag-data',
  improvement:'bi-cl-tag-improvement',
  foundation:'bi-cl-tag-foundation',
};

export function Changelog(){
  return(
    <section className="bi-changelog" aria-label="Bears Intelligence changelog">
      <div className="bi-changelog-header">
        <span className="bi-changelog-label">BEARS INTELLIGENCE · CHANGELOG</span>
      </div>
      <div className="bi-changelog-releases">
        {CHANGELOG.map((release,ri)=>(
          <details key={release.version} className="bi-changelog-release" open={ri===0}>
            <summary className="bi-changelog-summary">
              <span className="bi-cl-version">{release.version}</span>
              <span className="bi-cl-date">{release.date}</span>
              <span className="bi-cl-title">{release.title}</span>
              <span className="bi-cl-count">{release.items.length} changes</span>
            </summary>
            <ol className="bi-changelog-items">
              {release.items.map((item,i)=>(
                <li key={i} className="bi-changelog-item">
                  <span className={'bi-cl-tag '+TAG_CLASS[item.tag]}>{TAG_LABELS[item.tag]}</span>
                  <span className="bi-cl-text">{item.text}</span>
                  {item.issue&&<a className="bi-cl-issue" href={'https://github.com/brian-hlbdg/portfolio-nextjs/issues/'+item.issue} target="_blank" rel="noreferrer">#{item.issue}</a>}
                </li>
              ))}
            </ol>
          </details>
        ))}
      </div>
    </section>
  );
}
