// ─────────────────────────────────────────────────────────────────────────────────────────────
//  THE GOAT — THIS TOURNAMENT.  The only file you need to edit to set up the teams.
//
//  Doubles, two separate categories, each its own bracket, starting from the Quarter Finals:
//    Boys Doubles (2 boys v 2 boys) and Girls Doubles (2 girls v 2 girls).
//    4 Quarter Finals → 2 Semi Finals → Final, per category (7 matches each, 14 in all).
//    QF row 1 winner meets QF row 2 winner in Semi Final 1; rows 3 + 4 → Semi Final 2.
//
//  HOW TO ADD THE NAMES LATER
//    1. Replace a placeholder ('Girls Team 1' …) with the pair, e.g. 'Riya Shah / Anya Rao'.
//       Add a WhatsApp number next to it if you have one (one number per team), or leave ''.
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
      name: 'Girls Doubles',
      start: '',            // optional start time, e.g. '10:00' or '2pm' (India time). '' = no fixed start
      quarterFinals: [
        //  Team A                    WhatsApp A    Team B                    WhatsApp B
        ['Girls Team 1',              '',           'Girls Team 2',           ''],   // QF 1
        ['Girls Team 3',              '',           'Girls Team 4',           ''],   // QF 2
        ['Girls Team 5',              '',           'Girls Team 6',           ''],   // QF 3
        ['Girls Team 7',              '',           'Girls Team 8',           ''],   // QF 4
      ],
    },
    {
      name: 'Boys Doubles',
      start: '',
      quarterFinals: [
        ['Boys Team 1',              '',           'Boys Team 2',           ''],   // QF 1
        ['Boys Team 3',              '',           'Boys Team 4',           ''],   // QF 2
        ['Boys Team 5',              '',           'Boys Team 6',           ''],   // QF 3
        ['Boys Team 7',              '',           'Boys Team 8',           ''],   // QF 4
      ],
    },
  ],
};
