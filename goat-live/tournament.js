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
//       The board shows each team as "Player 1 & Player 2". (No phone numbers / WhatsApp this tournament.)
//       (Placeholders are numbered 1–32 across both categories on purpose: two teams must never have the same name.)
//    2. Commit + push (Vercel redeploys by itself, ~1 min). Laptop server: just save the file.
//    3. Control Room → 🏆 Tournament → “Update names from tournament file”.
//       Names change everywhere (board, brackets, later rounds) — results so far are kept.
//    (Or just tap a match in the Control Room and type the names there. Both work.)
//
//  “Start fresh from tournament file” (Control Room → 🏆 Tournament) wipes EVERYTHING in the
//  database (matches, results) and builds these brackets again.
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

  // Timing (tentative times on the board): both categories play side by side, a match every 20 minutes:
  //   Match 1 11:00 · Match 2 11:20 · Match 3 11:40 · Match 4 12:00 · SF1 12:20 · SF2 12:40 · Final 13:00
  matchesAtOnce: 2,     // one Boys + one Girls match at the same time
  matchMinutes: 20,
  restMinutes: 0,       // no forced rest, so the Final can follow SF2 straight away (13:00)

  categories: [
    {
      name: 'Boys Doubles',   // sheet "Badminton- Men"
      start: '11:00',         // start time (India time)
      quarterFinals: [
        //  Team A: player 1, player 2                       Team B: player 1, player 2
        ['Sanchit Gupta',       'Karan Singh',               'Player 8-1',     'Player 8-2'      ],   // Match 1 (QF 1)  11:00
        ['Aman Agarwal',        'Priyanshu Rajput',          'Player 7-1',     'Player 7-2'      ],   // Match 2 (QF 2)  11:20
        ['Prakash Leon Crasto', 'Harsh Yadav',               'Player 6-1',     'Player 6-2'      ],   // Match 3 (QF 3)  11:40
        ['Anmol Khanna',        'Rahul Jain',                'Vanshaj Arora',  'Shivam Bhatnagar'],   // Match 4 (QF 4)  12:00
      ],                                                     // SF1 = W1 v W2 12:20 · SF2 = W3 v W4 12:40 · Final 13:00
    },
    {
      name: 'Girls Doubles',  // sheet "Badminton- Women"
      start: '11:00',
      quarterFinals: [
        ['Jasmine Sahniy',      'Ruchika Sahoo',             'Bhumika',        'Isha Gupta'      ],   // Match 1 (QF 1)  11:00
        ['Neha Sinha',          'Anam Naaz',                 'Avica Singh',    'Ranjana Wadhwa'  ],   // Match 2 (QF 2)  11:20
        ['Vaishali Yadav',      'Mugdha Choudhary',          'Divya Batra',    'Khushi Tomar'    ],   // Match 3 (QF 3)  11:40
        ['Priyamvada Mukherjee','Yashika Thukra',            'Suhani Gupta',   'Lavisha Bansal'  ],   // Match 4 (QF 4)  12:00
      ],                                                     // SF1 = W1 v W2 12:20 · SF2 = W3 v W4 12:40 · Final 13:00
    },
  ],
};
