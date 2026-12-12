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
      name: 'Girls Doubles',
      start: '11:00',
      pools: [
        { name: 'Pool 1', teams: [
          ['Vaishali', 'Mugdha'],      // T1
          ['Priyamvada', 'Yashika'],   // T2
          ['Avica', 'Ranjana'],        // T3
        ] },
        { name: 'Pool 2', teams: [
          ['Bhumika', 'Isha'],         // T4
          ['Lavisha', 'Khushi'],       // T5
          ['Sumedha', 'Pooja'],         // T6
        ] },
      ],
      final: 'pool winners',   // Final: winner of Pool 1 v winner of Pool 2 (you choose them in the Control Room)
    },
    {
      name: 'Boys Doubles',
      start: '11:00',
      pools: [
        { name: 'Pool 1', teams: [
          ['Gaurav', 'Prakash'],       // T1
          ['Aman', 'Vanshaj'],         // T2
          ['Shivam', 'Harsh'],         // T3
          ['Jagdish', 'Abhinav'],      // T7 (added)
        ] },
        { name: 'Pool 2', teams: [
          ['Karan', 'Abhishek'],       // T4
          ['Bhavuk', 'GK'],            // T5
          ['Shubham', 'Jasmit'],       // T6
          ['Devang', 'Aman'],          // T8 (added)
        ] },
      ],
      final: 'pool winners',   // Final: winner of Pool 1 v winner of Pool 2 (you choose them in the Control Room)
    },
  ],
};
