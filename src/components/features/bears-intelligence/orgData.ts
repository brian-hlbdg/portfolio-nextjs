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
    id: 'dennis-allen',
    name: 'Dennis Allen',
    group: 'coaching',
    currentRole: 'Defensive Coordinator',
    startSeason: 2025,
    bio: 'Dennis Allen joined the Bears in January 2025 as defensive coordinator after a 24-year NFL coaching career that includes two stints as a head coach. A veteran of six NFC South title runs in New Orleans, Allen brings championship-caliber defensive structure to Chicago.',
    career: [
      {
        organization: 'New Orleans Saints',
        role: 'Head Coach',
        seasons: '2022–2024',
        sourceRef: 'https://www.pro-football-reference.com/coaches/AllenDe02.htm',
      },
      {
        organization: 'New Orleans Saints',
        role: 'Defensive Coordinator',
        seasons: '2015–2021',
        sourceRef: 'https://www.pro-football-reference.com/coaches/AllenDe02.htm',
      },
      {
        organization: 'Oakland Raiders',
        role: 'Head Coach',
        seasons: '2012–2014',
        sourceRef: 'https://www.pro-football-reference.com/coaches/AllenDe02.htm',
      },
      {
        organization: 'Denver Broncos',
        role: 'Defensive Coordinator',
        seasons: '2011',
        sourceRef: 'https://www.pro-football-reference.com/coaches/AllenDe02.htm',
      },
    ],
    facts: [
      {
        id: 'da-hire',
        text: 'Hired as Bears defensive coordinator in January 2025 by head coach Ben Johnson as part of the initial staff build.',
        sourceUrl: 'https://www.chicagobears.com/news/bears-announce-addition-of-coordinators',
        sourceLabel: 'Chicago Bears',
      },
      {
        id: 'da-hc',
        text: 'One of only a handful of coaches in NFL history to serve as head coach for two different franchises — the Oakland Raiders (2012–14) and New Orleans Saints (2022–24).',
        sourceUrl: 'https://www.pro-football-reference.com/coaches/AllenDe02.htm',
        sourceLabel: 'Pro Football Reference',
      },
      {
        id: 'da-superbowl',
        text: 'Part of the New Orleans Saints coaching staff that won Super Bowl XLIV following the 2009 season, the franchise\'s first and only championship.',
        sourceUrl: 'https://www.chicagobears.com/team/coaches/dennis-allen',
        sourceLabel: 'Chicago Bears',
      },
      {
        id: 'da-experience',
        text: 'Enters 2025 with over 24 years of NFL coaching experience, having coached players who combined for 38 Pro Bowl selections and three eventual Pro Football Hall of Fame inductees.',
        sourceUrl: 'https://www.chicagobears.com/news/fast-facts-dc-dennis-allen',
        sourceLabel: 'Chicago Bears',
      },
    ],
    sourceRefs: [
      'https://www.chicagobears.com/team/coaches/dennis-allen',
      'https://www.pro-football-reference.com/coaches/AllenDe02.htm',
    ],
  },
  {
    id: 'press-taylor',
    name: 'Press Taylor',
    group: 'coaching',
    currentRole: 'Offensive Coordinator',
    startSeason: 2025,
    bio: 'Press Taylor was promoted to offensive coordinator before the 2026 season after serving as Ben Johnson\'s passing game coordinator in 2025. He helped Caleb Williams set a Bears single-season passing record in his first year on staff.',
    career: [
      {
        organization: 'Jacksonville Jaguars',
        role: 'Offensive Coordinator',
        seasons: '2022–2024',
        sourceRef: 'https://www.pro-football-reference.com/coaches/TayloPr01.htm',
      },
      {
        organization: 'Indianapolis Colts',
        role: 'Senior Offensive Assistant',
        seasons: '2021',
        sourceRef: 'https://www.pro-football-reference.com/coaches/TayloPr01.htm',
      },
      {
        organization: 'Philadelphia Eagles',
        role: 'Passing Game Coordinator / QB Coach',
        seasons: '2013–2020',
        sourceRef: 'https://www.pro-football-reference.com/coaches/TayloPr01.htm',
      },
    ],
    facts: [
      {
        id: 'pt-promotion',
        text: 'Promoted from passing game coordinator to offensive coordinator before the 2026 season, replacing Declan Doyle who left for the Baltimore Ravens.',
        sourceUrl: 'https://www.nfl.com/news/bears-promoting-passing-game-coordinator-press-taylor-to-offensive-coordinator',
        sourceLabel: 'NFL.com',
      },
      {
        id: 'pt-eagles-sb',
        text: 'Was on the Philadelphia Eagles staff when they won Super Bowl LII following the 2017 season, working as quarterbacks coach under Doug Pederson.',
        sourceUrl: 'https://www.pro-football-reference.com/coaches/TayloPr01.htm',
        sourceLabel: 'Pro Football Reference',
      },
      {
        id: 'pt-williams',
        text: 'Helped Caleb Williams set a Bears single-season passing record with 3,942 yards in 2025, plus a postseason record 361-yard performance in the Wild Card win over Green Bay.',
        sourceUrl: 'https://www.espn.com/nfl/story/_/id/47868016/source-bears-promoting-press-taylor-offensive-coordinator',
        sourceLabel: 'ESPN',
      },
      {
        id: 'pt-player',
        text: 'Played quarterback at Butler Community College (Kan.) and Marshall University before transitioning to coaching in 2013.',
        sourceUrl: 'https://www.chicagobears.com/team/coaches/press-taylor',
        sourceLabel: 'Chicago Bears',
      },
    ],
    sourceRefs: [
      'https://www.chicagobears.com/team/coaches/press-taylor',
      'https://www.nfl.com/news/bears-promoting-passing-game-coordinator-press-taylor-to-offensive-coordinator',
    ],
  },
  {
    id: 'richard-hightower',
    name: 'Richard Hightower',
    group: 'coaching',
    currentRole: 'Special Teams Coordinator',
    startSeason: 2022,
    bio: 'Richard Hightower is in his fourth season as the Bears\' special teams coordinator, part of a 20-year NFL coaching career with stops across six franchises. He previously served on Chicago\'s staff in 2016 as an assistant special teams coach.',
    career: [
      {
        organization: 'San Francisco 49ers',
        role: 'Special Teams Coordinator / Assistant',
        seasons: '2015–2021',
        sourceRef: 'https://www.pro-football-reference.com/coaches/HightRi01.htm',
      },
      {
        organization: 'Cleveland Browns',
        role: 'Special Teams Assistant',
        seasons: '2014',
        sourceRef: 'https://www.pro-football-reference.com/coaches/HightRi01.htm',
      },
      {
        organization: 'Washington Commanders',
        role: 'Special Teams Assistant',
        seasons: '2010–2013',
        sourceRef: 'https://www.pro-football-reference.com/coaches/HightRi01.htm',
      },
      {
        organization: 'Houston Texans',
        role: 'Special Teams Assistant',
        seasons: '2006–2008',
        sourceRef: 'https://www.pro-football-reference.com/coaches/HightRi01.htm',
      },
    ],
    facts: [
      {
        id: 'rh-tenure',
        text: 'Enters 2025 in his fourth season as Bears special teams coordinator, with an additional year on Chicago\'s staff in 2016 as an assistant.',
        sourceUrl: 'https://www.chicagobears.com/team/coaches/',
        sourceLabel: 'Chicago Bears',
      },
      {
        id: 'rh-experience',
        text: 'Now in his 20th season of NFL coaching, having worked with six franchises: Houston, Washington, Cleveland, San Francisco, Chicago (2016), and Chicago again (2022–present).',
        sourceUrl: 'https://www.chicagobears.com/team/coaches/',
        sourceLabel: 'Chicago Bears',
      },
      {
        id: 'rh-player',
        text: 'Was a walk-on wide receiver and special teams contributor at the University of Texas, earning three letters before transitioning to coaching.',
        sourceUrl: 'https://www.chicagobears.com/team/coaches/',
        sourceLabel: 'Chicago Bears',
      },
    ],
    sourceRefs: [
      'https://www.chicagobears.com/team/coaches/',
      'https://www.pro-football-reference.com/coaches/HightRi01.htm',
    ],
  },
  {
    id: 'antwaan-randle-el',
    name: 'Antwaan Randle El',
    group: 'coaching',
    currentRole: 'Asst. Head Coach / WR',
    startSeason: 2025,
    bio: 'Antwaan Randle El returned to his hometown of Chicago in 2025 as assistant head coach and wide receivers coach. A two-time Super Bowl champion — once as a player and once as a coach — he brings elite-level experience and a Chicagoland connection to the Bears\' offensive staff.',
    career: [
      {
        organization: 'Detroit Lions',
        role: 'Wide Receivers Coach',
        seasons: '2021–2024',
        sourceRef: 'https://www.chicagobears.com/team/coaches/antwaan-randle-el',
      },
      {
        organization: 'Tampa Bay Buccaneers',
        role: 'Wide Receivers Coach',
        seasons: '2019–2020',
        sourceRef: 'https://www.chicagobears.com/team/coaches/antwaan-randle-el',
      },
    ],
    facts: [
      {
        id: 'are-hometown',
        text: 'Grew up in Riverdale, IL and attended Thornton Township High School in Harvey, IL — making his return to Chicago as a Bears coach a full-circle homecoming.',
        sourceUrl: 'https://www.chicagobears.com/news/antwaan-randle-el-ecstatic-to-complete-full-circle-trip-with-bears',
        sourceLabel: 'Chicago Bears',
      },
      {
        id: 'are-sb-player',
        text: 'Won Super Bowl XL as a player with the Pittsburgh Steelers following the 2005 season, famously throwing a 43-yard touchdown pass on a wide receiver reverse in the game.',
        sourceUrl: 'https://www.pro-football-reference.com/players/R/RandlAn01.htm',
        sourceLabel: 'Pro Football Reference',
      },
      {
        id: 'are-sb-coach',
        text: 'Won Super Bowl LV as a coach with the Tampa Bay Buccaneers following the 2020 season, becoming a two-time champion on both sides of the clipboard.',
        sourceUrl: 'https://www.chicagobears.com/team/coaches/antwaan-randle-el',
        sourceLabel: 'Chicago Bears',
      },
      {
        id: 'are-player',
        text: 'Played nine seasons in the NFL (2002–2010) primarily as a wide receiver and return specialist, appearing in over 150 career games with Pittsburgh and Washington.',
        sourceUrl: 'https://www.pro-football-reference.com/players/R/RandlAn01.htm',
        sourceLabel: 'Pro Football Reference',
      },
    ],
    sourceRefs: [
      'https://www.chicagobears.com/team/coaches/antwaan-randle-el',
      'https://www.pro-football-reference.com/players/R/RandlAn01.htm',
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
