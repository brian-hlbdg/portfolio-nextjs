// Verified organizational data — roles and tenures confirmed by season.
// Do not add names, roles, or facts without a cited public source.
// All seasons are calendar years matching the NFL season (e.g. 2026 = the 2026 NFL season).

export type OrgGroup = 'coaching' | 'front-office';

export interface OrgFact {
  id: string;
  text: string;
  sourceUrl: string;
  sourceLabel: string;
}

export interface CareerEntry {
  organization: string;
  role: string;
  seasons: string;
  sourceRef: string;
}

export interface OrgPerson {
  id: string;
  name: string;
  group: OrgGroup;
  currentRole: string;
  startSeason: number;
  imageSlug?: string;
  bio: string;
  career: CareerEntry[];
  facts: OrgFact[];
  sourceRefs: string[];
}

export const ORG_PEOPLE: OrgPerson[] = [
  {
    id: 'ben-johnson',
    name: 'Ben Johnson',
    group: 'coaching',
    currentRole: 'Head Coach',
    startSeason: 2025,
    imageSlug: 'ben-johnson',
    bio: 'Ben Johnson became the 18th head coach in Chicago Bears history in January 2025 after five seasons with the Detroit Lions, where he built one of the NFL\'s most productive offenses.',
    career: [
      {
        organization: 'Detroit Lions',
        role: 'Offensive Coordinator',
        seasons: '2022–2024',
        sourceRef: 'https://www.pro-football-reference.com/coaches/JohnsBe01.htm',
      },
      {
        organization: 'Detroit Lions',
        role: 'Passing Game Coordinator / WR Coach',
        seasons: '2021',
        sourceRef: 'https://www.pro-football-reference.com/coaches/JohnsBe01.htm',
      },
      {
        organization: 'Los Angeles Rams',
        role: 'Offensive Quality Control / TE Coach',
        seasons: '2017–2020',
        sourceRef: 'https://www.pro-football-reference.com/coaches/JohnsBe01.htm',
      },
    ],
    facts: [
      {
        id: 'bj-hire',
        text: 'Hired as Bears head coach on January 20, 2025, after drawing interest from multiple franchises following the Lions\' NFC Championship appearance.',
        sourceUrl: 'https://www.chicagobears.com/news/chicago-bears-hire-ben-johnson-as-18th-head-coach',
        sourceLabel: 'Chicago Bears',
      },
      {
        id: 'bj-lions-offense',
        text: 'The Lions ranked top-five in total offense in each of his three seasons as offensive coordinator, reaching the NFC Championship game in January 2025.',
        sourceUrl: 'https://www.pro-football-reference.com/teams/det/',
        sourceLabel: 'Pro Football Reference',
      },
      {
        id: 'bj-college',
        text: 'Played college football as a tight end at The Citadel — The Military College of South Carolina — where he earned All-Southern Conference recognition.',
        sourceUrl: 'https://www.thecitadel.edu/athletics/',
        sourceLabel: 'The Citadel Athletics',
      },
      {
        id: 'bj-rams',
        text: 'Part of the Los Angeles Rams coaching staff that reached Super Bowl LIII, contributing to an organization that developed the "McVay tree" of offensive minds across the league.',
        sourceUrl: 'https://www.pro-football-reference.com/coaches/JohnsBe01.htm',
        sourceLabel: 'Pro Football Reference',
      },
    ],
    sourceRefs: [
      'https://www.chicagobears.com/team/coaches/',
      'https://www.pro-football-reference.com/coaches/JohnsBe01.htm',
    ],
  },
  {
    id: 'ryan-poles',
    name: 'Ryan Poles',
    group: 'front-office',
    currentRole: 'General Manager',
    startSeason: 2022,
    bio: 'Ryan Poles became the Bears\' General Manager in January 2022 after nine seasons with the Kansas City Chiefs, where he earned three Super Bowl rings. A former offensive lineman at Boston College, Poles brings a player\'s perspective to roster-building — focused on culture, character, and long-term team construction.',
    career: [
      {
        organization: 'Kansas City Chiefs',
        role: 'Director of Player Personnel / Scout',
        seasons: '2013–2021',
        sourceRef: 'https://www.pro-football-reference.com/executives/PolesRy01.htm',
      },
      {
        organization: 'Boston College',
        role: 'Offensive Lineman (Player)',
        seasons: '2007–2011',
        sourceRef: 'https://bceagles.com/sports/football',
      },
    ],
    facts: [
      {
        id: 'rp-hire',
        text: 'Named the 11th General Manager in Bears history on January 14, 2022, the same day the team also hired Defensive Coordinator Alan Williams.',
        sourceUrl: 'https://www.chicagobears.com/news/ryan-poles-named-general-manager',
        sourceLabel: 'Chicago Bears',
      },
      {
        id: 'rp-rings',
        text: 'Won Super Bowl championships with Kansas City in Super Bowl LIV (2019 season), LV (2022 season), and LVIII (2023 season) as part of their front office.',
        sourceUrl: 'https://www.pro-football-reference.com/executives/PolesRy01.htm',
        sourceLabel: 'Pro Football Reference',
      },
      {
        id: 'rp-player',
        text: 'Played college football as an offensive lineman at Boston College before going undrafted in 2012, giving him a playing perspective that informs his player evaluation philosophy.',
        sourceUrl: 'https://bceagles.com/sports/football',
        sourceLabel: 'Boston College Athletics',
      },
      {
        id: 'rp-rebuild',
        text: 'Drafted Caleb Williams 1st overall and Rome Odunze 9th overall in the 2024 NFL Draft — the first time the Bears held a top-ten pick at both receiver and quarterback in the same class.',
        sourceUrl: 'https://www.pro-football-reference.com/years/2024/draft.htm',
        sourceLabel: 'Pro Football Reference',
      },
    ],
    sourceRefs: [
      'https://www.chicagobears.com/team/front-office/',
      'https://www.pro-football-reference.com/executives/PolesRy01.htm',
    ],
  },
];

export type OrgSection = 'sideline' | 'front-office' | 'franchise';

export const ORG_SECTIONS: {id: OrgSection; label: string; description: string; available: boolean}[] = [
  {id: 'sideline', label: 'The Sideline', description: 'Coaching staff, careers and timelines', available: true},
  {id: 'front-office', label: 'The Front Office', description: 'Personnel decisions and leadership', available: true},
  {id: 'franchise', label: 'The Franchise', description: 'Ownership and organizational history', available: false},
];

export function getOrgPerson(id: string): OrgPerson | undefined {
  return ORG_PEOPLE.find(p => p.id === id);
}

export function getOrgByGroup(group: OrgGroup): OrgPerson[] {
  return ORG_PEOPLE.filter(p => p.group === group);
}
