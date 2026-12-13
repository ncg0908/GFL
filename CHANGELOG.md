# Changelog

What changed in Gridiron Football League, and why. Newest first.

## Free agents draw real bidding wars

- **Offers are interest, not money already spent:** a computer team can now court several free agents at once, up to about
  2.25 times what it can spend, as real teams talk to more than one target. Before, a team with $30M of room could chase only
  one star, so top free agents drew one to three offers. Offers are settled best player first, and a team's offer drops out
  once signing would push it past its cap room less a cushion to fill the roster, so no team spends more than before.
- **Checked over 4 leagues of 30 seasons:** top-10 free agents draw about 6.5 offers in the first decade and 8.5 after
  (3.4 and 4.1 before), 95% of free agents rated 80+ sign in free agency (86% before), and deadline offers for veterans,
  the cap, cap room and parity are unchanged in every decade.

## Pay by position, without the money rework

The last two rounds were meant only to check each position's worth against average NFL pay, but they also rebuilt the
money: real-dollar salaries, a $220M cap that barely grew, and computer GMs that spent nearly all their room. That left
computer teams with almost no cap room, so top free agents drew no offers and contenders stopped buying veterans at the
trade deadline. This round puts the money back the way it was and keeps only the position realignment.

- **Back as before:** the $200M opening cap and its yearly growth, the old pay curve, rookie scale, re-signing, free agency
  bidding and computer trading. Money shows in game dollars again (the $301.2M real-NFL display is gone), and all of the
  last round's cap and spending changes are undone.
- **Kept:** each position's weight in the team rating and on game day, its trade value, and its draft and roster value, all
  set from average NFL pay by position. The interface, Neon theme, skill page, trophy and hair fixes are untouched.
- **Contract asks by position:** the top asking price at each position now follows average NFL pay, scaled so a full
  lineup costs what it did. A star QB can ask up to about $53M (was $45M), DL $30M (was $26M), RB $17M (was $13M) and
  LB $12M (was $17M); WR, OL, CB, TE and S barely move. A lineup of 24 starters rated 85 still asks over twice the cap.
- **Saves:** a save from the last round loads with its cap raised back to at least $200M and its free agents' asks repriced.
- **Story fix:** a traded player is only said to get "a chance to start" when he would start for his new team.
- **Checked over decades:** 4 leagues of 30 seasons each, against the game before the pay rounds. Top-10 free agents draw
  3.5 offers each (3.9 before; 0.5 in the broken build), 85% of free agents rated 80+ sign in free agency (94% before;
  32% broken), a 30+ veteran rated 75+ draws 6.3 offers at the deadline (6.6 before; 1.0 broken), and computer teams keep
  about $25M of room in season ($27M before; $0.3M broken). The cap, room, offers and trades hold steady across all three
  decades, and parity and maxed-GM results match the old game.

## The salary cap is a squeeze again

- **Cap:** a new league's cap opens at $220M instead of the NFL's $301.2M. Only the 24 starters (22 plus the kicker and punter)
  move results much, so the cap has to stop anyone, you or a computer GM, from simply buying a lineup of stars: 24 starters
  rated 85 now ask about $480M, over twice the cap, much as they did under the old $200M cap and the old, lower salaries.
- **Pay:** each position's stars are paid what they were (its 10 x starters best players still ask what the NFL's top earners
  make), but the curve below them is steeper, as real NFL pay is: fringe starters earn far less than stars and most backups
  earn little over the minimum. A whole roster now asks about what an NFL payroll is. Before, depth was overpaid and stars
  were cheap against the cap, which is why money stopped mattering.
- **Cap moves:** the cap follows the market at 90% of what rostered players are worth, up to +5% or down to 10% a year,
  never below what any team already owes for next season. It no longer climbs 6% a year and loosens the squeeze.
  A league saved before this keeps its cap and contracts, and the cap comes down over about three seasons.
- **Computer teams:** they keep room for their draft picks and a small cushion when they spend in free agency, fill the
  bench with cheaper players, and a good free agent left over after the draft takes the place of a clearly weaker backup
  (he takes what teams can pay), so 70-rated players don't sit out while 55-rated backups keep their places.
  A star left over never drops below a quarter of his price, so waiting out free agency doesn't land one for the minimum.
  A team with no backup quarterback signs one before any other bench place.
- Balance (4 leagues x 15 seasons, against the last build): scoring unchanged (22.8 points a game), team ratings spread
  less and stay that way (2.8 to 2.6 instead of 3.2 to 4.2), about half as many trades between computer teams (20 a
  season) and fairer ones. A computer-run GM spending skill points the usual way wins 55% and makes the playoffs 56% of
  the time, close to the five best computer GMs (57% and 65%).
- The career balance test now settles the test GM's expiring contracts as a computer GM would. Before, they stayed on
  their old salaries for good, which no player can do in the game.
- Tests: the rules suite checks that a new league opens at $220M with no team over the cap, that a lineup of 85-rated
  starters asks over twice the cap, that a computer team refills its bench under the cap, that the cap never drops below a
  team's commitments, and that an older save keeps its cap. New same-seed baseline. The story check allows a retirement
  story's career to end a season or two early for a veteran who sat unsigned before retiring.

## Simpler skill points page, the trophy held from behind, and no grey-haired players

- **Skill points:** the respec button and the long explanation at the bottom of the page are gone. Respec is no longer
  in the game, and the career wrap-up no longer lists it.
- **Champions card:** the Bowl MVP's raised hand now sits behind the Gridiron Bowl trophy, holding it from behind,
  instead of a fist that looked like it went through the base.
- **Faces:** players never get grey hair, however old they are. Only GMs grey as they age.
- Tests: the rules suite checks that no player's face, head shot, cover or champions card ever has grey hair, and that
  a player looks the same at 22 and at 44.

## Fixes from a code health check

- **Overtime:** when a score on the last snap of an overtime period sends the game to another period, the next period now
  opens with a real kickoff (the play-by-play says who receives it). Before, it started from the spot of a kickoff that was
  never played, which could leave a team at the 1-yard line or give the ball to the wrong side.
- **Overtime:** a pick-six or fumble return that wins overtime on the first possession no longer has an extra point after it.
- **Live view:** starting a new career or loading a save without reloading the page no longer shows players, team colors
  or play timings from the league before.
- **Live view:** when a declined flag and a late hit happen on the same snap, both flags are thrown.
- **Sportsbook:** Total touchdowns counts pick-sixes, fumble returns and blocked-punt returns in games that keep no
  play-by-play, and Highest-scoring quarter pays every quarter that ties for the most points.
- **Locker room:** a player who was feuding with a teammate who leaves no longer also gets upset about losing him.
- **Computer GMs:** a team signing a better backup quarterback checks it can afford him before releasing anyone.
- **Stories:** "after two straight NY Skyliners wins" (it said "win" for the two team names that read as plural).
- **Hall of Fame:** players from the Surf, Fog, Empire, Blizzard, Krewe, Rhythm, Stampede and Sasquatch are "best known
  for his years with the Los Angeles Surf" instead of "best known as a Los Angeles Surf".
- Removed a few style rules that were set and then immediately overridden, and two bits of code that did nothing.
- Tests: a new suite checks these overtime rules from set game moments, the field's memory after a new league or a
  loaded save, and the sportsbook's touchdown count.

## Real NFL pay: the cap, what players ask, and how much each position decides games

- **The salary cap is the real one.** A new league starts at the 2026 NFL cap, $301.2M, and still moves every offseason
  with league payrolls, as before. Every amount in the game (contracts, asks, cap room, dead money) is shown on that scale.
- **Players ask what the NFL pays.** Each position has its own market, fitted so the league's best quarterback asks about
  what the NFL's highest-paid quarterback makes, its 10th-best about what the 10th-highest-paid makes, and so on down the
  list. In a new league the best player at each position asks about $60M at quarterback, $55M on the defensive line,
  $47M at receiver, $40M at cornerback, $31M on the offensive line, $26M at running back, $24M at safety, $22M at
  linebacker, $18M at tight end, $7M at kicker and $4M at punter. Rookie deals follow the real 2026 rookie scale (about $13.6M a year for the first pick).
- **Positions matter as much as they are paid.** The 46% offense / 46% defense / 8% special teams split is gone. Each
  position's weight is its share of real pay: what a starting-calibre player there makes (the average of the top
  10 x starters contracts) times the number of starters. Offense is now about 54%, defense 44%, special teams 2%.
  The biggest single groups are the offensive line (20%), the defensive line (19%), receivers (16%), cornerbacks (12%)
  and the quarterback (11%). The team rating, game day, computer GMs' free agency, re-signing, trades, roster moves and
  the draft board all use these same weights.
- Pay data: Over The Cap's contract list (overthecap.com/contracts, December 2026), the NFL's 2026 cap announcement,
  and the 2026 rookie scale as reported by FanSided and Pro Football Network.
- **Champions screen:** one button. Raise the trophy, and it turns into Continue to skill point wheel (or Continue).
  The wheel's Continue button pops in and pulses when the wheel lands.
- **Champions cover story:** the Bowl MVP now holds the trophy by its base instead of the trophy passing through his hand.
- **GM profile:** Year by year shows the six latest seasons and a Show all button, like a franchise's season by season.
- **Skill tree:** the Development line fits on one row.
- **Draft prospect card:** the button just says Draft.
- **Live view:** a muffed punt is now recovered where the play-by-play spots it, and after a fumble the man who recovers
  it gets to the ball before he falls on it (he used to go down short of it when he started far away).
- Trade stories no longer call a team with a winning record and a top-12 ranking a rebuilder, or a losing, low-ranked
  team a win-now team.

## Retire from league, a career wrap-up, and a fairer skill point tree

- **Retire from league:** the front-office menu (tap your team's logo) has a third choice. It asks once, then your career
  ends, the league stops, and your career plays back as a wrap-up. Your save keeps the wrap-up; Main menu shows
  "Career wrap-up" in place of Continue, and you can start a new dynasty from there.
- **Every GM retires at 80**, you included. When the season you turn 80 ends, your career is over and the wrap-up
  starts. The front-office menu warns you when you are in your last season. Computer GMs now always retire at 80 too.
- **You can start as young as 18** (the youngest used to be 30), so a career can run more than 60 years.
- **The career wrap-up** is a run of full-screen cards, one idea each: your numbers, every team you ran and how they did
  before and with you, your best and worst seasons, the trophy case, your longest streaks, the games you remember
  (biggest win, worst loss, the one that hurt most, overtime, shutouts), your rivals among the other GMs and teams,
  your reputation over the years as a chart, your draft room (best pick, the steal, the bust), your trades and
  free-agent signings, the players who defined your teams, what your players won and the records they set, your front
  office, the kind of GM you were, where you rank among every GM the league has had, and last, the Hall of Fame verdict,
  judged on the same scorecard as the computer GMs. Tap the right of the screen for the next card, the left to go back.
  Each card fits the phone without scrolling.
- To make the wrap-up possible, your GM now keeps a record of every game, pick, trade and signing as it happens.
  Saves from before this start the record when they load and fill in what the league still remembers.
- **Draft button on prospect cards:** a draft prospect's card has a Draft button at the bottom. It is live only when you
  are on the clock, and greyed out otherwise, with the reason (opens after the season, opens after free agency, how many
  picks until yours, or no pick left).
- **Skill points:** the two counts at the top of the skill sheet are small now. The 60-point lifetime cap is gone. Every
  area costs the same, 30 points from 70 to 90 (Development used to cost half again as much), so the whole tree costs 150.
- **Skill point pay:** every contract now pays 2 to 5 skill points a season, in whole points. 2 is the league minimum,
  what a contender pays; the weakest roster in the league pays up to 5, and your reputation can tip an offer up or down
  by a point. Building a contender and re-signing no longer costs you points against the minimum, and leaving for a
  team that needs rebuilding pays more.
- **Gridiron Bowl prize wheel:** winning the Gridiron Bowl now adds a screen after the trophy celebration. Tap Spin and
  a wheel of 1 to 5 skill points spins and lands on your bonus, which goes straight into your bank. The result is saved
  the moment the wheel is ready, so closing the app or reloading shows the same result and never spins again. With
  Reduce Motion on, the wheel lands without spinning. The wheel fits an iPhone screen without scrolling.
- **Balance check** (6 test leagues, 20 seasons each, with the new pay, the prize wheel and the backup quarterback
  change): a GM who spends points as they come in now earns about 3.2 points a season from contracts, up from about
  2.6, plus the wheel after a title (about 3.3 points a spin), and has about 65 points spent after 20 seasons, up from
  about 48. That GM made the playoffs about 50% of the time, down from 59%, mostly because the bigger pay at weak teams
  now draws them to rebuilding jobs more often; titles held steady at about 5%. A GM with every area already at 90
  (roughly 45 seasons of pay) makes the playoffs about 78% of the time and wins about 13% of titles, against about 67%
  and 6.5% for the five best computer GMs. Each area still stops at 90, the same ceiling as the best computer GMs.
  Competitive balance across the league did not change.
- **Champions card:** the Gridiron Bowl MVP now stands on the card holding the game's own Gridiron Bowl trophy (the one
  from the title celebration and the bracket), with the title banner still on the left. The old silver trophy is gone
  from every card, including the playoff and Bowl preview thumbnails.
- **Free agent market:** a player's OVR now lines up with every other row even when his button reads Refuses or Passed.
  The shorter button used to make that row's right side narrower and push the OVR to the right.
- **Fewer good quarterbacks left in free agency:** computer teams now keep a real backup quarterback. During the
  season, any team whose No. 2 quarterback is clearly worse than a free agent signs him, paying for it by letting its
  weakest backup quarterback go (most teams spend right up to the cap, so before this almost nobody could afford one).
  An unsigned quarterback also drops his price to a backup's pay once free agency is over. Before, only a few GMs
  signed backups at all, so quarterbacks rated 70 to 85 piled up. In 6 test leagues played 8 seasons each the way a
  player would, the number of quarterbacks rated 70 or higher still unsigned at the end of the season fell from about
  1.0 to about 0.1 on average; 3 or more were left in 15% of seasons before (up to 7) and never now. One test league
  played through the real menus had 9 or 10 of them in every playoffs and now has 0 to 2. Fewer computer teams go
  without a second quarterback (about 1 team in a season before, about 0.5 now), and the average backup is a little
  better (68 to 69). The free agent market during the offseason works as before.
- **Final-week injury stories** no longer say a team is out of the playoff race while other last-week games are still
  to be played, or when it missed the playoffs only on a tiebreak.
- **Card headers are clean again:** the small grey notes in the top right corner of the visual cards in stories (such
  as "Tap for the player", "Tap for details", "Best to worst" or "Millions") are gone from every card. They were taken
  out once before and came back with a code-review fix; a test now fails if one ever shows up again. Rows you could tap
  still open the player or the deal.
- **Play-by-play faces:** in a game's play list, each play shows the face of the player it was about in place of the
  RUN or PASS label: the receiver on a catch, the quarterback on an incompletion or a spike, the ball carrier on a run or
  a kneel, the scorer on a touchdown, the sacker on a sack, the defender on an interception, the defender who forced a
  fumble (or the one who scooped it up and ran it back), the punter on a punt, the kicker on a field goal try, and the
  defender who made the stop on a safety. The ring around the face is the team's color, red on a turnover and gold on a
  touchdown. Flags and extra points keep their labels, and a play whose player is no longer in the league keeps its old
  label.

## Fixes from an outside code review

An outside review listed about 60 possible bugs. Each was checked against the code; these were real and are fixed.
None of them changes how games are played out, so results with the same seed are unchanged.

- **Story cards** now show their subtitles again, such as a contract's total value and years, a poll's percentage and
  chart legends. They had been dropped on every Wire card.
- **News feed:** an empty week shows the empty message again instead of a blank box.
- **Watching a game live:** a player's longest play this season no longer shows a wrong number while the game is on.
- **New league or a loaded save:** live-game team colours and playoff odds no longer carry over from the last league,
  and playoff odds update after a mid-week trade or signing.
- **Cover athlete:** a player who re-signed or extended with his own team is no longer called new in town.
- **Job offers:** a team now says how long since its last title, not its first.
- **Gridiron Bowl stories:** a team that lost the Bowl before is now said to have done so.
- **Honors night:** the snubbed finalist's quote shows even when the snub is the MVP race.
- **Free agency recap:** your team's card shows once, with its top signing and its biggest loss, instead of twice.
- **Penalties:** a 5-yard defensive flag on first and 10 now reads "1st and 5", not "automatic first down".
- **Team box scores:** first downs now count touchdown plays and penalty first downs; turnovers count muffed punts and
  kickoff fumbles; sacks count sacks for a safety.
- **Overtime tiebreaker field goal** now goes in the kicker's line, with its distance.
- **Interception returns** that stop short of the goal line no longer claim the full distance.
- **Sportsbook:** total touchdowns now include defensive and return touchdowns.
- **Computer rosters** no longer go over 53 when they sign emergency players.
- **Gridiron IQ:** the preseason issue keeps its preseason numbers when you open it later in the season.
- **Wire stat cards** viewed later in the season no longer rank old numbers against today's totals.
- **Recaps** now name the quarterback on a scramble touchdown.
- **Draft and awards art** show the story's year, not the current year; empty draft or award cards no longer break.
- **Game of the week:** a tie in points per game or allowed is no longer shown as a win for the home team.
- **Comeback stories** no longer call a comeback the biggest of the year when another one ties it.
- **Grammar:** "your Falcons sit" (not "sits"), "Offensive line ranks", "Boston at New York is a coin flip", lists of
  three read "A, B and C", and the Hall of Fame says "No safeties", not "No Ss".
- **Live game, fast speed:** the Gridiron Bowl halftime show runs its shorter fast cut.
- **Drive summaries:** a drive that ends on downs or a fumble now counts its last play's yards.
- **Trade history:** a player no longer in the league no longer pushes the row's text into the picture column.
- **Field view:** extra tight ends and fullbacks stay in to block blitzers, and passes to a blocker are protected on the
  first frame too.
- **Styling:** small green and red up/down marks no longer pick up the draft night layout; the free-agency offer
  buttons no longer change the live game's buttons; the cover-athlete teaser's shine now shows.
- **Trade stories** no longer say a player walks in as the starter when he is the backup on his new team.
- The story checker no longer mistakes "a 23-year-old woman told police she was assaulted by X" for X's age.

Left alone on purpose: claims that were wrong (the touchback line, the global focus outline, the midfield logo
opacity), harmless ones (duplicate picture ids, a shuffle of five plays, two cache keys), the blitz formula (correct
in effect, and changing it would shift every game) and the dead-code list (no effect on play).

## Screens: six fixes from play on an iPhone

- **Out of work, one call on the phone:** the call no longer pushes the screen into scrolling. The beach picture keeps its
  size; the call card got smaller instead (its four facts sit on one row, and the quote and buttons sit closer).
- **Champions screen:** everything fits on one screen with nothing to scroll. The trophy takes the room that is left, the
  logo and headline are a little smaller, and the two buttons share a row. Raise the trophy now beats gently and a shine
  sweeps across it until you press it.
- **Gridiron Bowl scoreboard:** both teams are labelled Neutral, not Away and Home, since the Bowl is at a neutral site.
- **Quick sim top box:** a play that wraps to a second line is no longer cut off at the bottom.
- **Your GM profile:** the reputation bar and the long explanation are gone (the number is still at the top right), and
  the season-by-season list is now a chart of your reputation over time.
- **Position filters** (All, QB, RB and so on) look like the game's tabs, such as My roster, My schedule and Morale, and
  still scroll sideways. The Hall of Fame keeps its gold colours in the same shape.
- The picture checks now include the champions screen and fail if it scrolls, or if a call scrolls the beach screen on
  the two larger iPhone sizes.

## GM career: skill points, reputation and contracts

Your GM now has a long-term loop: do well, your reputation rises, better contract offers come, they pay more skill
points, and the points make you a better GM. Skill points are what you can do; reputation is how the league sees you.
Your points only ever buy the edges the best computer GMs already have, up to the same ceiling, never beyond.

- **Skill points.** Five areas: Development, Draft, Trades, Free agency and Cap. Each starts at 70 and rises 2 a level up
  to 90, the rating of the best computer GMs. Levels cost 1, 1, 2, 2, 3, 3, 4, 4, 5, 5 points (Development costs half as
  much again), with a lifetime cap of 60 points, enough to max about two areas. Points come only from your contract,
  once each offseason; unspent points expire after three seasons, and you get one free respec per career.
- **What each area does.** Your team gets exactly what a computer GM with that rating would get: Development raises how
  fast your players grow, by the same formula the computer GMs use; Draft makes your scouting estimates closer to the
  truth and flags hidden gems your scouts would miss; Trades cuts the extra value other GMs demand from you (about 5%
  at 70, even at 90); Free agency makes players rate your offers a little higher; Cap gives a small discount on
  re-signings and extensions.
- **Reputation replaces your GM rating.** It runs 0 to 100, with 50 neutral. Each season it moves up to 10 points on your
  wins against what your roster was expected to win, with bonuses for division titles, playoff wins, conference titles
  and Gridiron Bowls and a penalty for falling far short, then drifts 15% back toward 50, so it reflects recent form. The
  season-end news says why ("Reputation +7: 12 wins with a roster expected to win 8, won the division"), and your GM
  profile shows the value and its history. It decides who offers you a contract and how many points they pay, how hard
  other GMs bargain with you in trades (8% extra at 0, 5% less at 100), and free agents who care about the front office
  weigh it twice as much as before. Wherever it is compared with a computer GM's rating (job market, Hall of Fame,
  stories, your GM card), the two scales are mapped onto each other.
- **Contracts instead of firings.** No GM is fired mid-contract any more, you or the computer GMs. When a contract ends,
  teams make offers (years and skill points a season); weaker rosters offer more points, contenders fewer. Your own team
  may decline to renew if your reputation is low; with no offers you sit out a season (you keep your points, earn none,
  and your reputation drifts toward 50) and the phone rings the next offseason. Computer GMs follow the same rules, so
  bad organizations still change hands.
- **Screens.** Your GM profile has a full-width Skill points button at the bottom, with a badge for unspent points that is
  highlighted when some are about to expire. It opens the skill sheet: the five areas with level, next cost and effect in
  plain words, points spent against the cap, unspent and expiring points, and the respec. Computer GMs' profiles have no
  such button. The offseason offers screen shows each team, years, points a season and the roster outlook.
- **Old saves** open with 0 points, a reputation mapped from the old 55 to 92 rating, and a contract built from your
  current tenure.
- **Balance check.** 20-season careers with an auto-GM that manages your team the way a computer GM would, with only the
  edges your points buy, in 8 leagues per spending plan, against the teams of the five best computer GMs each season:

  | | titles | Gridiron Bowl trips | playoffs | win % |
  |---|---|---|---|---|
  | before this change (old game) | 4.3% | 7.2% | 48.9% | 52.1% |
  | never spends | 3.3% | 8.3% | 45.0% | 54.0% |
  | spends as it earns, all areas | 2.6% | 5.1% | 48.7% | 53.2% |
  | spends everything on two areas | 9.0% | 15.4% | 63.5% | 59.9% |
  | five best computer GMs | 6.0% | 12.1% | 66.1% | 58.9% |

  A maxed-out GM ends up level with the best computer GMs, not above them. Before tuning, the first version paid points
  too fast and a maxed GM made the playoffs 76% of the time against 68% for the best computer GMs, so point pay was cut
  to about 2 to 3 a season, which also means the 60-point cap only fills over a long career. Reputation now moves: a
  typical career spans 30 points (it was 24 on the old rating), and runs of bad seasons cost the job in 4 of 8 leagues.
  League balance is unchanged with firings gone: team rating spread 3.7 (3.6 before), 60% of bottom-four teams back in
  the top half within three seasons (64% before, within run-to-run noise), and 2.8 GM changes a season (2.9 before).
- The balance tools are `tests/balance/career.js` and `tests/balance/career_report.py`.

## Tests: a quick tier on every pull request, the full suite every night and on every change to main

- Pull requests now run a quick tier instead of the whole suite. It still covers everything that can break a save or a
  game result: the page loads with no errors and the build is up to date, the same seed gives the same results, box
  score totals add up, saves round-trip and every old save opens and keeps playing, the story fact checks, and one
  season played through the menus (the full suite plays ten). The real-browser pictures are a small core set (home,
  team, a player card, league, a box score) at the 390-wide iPhone size, plus any screen named with `--screens` and any
  screen that has no saved picture yet, so a screen a change adds is always checked. Run it with `npm run test:quick`.
- The quick tier takes about 4.5 minutes here, against about 14 for the full suite. On GitHub it runs as two groups
  side by side.
- The full suite still runs automatically: every night, on every push to main (so every build that can be handed over
  has had a full run), and on demand. A failing full run blocks the next delivery of the game until it is fixed.
- Branch protection on main should require both quick groups ("quick tests (group 1 of 2)" and "quick tests (group 2 of
  2)") to pass before a pull request can merge, for admins too, so nothing merges while checks are still running. That
  is a repository setting the owner turns on in GitHub; until then, merges wait for every check by hand.

## Styles: the patch layers merged into the main style files, and 63 !important removed where it provably did nothing

- The five late "patch" style layers (`patch-ui6`, `patch-ui8`, `patch-ui9`, `patch-ui10`, `patch-pf`) are gone. Their
  rules now live in the main style files beside the rules for the same elements: a few were folded into the existing
  rule for that element (the draft lottery rows and buttons, the Hall of Fame number, the team history title) and the
  rest moved in next to their neighbours (lottery and start screen in `base.css`, player card header and trophy in
  `components.css`, bracket in `ceremonies-and-draft.css`, playoff recap cover in `features.css`). The page now has one
  main style block, plus the small logo-size block it always had.
- One rule needed care: draft night's `.dn` class also lands on the lottery's "down" arrows, so the arrows set their own
  padding on `.lt-mv.dn` instead of relying on coming last.
- `!important` went from 183 to 120. The 63 removed are the story tag colours (background, text and shadow for 21 tags).
  For those it was proven, not just observed, that nothing else can win: the only other rule that colours a tag pill is
  the plain pill rule, which is less specific; nothing sets those colours inline or animates them; and none of the
  places that colour a plain span ever holds a story tag. A new check in the `looks` test works out every tag's colour
  in every place story tags appear, so a later rule that paints over them fails the test.
- The other 120 stay because each one is overriding something real: 30 win against another rule in the saved screens,
  19 switch animations off for people who ask their phone for reduced motion, and the rest sit where a rule just as
  specific, an animation or a style set by the game's own code could otherwise win. Round 1 removed !important where the
  saved screens showed no difference, and that is how the draft grades lost their colour: the clash was on a screen the
  test runs never reached. So none was removed this time on that evidence alone.
- How the merge was checked: 422 saved screen states (3 seasons through the menus, 300 random taps and the main screens),
  each worked out at the three iPhone sizes, old styles against new, for every element and every property, including
  pressed states: 0 differences. The screen snapshots in `npm test` match, and on GitHub the real-browser test compares
  its pixel pictures.

## Five things that broke on the iPhone, fixed, each with a check that catches it

Each of these was working before round 1 and was broken by one of its changes. Each now has a test that fails if it
comes back.

- **Ranks spelled out in stat boxes.** The strength-of-schedule story and other stat boxes showed "first", "second" and
  "third" where a stat box needs 1st, 2nd, 3rd. Round 1's wording change (commit 975b20e) switched ranks to words
  everywhere, including the stat boxes, where words don't belong. Stat boxes, power-rank pairs and the all-time and
  season ranks are numbers again; ranks inside a sentence stay as words. The text test now fails on a rank spelled out
  in a stat box.
- **"receiver" with a small r.** Retirement stories for receivers began with a small "receiver ... announced his retirement". The same
  commit dropped the capital. Fixed, and the text test now fails on any story sentence that starts with a small letter.
- **Draft grades lost their color.** Some grade badges (A+, B-, C) came out grey. Round 1's style clean-up (commit
  67a6983) took the priority marker off three grade colors, so a later plain grey rule for the badge painted over
  them. All six grade colors have it back. A new test, `looks`, works out the final color of every grade badge in
  every place the badges are shown, and the browser test checks the same in Chromium.
- **Look-alike team colors in live games.** Two red teams (or two blues) were hard to tell apart on the scoreboard.
  The scoreboard, the win-probability line and the team stats bars now use the same pair of clearly different colors
  as the dots on the field, and the scoreboard text switches between dark and white to stay readable on them. The
  `looks` test checks all 1,984 pairings of teams: the closest pair is now 28.7 apart on the usual color-difference
  scale (under about 25 starts to look alike).
- **The beach was too short.** On the out-of-a-job screen the beach picture had been sized to leave room for the
  tallest card (a team's call), which left a thin strip most of the year. Now its height is worked out on the phone
  itself: it fills the screen when only the quiet card sits under it, and keeps that size all year, so a call or an
  offer scrolls a little on smaller phones instead of shrinking the picture. The browser test checks that the quiet
  screen doesn't scroll, that the beach is a proper size, and that it doesn't change size when a call comes in.

**The picture check was comparing the wrong pictures.** While checking the new beach and grade pictures, it turned out
that every saved picture since the browser test was added showed the same thing: the league scoreboard that opens after
a week is played. It covered the whole page, so every screen (home, team, league, box score and the rest) was a picture
of the week's scores, and the second week never got played because the scoreboard was in the way. The browser test now
closes the scoreboard before each screen, fails if anything covers a screen, fails if two screens come out as the same
picture, and checks that two weeks really were played. It also closes any open card (a player card stayed on top of
the next three screens), and pictures what the phone screen shows rather than a mostly empty 3,700 px page. The screen
snapshots in the page-model test had the same problem (whether the scoreboard was still open depended on timing), so it
closes the scoreboard too. All the saved pictures and snapshots were thrown out and taken again.

**Why the picture check missed the beach and the grades.** The saved pictures it compares against were taken after
round 1, when both were already broken, and neither screen was among the pictures (no draft recap and no beach in
the first two weeks of a new league). Both are now part of the browser test at all three iPhone sizes: a page of every
grade badge, the quiet beach and the beach with a call. When a screen is added to the test, the GitHub check saves
its first picture and commits it; a picture that changes is never saved over, it fails.

## Stories: every claim checked against the game

A new test, `stories`, plays four seasons in each of three leagues (about 1,470 stories) and checks every fact a
story states against the game's own data at the moment the story was written:

- **Records:** every W–L quoted for a team (now or last season), conference rank ("third in the AGC"), the top
  seed, first place in a division, games out of the last playoff spot, and record-book entries.
- **Streaks:** winning and losing streaks, "won N straight", when a streak ran, and the points scored and allowed
  during it.
- **Ages:** players' ages and the years of a retiring player's career.
- **"First since":** first playoff trip, playoff win, title-game trip or Gridiron Bowl trip "since" a year, "first
  in franchise history", and straight trips to the Gridiron Bowl.
- **Clinch and elimination:** a team said to have clinched a playoff spot or its division cannot be caught on the
  remaining schedule, a team said to be eliminated or out of the race cannot get in, and the games left are right.
- **Trade reasons:** the record and power ranking given for each side, "win now" or "rebuild" claims that fit the
  team's record, newcomers said to step straight into the lineup, and cap space cleared.
- **Cap room:** money a team is said to have under the cap.

About 1,940 claims are checked. Before the fix, 12 were wrong, all of one kind: when a team clinched, the story said
where it stood in the conference by raw record, not by the real seeding (division winners first, then
tiebreakers). For example, "Division champion: Atlanta" said Atlanta was sixth in the NGC when it was the fourth
seed. Clinch stories now use the real seed order. A wild card is described as holding a wild card for now (and, when
its record beats the top seed's, that the top seeds go to division winners), and a team tied with the top seed on
record is described as behind on tiebreakers. Every other kind had 0 wrong claims. After the fix: 0 wrong. Game
results are unchanged.

## Live field: four new checks, and the fixes they called for

The live audit (`tests/suites/live.js`) now checks four more things on every play of four games, plus 24 extra games
where only touchdowns, fumbles, muffs and returns are built (those come up only a few times a game). Each was fixed in
the field animation, and building a play is no slower than before (about 122 ms against 123 ms in the same run).

- **Return tacklers.** The man the play-by-play credits with the tackle on a return must be within 1.5 yards of the
  returner when he goes down. 7 of 120 were farther. Now the credited tackler is brought in to arm's length, and when
  a teammate is the one actually making the hit at that moment, the two swap places in the picture. Now 0 of 120.
- **Muffs and fumbles.** The ball must come loose where the play-by-play says, and the man who ends up with it must
  finish on the game's spot for the next play. 5 of 42 were off, mostly scoop-and-returns where the runner ran back
  to the spot he was tackled. The fumble spot now comes from the game's own record, and a downed man no longer slides
  after the whistle. Now 0 of 42.
- **Defenders after a score.** Defenders standing still for half a second after a touchdown, on their feet, counted as
  frozen. There were 394 such cases in 73 scores. Now defenders ease off, jog toward the scorer and peel away to the
  sideline. Now 0.
- **Players too close.** Two players' centres closer than 0.75 yard for more than a quarter second, both standing,
  except handoffs, a pass and its catcher, a tackler wrapping up his runner and two men going up for the same ball.
  There were 53. Two tacklers hitting the same runner now come in from different sides, and the tackler the game
  credits keeps contact without being pushed off. Now 4, and the test fails above 4: an offensive lineman engaged
  with the pass rusher just before a sack, two defenders crossing at a strip sack, a lineman falling on a loose ball
  next to the man who knocked it out, and two teammates walking 0.71 yard apart after the whistle.
- Along the way the older checks improved too: sudden jolts went from 123 to 44, and bodies overlapping from 24+9 to 12+8.

## Real-browser checks, and the tests run on every pull request

- A new test suite, `browser`, opens the game in a real browser (Chromium, through Playwright). It takes a picture of
  every main screen at the three iPhone sizes and compares it pixel by pixel with saved pictures: a screen fails when
  more than 0.1% of its pixels change noticeably, and the differing picture is kept for a look.
- The same suite watches a live game with the computer's processor slowed down four times (Chrome's own throttling,
  roughly an older phone) in clear weather, rain and snow, and measures how long each play takes to prepare and how
  many frames a second the field draws. The first run's numbers are saved, and later runs may not fall more than 20%
  behind on frame rate or take more than 30% longer to prepare a play. Clear weather must also reach 30 frames a
  second, and no play may take more than 1.5 seconds to prepare. (Rain and snow are slower. With the processor slowed four
  times, the saved numbers are 60 frames a second in clear weather, 37 in rain and 20 in snow, and about 0.23 seconds
  to prepare a play. An earlier run measured 26 and 16 for rain and snow, so these numbers move from run to run.)
- The machine these changes are made on has no browser and is not allowed to install one, so there the suite is
  shown as SKIP (never as a pass). A new GitHub Actions workflow (`.github/workflows/test.yml`) runs the whole
  `npm test` on every pull request with Chromium installed, and there a missing browser is a failure. The first run
  saves the reference pictures and commits them to the pull request, so later runs compare against them.
- `npm test` now prints SKIP for a suite that could not run, and the final line says which ones were skipped.
- To get answers sooner, GitHub now runs the suites in four groups side by side (`npm test -- --shard K/4` runs one
  group), and a local `npm test` starts the slowest suites first and runs four at a time.

## Balance: 20 seasons checked, sacks brought up to real levels

Three leagues were each played for 20 seasons through the same calls the menus make, before and after this change,
and compared with real pro football averages from the 2024 season. A new tool does this:
`node tests/balance/simulate.js index.html SEED 20 out.json`, then `python3 tests/balance/report.py out*.json`.

- One thing was clearly off: quarterbacks were sacked about 1.9 times a game, against about 2.4 in the pros. The base
  chance that the pass rush gets home was raised a little (one number in the game sim), and nothing else changed.
  Sacks are now about 2.5 a game. Because sacks end drives, points and yards also came closer to the pros.
- Everything else was left alone, because it was close enough or plainly working as designed:
  - Ratings hold steady over 20 seasons (average player 68.9 at the start, 68.5 after 20 seasons), and the gap between
    good and bad teams stays steady (a typical team is within about 2.5 wins of .500).
  - Players improve by about one point a year until 25, level off at 26 and 27, and decline faster from 30.
  - About half of first-round picks are rated 80 or better by their fourth season, against about 1 in 7 second-rounders.
  - Trades between computer teams look even at the time they are made (5% are lopsided by what the teams knew); the
    hidden part of a player's future makes about 1 in 5 look lopsided later, which is what the sharp GMs exploit. In a
    test of 25 stars, the computer could not be fleeced: landing one took about 1.5 times his real value.
  - About 2 GMs are fired a season (6.5% of teams), after a median of 5 to 6 seasons in the job.
- Because sacks changed, games now play out differently from before for the same random seed, so the same-seed
  check's saved results were updated. All other baseline figures are kept from the original baseline.
- The screen snapshots were saved again for the same reason (different scores and standings on screen; no layout
  change). The text check stopped flagging "a 78 team rating" as a grammar slip: "team rating" is a compound noun.
- The live field audit still beats the baseline on the new games: speed 0, overlaps 24+9 (baseline 37+208).

Per team per game, 3 leagues × 20 seasons:

| | Before | After | Pros (2024) |
|---|---|---|---|
| Points | 23.9 | 23.1 | 22.9 |
| Total yards | 355 | 344 | 337 |
| Pass attempts | 36.8 | 35.9 | 32.7 |
| Completion % | 67.4 | 67.3 | 65.4 |
| Sacks | 1.9 | 2.5 | 2.4 |
| Interceptions | 0.76 | 0.75 | 0.7 |
| Field goals made | 85% | 85% | 84% |
| Extra points made | 96.9% | 96.6% | 95.8% |

## Live field: one speed limit, one final movement pass, twice as fast to prepare

- One human speed limit for everybody on the field. Before, the fastest players could be animated at up to 12 yards a
  second, faster than any real player; now the very fastest run about 10.3 flat out and nobody ever passes 10.9.
  Ratings still matter: above about 9.9 yards a second a faster rating still means a faster man, just by less.
- The stack of clean-up passes at the end of each play is gone. Four separate fix-ups (spacing twice, speed twice, a
  "no teleport" pass and a "smooth start" pass) plus a spacing solver that ran up to three times are replaced by one
  final movement pass: the speed and acceleration solve, then one spacing solve that respects it. The four old passes
  were deleted from the code.
- Tackles are drawn as contact, not as one body inside another: the tackler wraps up on the runner's side at about
  half a yard, two men in on the same stop come in from different sides, and men on the ground lie side by side.
- The final touches of a play are now worked out once, on the version of the play that is actually shown (the field
  can build a play up to four times while it decides who is in which body).
- Faster lookups along each player's path, and less repeated work in the movement passes.
- Rain and snow look the same but cost far less to draw on a phone: the settled snow patches are painted once per play
  instead of every frame, footprints are stamped from a small picture instead of drawn shape by shape, and falling
  flakes and drops are drawn a shade at a time. In a heavy-snow frame with a field full of footprints this cuts the
  drawing calls from about 1,860 to about 800 and removes all 43 gradient builds per frame; rain goes from 116 to 34.
- The field audit now also counts jolts (a man whose speed changes faster than 40 yards a second every second, about
  three times what a sprinter can do), so a jerky animation fails the tests too. Its baseline figure was measured on
  the build before this change.

Live audit, same 627 scenes as the baseline:

| | Baseline | Now |
|---|---|---|
| Faster than humanly possible | 74 | 0 |
| Jolts | 509 | 115 |
| Teammates inside each other | 37 | 17 |
| Opponents inside each other | 208 | 12 |
| Tackles from too far away | 0 | 0 |
| Runner downed at the wrong spot | 0 | 0 |
| Wrong returner | 0 | 0 |
| Time to prepare a play (median) | about 213 ms | about 101 ms |

Game results are unchanged: the field only shows what the play engine decided.

## Stories write correct English themselves

- The story templates now produce correct grammar directly instead of relying on a clean-up pass afterwards. That
  pass used to rewrite about 1 line in 11 (330 of 3,663 in three seasons); it is now a spacing tidy (stray spaces,
  doubled full stops, empty brackets) and changes 0 lines of grammar. A second repair pass and the separate
  "position word" pass were removed too.
  - Counts agree with their nouns ("1 interception", "two 2028 first-round picks").
  - Small numbers, ordinals and money read as words in prose ("a two-year deal", "fifth in the power rankings",
    "$60,000"); tables and cards keep figures.
  - Positions are full words in running text ("safety Darren Santana", "13 defensive linemen went in the first
    round", "Only two quarterbacks make more"); headlines and tables keep the short form.
  - Stat lines in prose read as words ("3,877 yards, 32 touchdowns, 13 interceptions").
  - Names ending in s take a bare apostrophe everywhere ("Hastings' run").
  - Teams: a city is singular ("Denver has"), a plural nickname is plural ("LA Comets have", "NY Skyliners get").
    One small helper decides the verb when the sentence is written, so a story can no longer mix the two.
- To prove nothing was lost, the old repair passes were run in the background on every story of four seasons in
  several simulated leagues (about 1,000 stories on the final version): they would no longer change a single line.
  The few lines they still caught along the way were fixed in the templates (and some of what the old pass did was
  itself wrong, like "two straight LA Comets win").
- Fewer stock phrases: lines that came up again and again now have several wordings ("a team built to win now",
  "more ammunition for the draft", "the best player on the field", "flipped the game with a pick-six").
  Same league, same seed, three seasons:

  | Season | Repeated phrases (before → after) | Times a repeated phrase appears | Most-repeated phrase |
  |---|---|---|---|
  | 1 | 206 → 185 | 820 → 626 | 9 → 6 times |
  | 2 | 305 → 262 | 1,097 → 881 | 7 → 6 times |
  | 3 | 279 → 236 | 1,026 → 776 | 8 → 6 times |

  (A repeated phrase is any six-word run, names aside, that turns up in three or more stories in one season.)
- Story bodies already read as paragraphs: runs of one-line paragraphs only remain in the Game of the Week's
  labelled fact cards, which are meant to be short.
- Game results are unchanged: the same seed still plays out exactly as before.
- The bad-text test now also fails on a position abbreviation in a story's running text, a possessive like
  "Hastings's", or a plural team name with a singular verb.
- The only screen that looks different is the home page's news ticker, which now shows the new wording (and,
  with more wordings to rotate through, sometimes a different story first). Its saved snapshots were updated.

## Errors are no longer hidden

- The code had 133 places that caught an error and silently ignored it, so a real bug could go unnoticed. Each one
  was reviewed:
  - 103 now record the error with a short description of what failed (for example "reading the save" or
    "sheet position") and show it once in the browser's console. The first 40 are kept in a list the tests can
    read, so a problem can be traced instead of guessed at.
  - 30 stay silent on purpose, each with a note saying why that is harmless. These are browser features that are
    missing on some phones (vibration, locking the screen orientation, the font loading check, pointer capture,
    some animations) or storage that is blocked in private browsing, where the game already has a fallback.
- Playing seasons in the tests logs no caught errors at all, so no hidden bug was found behind these. The
  same-seed test now fails if any caught error is logged while playing.

## Styling cleanup

- 149 style rules repeated a selector that was already styled elsewhere (often in a later "patch" layer that
  overrode the first). 79 of them are now folded into the first rule, so those elements are styled in one place;
  overridden values that no longer did anything were dropped. The other 70 stay where they are because moving them
  would change which rule wins (a rule in between, or a different screen-size condition, depends on the order).
- `!important` went from 287 uses to 177. Each removal was checked against 472 recorded screens from real play
  (taps on every screen and two seasons of autoplay): it was dropped only where the element looks the same without
  it. The rest are still needed to beat another forced rule or an animation, or style states the recorded play
  never reached, so they were left alone.
- The screen snapshots at three phone sizes match the baseline exactly: no visible change was intended.

## Code split into source modules

- The one large source file is now split into 75 smaller files in `src/`, grouped by area: styles, app icons,
  shared helpers, the simulation, ratings, stories, the live field and the screens. `src/page.html` lists them in
  the order they run. This makes each part easier to find and change without touching the rest.
- `tools/build.py` joins them back into the same single `index.html`, logos included. The built file is byte for
  byte the same as before the split, so the game plays exactly as it did: the same random seed gives the same
  league and the same results (checked with two seeds over two seasons each).
- The build stops if a file in `src/` is left out of `page.html`, so nothing can go missing quietly.
- The one-file editor copy still works: `tools/make_editor_copy.py` writes it with markers showing where each part
  came from, and the new `tools/apply_editor_copy.py` puts an edited copy back into `src/`. The stored app-icon
  details the editor copy uses were out of date and are now current.

## Test suite (safety net)

- Added an automated test suite that runs with one command, `npm test`, so every later change can be checked
  against how the game behaves today. It covers:
  - the game loading with no errors, as one self-contained file with all 37 logos inside;
  - ten seasons played through the real menus, reopening the save at the start of each season;
  - random tapping on every screen;
  - the live field (players too fast, players inside each other, tackles from too far away, carriers downed in
    the wrong spot, the wrong kick returner) and how long each play takes to prepare;
  - box scores against the play-by-play;
  - all on-screen text for NaN, "undefined", leftover markup and grammar slips;
  - every main screen at three iPhone sizes;
  - saving and reopening, importing a save file, and opening saves made by four older versions of the game.
- The autoplay test plays the way a person would when things go wrong: it fills an empty position from free
  agency or releases a player when the roster is too big, sits out a year after being fired as GM, and signs the
  next GM contract it is offered. It also lets big saves be compressed, as Safari does.
- Limits of the test machine: it is not a real browser, so the screen check compares page structure and layout
  rules rather than real pixel screenshots, and animations that use the browser's animation engine are skipped.
- Recorded today's results as the baseline as the baseline in `tests/BASELINE.md`. No game code changed in this step.
- `tools/build.py` can now write to another file, so the tests can check that `index.html` is up to date.
