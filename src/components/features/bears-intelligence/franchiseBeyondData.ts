// Verified franchise facts and trivia — all entries require a cited public source.
// Do not add facts without a verifiable URL.
import type {PlayerBeyond} from './beyondData';

export const FRANCHISE_BEYOND: PlayerBeyond = {
  name: 'Chicago Bears',
  facts: [
    {
      id: 'fr-founded',
      text: 'The franchise was founded in 1920 as the Decatur Staleys by George Halas. They moved to Chicago in 1921, became the Chicago Staleys, then renamed the Chicago Bears in 1922 — a nod to baseball\'s Cubs, their Wrigley Field co-tenants.',
      sourceUrl: 'https://www.pro-football-reference.com/teams/chi/',
      sourceLabel: 'Pro Football Reference',
    },
    {
      id: 'fr-1940-championship',
      text: 'On December 8, 1940, the Bears defeated the Washington Redskins 73–0 in the NFL Championship — the most lopsided title game in professional football history. The Bears scored 11 touchdowns and converted 5 of 10 extra-point attempts due to kicks sailing wide after early successes.',
      sourceUrl: 'https://www.pro-football-reference.com/boxscores/194012080was.htm',
      sourceLabel: 'Pro Football Reference',
    },
    {
      id: 'fr-super-bowl-xx',
      text: 'Super Bowl XX, January 26, 1986: the Bears defeated the New England Patriots 46–10, the most dominant Super Bowl performance to that point. The 1985 Bears finished 15–1 in the regular season and allowed just 10 points across three postseason games before the final.',
      sourceUrl: 'https://www.pro-football-reference.com/super-bowl/XX.htm',
      sourceLabel: 'Pro Football Reference',
    },
    {
      id: 'fr-payton-record',
      text: 'Walter Payton retired in 1987 as the NFL\'s all-time leading rusher with 16,726 career yards — a record he held for 15 years until Emmitt Smith surpassed it in 2002. Payton was inducted into the Pro Football Hall of Fame in 1993.',
      sourceUrl: 'https://www.pro-football-reference.com/players/P/PaytWa00.htm',
      sourceLabel: 'Pro Football Reference',
    },
    {
      id: 'fr-halas',
      text: 'George Halas — "Papa Bear" — coached the Bears for 40 seasons across four separate stints and won 6 NFL championships. He is the only person to have been a member of the NFL in every decade of the league\'s existence from its founding through the 1980s.',
      sourceUrl: 'https://www.profootballhof.com/players/george-halas/',
      sourceLabel: 'Pro Football Hall of Fame',
    },
    {
      id: 'fr-hof',
      text: 'The Bears have produced 32 Pro Football Hall of Fame inductees — the most of any NFL franchise — including Dick Butkus (1979), Gale Sayers (1977), Walter Payton (1993), Mike Singletary (1998), and Brian Urlacher (2018).',
      sourceUrl: 'https://www.profootballhof.com/teams/chicago-bears/',
      sourceLabel: 'Pro Football Hall of Fame',
    },
  ],
  trivia: [
    {
      id: 'fr-trivia-sb',
      question: 'What was the final score of Super Bowl XX between the Bears and the Patriots?',
      options: [
        {id: 'a', text: '46–10 Bears'},
        {id: 'b', text: '35–21 Bears'},
        {id: 'c', text: '28–14 Bears'},
        {id: 'd', text: '42–17 Bears'},
      ],
      correctId: 'a',
      explanation: 'The Bears won 46–10, the most dominant Super Bowl performance at the time. The only Patriots points came on a Tony Franklin field goal and a fumble recovery touchdown by Irving Fryar.',
      sourceUrl: 'https://www.pro-football-reference.com/super-bowl/XX.htm',
    },
    {
      id: 'fr-trivia-founded',
      question: 'What was the original name of the Chicago Bears franchise when it was founded in 1920?',
      options: [
        {id: 'a', text: 'Chicago Cardinals'},
        {id: 'b', text: 'Decatur Staleys'},
        {id: 'c', text: 'Chicago Tigers'},
        {id: 'd', text: 'Illinois Bears'},
      ],
      correctId: 'b',
      explanation: 'The franchise began as the Decatur Staleys, sponsored by the A.E. Staley Company starch manufacturer. George Halas moved the team to Chicago in 1921 and renamed them the Bears in 1922.',
      sourceUrl: 'https://www.pro-football-reference.com/teams/chi/',
    },
    {
      id: 'fr-trivia-1940',
      question: 'By what score did the Bears win the 1940 NFL Championship — the most lopsided in league history?',
      options: [
        {id: 'a', text: '56–0'},
        {id: 'b', text: '63–7'},
        {id: 'c', text: '73–0'},
        {id: 'd', text: '59–14'},
      ],
      correctId: 'c',
      explanation: 'The Bears defeated the Washington Redskins 73–0 on December 8, 1940. The game was so one-sided that the Bears were asked to stop kicking extra points through the uprights to avoid losing too many footballs into the stands.',
      sourceUrl: 'https://www.pro-football-reference.com/boxscores/194012080was.htm',
    },
    {
      id: 'fr-trivia-payton',
      question: 'Walter Payton retired as the NFL\'s all-time leading rusher. How many career rushing yards did he finish with?',
      options: [
        {id: 'a', text: '14,860 yards'},
        {id: 'b', text: '15,269 yards'},
        {id: 'c', text: '16,726 yards'},
        {id: 'd', text: '17,418 yards'},
      ],
      correctId: 'c',
      explanation: 'Payton finished with 16,726 career rushing yards, a record he held from his 1987 retirement until Emmitt Smith broke it in October 2002. Payton\'s number 34 is one of only 13 retired by the Bears.',
      sourceUrl: 'https://www.pro-football-reference.com/players/P/PaytWa00.htm',
    },
  ],
};
