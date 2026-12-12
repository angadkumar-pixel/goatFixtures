// ─────────────────────────────────────────────────────────────────────────────────────────────
//  THE GOAT — THIS TOURNAMENT.  The only file you need to edit to set up the teams.
//
//  Doubles, two separate categories, both ROUND ROBIN (every team plays every other team in its pool once):
//    Boys Doubles  — one pool of 5 teams (10 matches), then the Final: 1st v 2nd.
//    Girls Doubles — Pool 1 (4 teams, 6 matches) + Pool 2 (3 teams, 3 matches), then the Final: winner v winner.
//  Standings: most wins; level on wins → who won the match between them. The Final fills itself in once the
//  pools are finished. A tie that can't be split → tap the Final in the Control Room and type the names.
//
//  HOW TO CHANGE A NAME (e.g. the boy replacing Anmol Khanna)
//    1. Replace the name below (keep the quotes and commas). Each team = [player 1, player 2].
//    2. Commit + push (Vercel redeploys by itself, ~1 min).
//    3. Control Room → 🏆 Tournament → “Update names from tournament file”. Results so far are kept.
//    (Or tap a match in the Control Room and type the name there.)
//
//  “Start fresh from tournament file” (Control Room → 🏆 Tournament) wipes EVERYTHING in the
//  database (matches, results) and builds these pools again. Needed after adding/removing teams.
// ─────────────────────────────────────────────────────────────────────────────────────────────
module.exports = {
  title: 'THE GOAT Badminton Tournament',
  subtitle: 'Next 10 Matches',

  // Put every match straight into the order of play (the board's top 10, the rest in "Up next").
  autoFill: true,

  // Timing (tentative times on the board): one Boys + one Girls match at the same time, 20 minutes each, from 11:00.
  matchesAtOnce: 2,
  matchMinutes: 20,
  restMinutes: 0,

  categories: [
    {
      name: 'Boys Doubles',
      start: '11:00',
      pools: [
        { name: 'Round Robin', teams: [
          ['Sanchit Gupta',        'Karan Singh'],        // Team 1
          ['Aman Agarwal',         'Priyanshu Rajput'],   // Team 2
          ['Prakash Leon Crasto',  'Harsh Yadav'],        // Team 3
          ['Player 4-1',           'Rahul Jain'],         // Team 4 (Anmol Khanna's replacement: name to come)
          ['Vanshaj Arora',        'Shivam Bhatnagar'],   // Team 5
        ] },
      ],
      final: 'top 2',          // Final: 1st v 2nd of the round robin
    },
    {
      name: 'Girls Doubles',
      start: '11:00',
      pools: [
        { name: 'Pool 1', teams: [
          ['Ruchika Sahoo',        'Khushi Tomar'],       // Team 1
          ['Neha Sinha',           'Anam Naaz'],          // Team 2
          ['Vaishali Yadav',       'Mugdha Choudhary'],   // Team 3
          ['Priyamvada Mukherjee', 'Yashika Thukra'],     // Team 4
        ] },
        { name: 'Pool 2', teams: [
          ['Suhani Gupta',         'Lavisha Bansal'],     // Team 5
          ['Avica Singh',          'Ranjana Wadhwa'],     // Team 7
          ['Bhumika',              'Isha Gupta'],         // Team 8
        ] },
      ],
      final: 'pool winners',   // Final: winner of Pool 1 v winner of Pool 2
    },
  ],
};
