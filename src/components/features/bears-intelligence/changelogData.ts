export type ChangelogTag = 'feature' | 'fix' | 'data' | 'improvement' | 'foundation';

export interface ChangelogItem {
  issue?: number;
  text: string;
  tag: ChangelogTag;
}

export interface ChangelogRelease {
  version: string;
  date: string;
  title: string;
  items: ChangelogItem[];
}

export const CHANGELOG: ChangelogRelease[] = [
  {
    version: 'v1.2',
    date: 'December 2026',
    title: 'Organization Intelligence',
    items: [
      {issue: 73,  tag: 'feature',     text: 'Building the Bears: verified coaching and front-office profiles with career timelines and cited facts'},
      {issue: 115, tag: 'feature',     text: 'Organization Intelligence navigation shell: Sideline, Front Office, and Franchise sections with URL-persisted state'},
      {issue: 116, tag: 'feature',     text: 'The Sideline: coaching careers, outcomes and timelines — Ben Johnson, Dennis Allen, Press Taylor, Richard Hightower, Antwaan Randle El'},
      {issue: 112, tag: 'feature',     text: 'Intelligence Spotlight: broadcast-inspired stat display components (Split, Stat Slam, Streak) for editorial storytelling'},
      {issue: 71,  tag: 'feature',     text: 'Beyond the Numbers: curated player stories, facts, and interactive trivia for Caleb Williams, D\'Andre Swift, and Rome Odunze'},
      {issue: 74,  tag: 'improvement', text: 'Football IQ: contextual metric education — inline ⓘ popovers defining EPA, passer rating, YPC, ADOT, and more'},
    ],
  },
  {
    version: 'v1.1',
    date: 'November 2026',
    title: 'Data Quality, Navigation & Player Identity',
    items: [
      {issue: 39,  tag: 'foundation',  text: 'Automated nflverse season refresh via GitHub Actions, running four times daily with file-integrity validation'},
      {issue: 40,  tag: 'foundation',  text: 'Statistical accuracy audit: regression tests covering rushing, receiving, third-down conversions, and refresh no-op behavior'},
      {issue: 41,  tag: 'feature',     text: 'Data freshness indicator: live status chip showing last retrieval time, games covered, and one-click retry on failure'},
      {issue: 67,  tag: 'improvement', text: 'Analytics freshness and completed-game coverage displayed inline in the toolbar'},
      {issue: 97,  tag: 'feature',     text: 'URL-based navigation persistence: view, season, player, game, opponent, section, and subject all round-trip through shareable URLs'},
      {issue: 98,  tag: 'improvement', text: 'Browser history and back-button support across all Intelligence views'},
      {issue: 68,  tag: 'improvement', text: 'Player picker preserves scroll position on close; adds previous/next roster navigation arrows'},
      {issue: 103, tag: 'improvement', text: 'Game selector unified with the player picker pattern — consistent trigger, dialog, and keyboard navigation'},
      {issue: 70,  tag: 'feature',     text: 'Player Identity integrated into the cinematic hero banner: jersey number, position, depth, and profile data'},
      {issue: 101, tag: 'improvement', text: 'Season-aware player identity: hero updates on season change and reflects current depth chart'},
      {issue: 102, tag: 'improvement', text: 'Compact athlete identity layout for the player hero banner on smaller viewports'},
      {issue: 105, tag: 'data',        text: 'Complete 2026 first-string athlete identity coverage across starting lineup'},
      {issue: 106, tag: 'data',        text: 'Starting lineup banner images published for all first-string positions'},
      {issue: 99,  tag: 'improvement', text: 'Compact freshness disclosure and responsive player toolbar for mobile'},
      {issue: 89,  tag: 'foundation',  text: 'Bears Intelligence product handbook established: data sourcing standards, verification requirements, and release criteria'},
    ],
  },
  {
    version: 'v1.0',
    date: 'November 26, 2026',
    title: 'Initial Release',
    items: [
      {issue: 36,  tag: 'feature',     text: 'Bears Intelligence launched as a standalone analytics experience at /chicago-sports/bears/'},
      {issue: 58,  tag: 'foundation',  text: 'Four-experience information architecture: Team, Player, Game, and Matchup — each with its own editorial frame'},
      {issue: 55,  tag: 'feature',     text: 'Position-specific player intelligence: separate chart sets for QBs, RBs, WRs/TEs, and defenders'},
      {issue: 61,  tag: 'feature',     text: 'Team experience with editorial chapters covering season identity, offensive production, and scoring zone'},
      {issue: 59,  tag: 'feature',     text: 'Game intelligence: drive-by-drive chart explorer with play-type breakdown and field position context'},
      {issue: 60,  tag: 'feature',     text: 'Matchup intelligence: opponent comparison charts with live schedule context'},
      {issue: 57,  tag: 'feature',     text: 'Situational analytics: red-zone opportunity tracking, scoring efficiency, and play-mix breakdown'},
      {issue: 54,  tag: 'foundation',  text: 'Data architecture: ESPN IDs for player identity, nflverse/nflfastR for play-by-play analytics, joined at the roster level'},
      {issue: 56,  tag: 'feature',     text: 'Roster selection with depth chart ordering, position grouping, and search by name, number, or position'},
      {issue: 53,  tag: 'foundation',  text: 'Editorial visual language: Bears orange accent, display typography, dark surface system, and chart hierarchy'},
      {issue: 63,  tag: 'foundation',  text: 'Cinematic artwork system: player portraits with graceful fallback to position placeholder on missing images'},
      {issue: 62,  tag: 'foundation',  text: 'Responsive interaction and accessibility foundations: skip link, ARIA labels, keyboard navigation, container queries'},
      {issue: 37,  tag: 'improvement', text: 'Automatic player artwork with portrait fallback chain: ESPN headshot → banner → position placeholder'},
      {issue: 38,  tag: 'improvement', text: 'Game Intelligence prioritized above legacy season schedule in the navigation order'},
      {issue: 51,  tag: 'data',        text: 'Automated season data refresh pipeline connected to nflverse, running on schedule via GitHub Actions'},
      {issue: 66,  tag: 'fix',         text: 'Fixed depth chart name collision in analytics generator that caused incorrect depth rank assignments'},
      {issue: 52,  tag: 'foundation',  text: 'Isolated component design lab at /studio for iterating charts and UI components outside production'},
      {issue: 65,  tag: 'foundation',  text: 'Regression test suite established covering generator output, data integrity, and known edge cases'},
      {issue: 64,  tag: 'foundation',  text: 'Release criteria and performance baseline documented; Lighthouse and Core Web Vitals benchmarks set'},
    ],
  },
  {
    version: 'Prototype',
    date: 'Oct 2025 – Apr 2026',
    title: 'Classic Dashboard',
    items: [
      {issue: 14,  tag: 'feature',     text: 'Offseason dashboard: off-week experience with roster and depth chart context'},
      {issue: 13,  tag: 'feature',     text: 'Past games toggle: rocker control to switch between upcoming and completed game views'},
      {issue: 11,  tag: 'fix',         text: 'Overtime support: schedule cards updated to handle OT outcomes correctly'},
      {issue: 10,  tag: 'improvement', text: 'Overview card redesign: tighter information hierarchy for game and season summary cards'},
      {issue: 9,   tag: 'feature',     text: 'Recent updates section added to homepage'},
      {issue: 8,   tag: 'feature',     text: 'Win probability and point spread added to game cards'},
      {issue: 7,   tag: 'improvement', text: 'Schedule card updates: improved layout and game status display'},
      {issue: 6,   tag: 'feature',     text: 'Blog section launched with two initial posts and Markdown rendering components'},
      {issue: 3,   tag: 'fix',         text: 'Dark mode contrast fix across schedule and roster components'},
      {issue: 2,   tag: 'feature',     text: 'Bears roster added to the dashboard with player name, number, and position'},
      {issue: 1,   tag: 'foundation',  text: 'Bears experience page scaffolded — the starting point for what became Bears Intelligence'},
    ],
  },
];

export const TAG_LABELS: Record<ChangelogTag, string> = {
  feature:     'Feature',
  fix:         'Fix',
  data:        'Data',
  improvement: 'Improvement',
  foundation:  'Foundation',
};
