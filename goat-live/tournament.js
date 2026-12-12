// ─────────────────────────────────────────────────────────────────────────────────────────────
//  THE GOAT — THIS TOURNAMENT.  The only file you need to edit to set up the teams.
//
//  Doubles, two separate categories, each its own bracket, starting from the Quarter Finals:
//    Boys Doubles (2 boys v 2 boys) and Girls Doubles (2 girls v 2 girls).
//    4 Quarter Finals → 2 Semi Finals → Final, per category (7 matches each, 14 in all).
//    QF row 1 winner meets QF row 2 winner in Semi Final 1; rows 3 + 4 → Semi Final 2.
//
//  HOW TO ADD THE NAMES LATER
//    1. Replace the placeholders ('Player 1', 'Player 2' …) with the real names — two players per team.
//       The board shows each team as "Player 1 & Player 2". Add one WhatsApp number per team, or leave ''.
//       (Placeholders are numbered 1–32 across both categories on purpose: two teams must never have the same name.)
//    2. Commit + push (Vercel redeploys by itself, ~1 min). Laptop server: just save the file.
//    3. Control Room → ⚙ Tournament → “Update names from tournament file”.
//       Names change everywhere (board, brackets, later rounds) — results so far are kept.
//    (Or just tap a match in the Control Room and type the names there. Both work.)
//
//  “Start fresh from tournament file” (Control Room → ⚙ Tournament) wipes EVERYTHING in the
//  database (matches, results, phone numbers, WhatsApp log) and builds these brackets again.
//
//  Notes: keep the quotes and commas. A team written as 'Bye' goes straight to the Semi Final.
//  Don't add/remove rows after setting up (that needs “Start fresh”).
// ─────────────────────────────────────────────────────────────────────────────────────────────
module.exports = {
  title: 'THE GOAT Badminton Tournament',
  subtitle: 'Next 10 Matches',

  // Put the Quarter Finals straight into the order of play (the board's top 10) after “Start fresh”,
  // and keep the top 10 filled by itself as Semi Finals / Finals become known. false = you add them yourself.
  autoFill: true,

  categories: [
    {
      name: 'Boys Doubles',
      start: '',            // optional start time, e.g. '10:00' or '2pm' (India time). '' = no fixed start
      quarterFinals: [
        //  Team A: player 1, player 2, WhatsApp    Team B: player 1, player 2, WhatsApp
        ['Player 1', 'Player 2', '',      'Player 3', 'Player 4', ''],   // QF 1
        ['Player 5', 'Player 6', '',      'Player 7', 'Player 8', ''],   // QF 2
        ['Player 9', 'Player 10', '',      'Player 11', 'Player 12', ''],   // QF 3
        ['Player 13', 'Player 14', '',      'Player 15', 'Player 16', ''],   // QF 4
      ],
    },
    {
      name: 'Girls Doubles',
      start: '',
      quarterFinals: [
        ['Player 17', 'Player 18', '',      'Player 19', 'Player 20', ''],   // QF 1
        ['Player 21', 'Player 22', '',      'Player 23', 'Player 24', ''],   // QF 2
        ['Player 25', 'Player 26', '',      'Player 27', 'Player 28', ''],   // QF 3
        ['Player 29', 'Player 30', '',      'Player 31', 'Player 32', ''],   // QF 4
      ],
    },
  ],
};
