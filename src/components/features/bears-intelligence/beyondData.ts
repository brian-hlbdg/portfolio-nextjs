export interface PlayerFact {
  id: string;
  text: string;
  sourceUrl: string;
  sourceLabel: string;
}

export interface TriviaOption {
  id: string;
  text: string;
}

export interface TriviaQuestion {
  id: string;
  question: string;
  options: TriviaOption[];
  correctId: string;
  explanation: string;
  sourceUrl: string;
}

export interface PlayerBeyond {
  name: string;
  facts: PlayerFact[];
  trivia: TriviaQuestion[];
}

// Keyed by ESPN ID or GSIS ID (without gsis: prefix).
const BEYOND_DATA: Record<string, PlayerBeyond> = {
  '4431611': {
    name: 'Caleb Williams',
    facts: [
      {
        id: 'cw-dc',
        text: 'Born in Washington, D.C. — Williams grew up in the shadow of the Capitol before making his name on the West Coast.',
        sourceUrl: 'https://www.chicagobears.com/team/players-roster/caleb-williams/',
        sourceLabel: 'Chicago Bears roster',
      },
      {
        id: 'cw-heisman',
        text: 'Won the Heisman Trophy in 2022 at USC, the first Trojan to win it since Matt Leinart in 2004.',
        sourceUrl: 'https://heismanforum.com/heisman-trophy-winners/',
        sourceLabel: 'Heisman Trophy Forum',
      },
      {
        id: 'cw-draft',
        text: 'Selected 1st overall by the Chicago Bears in the 2024 NFL Draft — the franchise\'s first No. 1 pick since 1947.',
        sourceUrl: 'https://www.pro-football-reference.com/years/2024/draft.htm',
        sourceLabel: 'Pro Football Reference',
      },
      {
        id: 'cw-transfer',
        text: 'Transferred from Oklahoma to USC in January 2022 after one season in Norman, following head coach Lincoln Riley to Los Angeles.',
        sourceUrl: 'https://www.espn.com/college-football/story/_/id/33100588',
        sourceLabel: 'ESPN',
      },
    ],
    trivia: [
      {
        id: 'cw-t1',
        question: 'Which school did Caleb Williams attend before USC?',
        options: [
          {id: 'a', text: 'Alabama'},
          {id: 'b', text: 'Oklahoma'},
          {id: 'c', text: 'Ohio State'},
          {id: 'd', text: 'Georgia'},
        ],
        correctId: 'b',
        explanation: 'Williams started his college career at Oklahoma under Lincoln Riley, then followed Riley to USC when he left for the head coaching job in Los Angeles.',
        sourceUrl: 'https://www.espn.com/college-football/story/_/id/33100588',
      },
      {
        id: 'cw-t2',
        question: 'In what year did the Bears last hold the No. 1 overall pick before 2024?',
        options: [
          {id: 'a', text: '1951'},
          {id: 'b', text: '1958'},
          {id: 'c', text: '1947'},
          {id: 'd', text: '1965'},
        ],
        correctId: 'c',
        explanation: 'The Bears used the No. 1 overall pick in 1947, selecting back Bob Fenimore — making the 2024 selection of Caleb Williams a 77-year franchise milestone.',
        sourceUrl: 'https://www.pro-football-reference.com/years/2024/draft.htm',
      },
    ],
  },
  '4259545': {
    name: "D'Andre Swift",
    facts: [
      {
        id: 'ds-philly',
        text: 'Born and raised in Philadelphia, Pennsylvania — Swift grew up playing in one of the most competitive youth football markets in the country.',
        sourceUrl: 'https://www.chicagobears.com/team/players-roster/dandre-swift/',
        sourceLabel: 'Chicago Bears roster',
      },
      {
        id: 'ds-uga',
        text: 'Played college football at the University of Georgia, winning two SEC Championships alongside teammates who would become top NFL picks.',
        sourceUrl: 'https://georgiadogs.com/',
        sourceLabel: 'Georgia Bulldogs',
      },
      {
        id: 'ds-lions',
        text: 'Drafted 35th overall by the Detroit Lions in the second round of the 2020 NFL Draft.',
        sourceUrl: 'https://www.pro-football-reference.com/years/2020/draft.htm',
        sourceLabel: 'Pro Football Reference',
      },
      {
        id: 'ds-bears',
        text: 'Signed a three-year deal with Chicago in 2024, joining a Bears offense rebuilt around first-overall pick Caleb Williams.',
        sourceUrl: 'https://www.chicagobears.com/team/players-roster/dandre-swift/',
        sourceLabel: 'Chicago Bears roster',
      },
    ],
    trivia: [
      {
        id: 'ds-t1',
        question: 'Which team originally drafted D\'Andre Swift?',
        options: [
          {id: 'a', text: 'Philadelphia Eagles'},
          {id: 'b', text: 'Green Bay Packers'},
          {id: 'c', text: 'Detroit Lions'},
          {id: 'd', text: 'Chicago Bears'},
        ],
        correctId: 'c',
        explanation: 'Swift was selected 35th overall by the Detroit Lions in the 2020 NFL Draft. He also had a brief stint with the Eagles before signing with Chicago in 2024.',
        sourceUrl: 'https://www.pro-football-reference.com/years/2020/draft.htm',
      },
      {
        id: 'ds-t2',
        question: 'What conference championship did D\'Andre Swift win in college?',
        options: [
          {id: 'a', text: 'Big Ten Championship'},
          {id: 'b', text: 'ACC Championship'},
          {id: 'c', text: 'SEC Championship'},
          {id: 'd', text: 'Pac-12 Championship'},
        ],
        correctId: 'c',
        explanation: 'Swift helped the Georgia Bulldogs win SEC Championships during his time in Athens, playing alongside a deep roster of NFL-bound talent.',
        sourceUrl: 'https://georgiadogs.com/',
      },
    ],
  },
  '4431299': {
    name: 'Rome Odunze',
    facts: [
      {
        id: 'ro-togo',
        text: 'Born in Lomé, Togo, Odunze moved to the Seattle area as a child — a path that took him from West Africa to the Pacific Northwest to the NFL.',
        sourceUrl: 'https://www.chicagobears.com/team/players-roster/rome-odunze/',
        sourceLabel: 'Chicago Bears roster',
      },
      {
        id: 'ro-uw',
        text: 'Attended the University of Washington, where he earned All-Pac-12 recognition and helped the Huskies reach the 2024 College Football Playoff National Championship game.',
        sourceUrl: 'https://gohuskies.com/',
        sourceLabel: 'Washington Huskies',
      },
      {
        id: 'ro-draft',
        text: 'Drafted 9th overall by Chicago in the 2024 NFL Draft — joining first-overall pick Caleb Williams on a Bears offense being rebuilt from the ground up.',
        sourceUrl: 'https://www.pro-football-reference.com/years/2024/draft.htm',
        sourceLabel: 'Pro Football Reference',
      },
      {
        id: 'ro-biletnikoff',
        text: 'Named a Biletnikoff Award finalist in 2023, the annual award given to the nation\'s top college wide receiver.',
        sourceUrl: 'https://www.biletnikoffaward.com/',
        sourceLabel: 'Biletnikoff Award',
      },
    ],
    trivia: [
      {
        id: 'ro-t1',
        question: 'What country was Rome Odunze born in?',
        options: [
          {id: 'a', text: 'Nigeria'},
          {id: 'b', text: 'Ghana'},
          {id: 'c', text: 'Togo'},
          {id: 'd', text: 'Senegal'},
        ],
        correctId: 'c',
        explanation: 'Odunze was born in Lomé, the capital of Togo, before moving to the Seattle, Washington area where he developed into a top college recruit.',
        sourceUrl: 'https://www.chicagobears.com/team/players-roster/rome-odunze/',
      },
      {
        id: 'ro-t2',
        question: 'Which college did Rome Odunze attend?',
        options: [
          {id: 'a', text: 'Oregon'},
          {id: 'b', text: 'Washington State'},
          {id: 'c', text: 'USC'},
          {id: 'd', text: 'Washington'},
        ],
        correctId: 'd',
        explanation: 'Odunze played for the University of Washington Huskies, earning All-Pac-12 honors and helping UW reach the 2024 College Football Playoff National Championship game.',
        sourceUrl: 'https://gohuskies.com/',
      },
    ],
  },
};

export function getPlayerBeyond(espnId?: string, gsisId?: string): PlayerBeyond | undefined {
  if (espnId && BEYOND_DATA[espnId]) return BEYOND_DATA[espnId];
  if (gsisId) {
    const bare = gsisId.replace(/^gsis:/, '');
    if (BEYOND_DATA[bare]) return BEYOND_DATA[bare];
  }
  return undefined;
}
