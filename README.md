# fishtownpickleball.com

Source for [fishtownpickleball.com](https://fishtownpickleball.com), the site for
the Fishtown Pickleball Club — a recreational pickleball club in the Fishtown
neighborhood of Philadelphia.

The repository holds two things that barely touch each other:

| | What it is | Where it lives |
| --- | --- | --- |
| **The club site** | A small Jekyll site on the `minima` theme, served by GitHub Pages. Homepage, the skill-level quiz at `/levels`, a 404 page. | `index.markdown`, `levels.md`, `404.html`, `_includes/`, `_sass/`, `assets/`, `_config.yml` |
| **The CPL app** | A static Cross Club League standings dashboard at `/cpl/`. Plain HTML/CSS/JS with the data baked into committed `.js` files — no framework, no runtime API calls. | `cpl/` (published output), `_cpl/` (the pipeline that generates it) |

Jekyll ignores `_cpl/` (leading underscore) and copies `cpl/` through verbatim,
so the dashboard is not templated by Jekyll at all.

## Local development

```sh
bundle install
bundle exec jekyll serve
```

Always use `bundle exec`. The `github-pages` gem pins Jekyll, Kramdown, Sass and
the plugin versions to exactly what GitHub Pages runs; a bare `jekyll` on your
`PATH` will build something production won't.

GitHub Pages **ignores the `Gemfile`** and reads the `plugins:` list in
`_config.yml`. A plugin that works locally but isn't in that list will silently
do nothing in production.

## The CPL data pipeline

Everything runs on Node (see `.github/workflows/` for the version CI uses) with
no runtime dependencies; `npm ci` only installs ESLint.

```sh
npm run build            # fetch from the API + compile everything (needs network)
npm run build:local      # just the local league
npm run build:travel     # just the travel league
npm run build:due        # only divisions whose matches are due a refresh

npm run compile          # compile only, from the cached JSON — works fully offline
npm run compile:local
npm run compile:travel

npm run dupr:fetch       # refresh DUPR ratings (needs DUPR_ACCESS_TOKEN)
npm run dupr:update      # same, bypassing the local cache
npm run dupr:due         # same, but only players seen in a match in the last 7 days
```

`npm run build` is `node _cpl/run-pipeline.js`: it fetches the league API into
the cached JSON under `_cpl/data*/`, then compiles that cache into the `cpl/`
shards. `npm run compile` is `node _cpl/compile.js`: it skips the fetch entirely
and recompiles from whatever is already cached, so it needs no network and no
credentials. Reach for `compile` when you've changed compiler or template code
and want to see the effect; reach for `build` when you want fresher numbers.

Both fetch only the **current** season of each league, and compile **every**
season including the archived ones — see [Seasons and the Archive](#seasons-and-the-archive).

### Seasons and the Archive

Every division belongs to a season, and a season is the unit this site freezes.
Both leagues are scoped a season at a time, on disk and in the URL:

```
_cpl/data-<league>/seasons.json          which seasons exist
_cpl/data-<league>/<season>/             cached API JSON for one season
cpl/<league>/<season>/                   index.html — the real, bookmarked URL
cpl/<league>/<season>/compiled/          its data, detail and DUPR shards
cpl/<league>/                            a redirect stub, not a dashboard
cpl/compiled/catalog.js                  every league → season → division
```

`/cpl/` is organized by **status, not by league**: two boxes, *Now playing* and
*Archive*. League is not a top-level division of the site any more — the two run
their own calendars, so at any moment one may have nothing live at all, and a
panel per league asserted otherwise.

Now playing is a single picker holding every live division across both leagues,
grouped by season with `<optgroup>` when more than one season is live (a lone
season gets no group heading, matching the Division selector on every
dashboard). Within a season the labels already separate the leagues: a travel
division is a bare bracket, a local one is prefixed with its club. When nothing
is live at all, the box says so. Its *Playoff overview* link appears only once
a live division has a bracket the league has posted (the catalog marks those
divisions `bracket: true`), and opens on that division's season.

The Archive box lists the finished seasons, each a link to that season on the
playoffs page, which is where finished seasons live (below). `/cpl/archive/`
was their own page once; it is now a stub that forwards to the playoffs page,
turning the `#season-<slug>` its old links carried into `?season=<slug>`.

### Working out who won

The API's playoff round numbering does not distinguish a final from a
semi-final, so the shape of the last round is what identifies it:

- **One match** — the final. Seeds are *within the round*, so a final between
  the two halves of a bracket reads `1 v 1`; the count is what matters, not the
  seeds.
- **Two matches, seeds 1v2 and 3v4** — the medal round. The 1v2 plays for gold
  and silver, the 3v4 for bronze. Read as a pair of semi-finals it looks like a
  bracket waiting on a final that never comes, which is how every local division
  that played one was once reported as undecided.
- **Anything else, or a final nobody played** — the season is not decided by
  the playoffs. A finished season falls back to the final regular-season table
  and labels itself `Regular season` rather than crowning the top seed.

Where no bronze match was played, third place is left **blank**. These brackets
have two beaten semi-finalists and nothing between them, so naming either one
puts a team under a medal it did not win. (`podiumOf` still records the
better-placed of the two and flags it `thirdFromStandings`; the page simply
does not show it.) See `_cpl/modules/archive-outputs.js` and its tests.

Local divisions are grouped under a club heading spanning the table rather than
repeating the club on every row — four Summer 2026 clubs run more than one
division, and the repetition was most of the table's width.

### The playoff tiebreak round

A playoff match can't end level. Captains post three more pairs on top of the
regular games, and those are played only when the regular games split evenly
(16–16); in the regular season a 16–16 goes to total points instead. The API
doesn't mark these games — they're simply the lineups past a regular match's
length — so the compiler flags them `tb` (`isTiebreakIndex` and
`regularMatchLength` in `_cpl/modules/ratings.js`). One the match didn't need
is left unscored or recorded 0–0, and is listed `ns`, counted by nothing. They
stay out of a match's game record, the provisional call, and the Lineup Lab's
weekly pair limit and playing-time bands; the lab's win chance gives them an
even split to decide. See `_cpl/test/playoff-tiebreak.test.js`.

### Playoffs in the rating

Playoff matches count toward a player's rating like any other week: the
rating, its weekly history and pair chemistry are all fitted over the regular
season and every finished playoff match together (only played games — a
tiebreak round the match didn't need is nobody's game). Standings and every
other player total stay regular-season only. On the rating chart the bracket's
rounds come after the last week (compiled as `playoffRound` with a `P1`, `P2`, …
label, shown by round name); a player gets a point for each round they played
in and, like everyone, one after the last round, since every rating is solved
together and moves a little each time. Each player also gets a `playoffLog` and
`playoffGames` (the playoff match table and game log, shipped and derived like
`log` and `games`), which their modal shows in a section at the top and below
the regular season's game-by-game log. A sub who played only in the playoffs
gets a player row. See `computeWeeklyRatingHistory` in `_cpl/modules/ratings.js`.

### Ratings across seasons

A rating shrinks every player toward a starting point until their games say
otherwise. Up to Fall 2026 that was 0 — an average player — for everyone, every
season. From **Winter 2026, travel only**, a player starts from what was known
about them before their first game (`_cpl/modules/rating-priors.js`):

- **Last season's rating**, if they played it: one fit across all of that
  season's travel divisions, moved 4 points/game per full level between their
  main division then and this one, re-centred on this division's returning
  players, and scaled by 0.75.
- **Their DUPR**, centred on this division and converted the way the
  dashboard's DUPR stand-in is (3.8 points/game per point of DUPR).
- **Half of each** where both exist, whichever exists otherwise, 0 where
  neither does. A player with a starting point is held to it with λ = 8
  instead of 4, so their games take over across the season.

Partner chemistry is not carried. A player with no games yet still has no
rating — the dashboard's DUPR stand-in covers them, as before.

The numbers come from a backtest on the finished travel seasons, refitting each
division week by week and scoring the next week's games. Against starting from 0
with the DUPR stand-in, the blend called the winner of weeks 2–3 games 70% of
the time instead of 66%, and the season 71.7% instead of 70.4%; chemistry made
predictions worse.

The rules that keep this honest:

- **One season back, never further.** The previous season's part is fitted from
  its own games, never from its ratings, which would carry the season before it
  along too.
- **Only from an archived season.** While the previous season is still current
  or pinned, nothing is carried and the compile log says so.
- **Seasons before Winter 2026 are untouched**, so recompiling an archive changes
  nothing. `FIRST_CARRYOVER_SEASON` sets this.
- **DUPR is frozen per player.** `_cpl/data-travel/<season>/duprSnapshot.json`
  holds each player's DUPR from the first time the pipeline saw them on the
  season's roster. `run-pipeline.js` adds newcomers to it just before
  compiling and never changes an entry, so a DUPR refresh doesn't rewrite every
  rating in the season. `compile.js` only reads it.

### The playoff overview

`/cpl/playoffs/` is every division of a season on one page, for every season
that has been played, live and finished, **one season at a time**. A pill per
season switches between them (`?season=<slug>`); with none named it opens on
the newest live season, else the newest finished one. For the season shown: a
tile per division saying what stage it has reached, a "Coming up" table of every
posted playoff match still to be played (live seasons only), and a section per
division with its bracket drawn out (or, before the league posts one, the top
of each pod).

A finished season shows how each division ended instead: the podium, and
whether the playoffs or the regular-season table decided it (the rule under
"Working out who won", via `podiumOf`). A final nobody played is shown as it
stood, marked not played, never as a fixture still to come; a division with no
bracket at all shows its top three.

It reads `cpl/playoffs/compiled/data.js`, which `_cpl/modules/playoff-outputs.js`
builds from the compiled shards. It is kept out of the catalog, which loads
everywhere, while this file is read by one page and grows with every season
(about 4 KB gzipped a season).

The API publishes a bracket as a flat list of matches per round, a round at a
time. Each match carries `playoffGame`, its slot in the round, and that is what
the compiler draws from:

- **Game numbers draw the whole bracket.** Games 2k−1 and 2k of a round feed
  game k of the next — the league's own bracket, and every archived travel
  bracket follows it. So the first round alone draws every round to the final,
  and a round posted in part keeps its posted matches. The numbers are checked
  against the teams (a later match has to be between survivors of the two games
  that feed it); a first round that isn't games 1..n, or any match that doesn't
  fit, and the bracket falls back to the rules below. The suite redraws every
  archived bracket from its first round and requires an exact match.

Without usable game numbers (some local brackets have none):

- **Posted rounds are linked through the teams.** Each match in a round is
  between the survivors of two matches of the round before. If any match fails
  to find both its feeders, the rounds are listed as plain rounds instead.
- **Rounds not posted yet are drawn only when the pods make it certain.** Two
  matches drawing on the same pods meet; otherwise a first round pairs by
  crossover (A1 v B4 meets B2 v A3, a bye meets the match whose lower seed is
  from the bye-holder's pod). Anything ambiguous is left undrawn, and the page
  says the draw is not out yet. A wrong bracket tells a team who it plays next,
  so the test suite cuts every archived bracket back a round at a time, game
  numbers stripped, and requires the redraw to match what was played, or to
  abstain.
- The medal round is read as in "Working out who won", with one more check: a
  3v4 between two of the previous round's *winners* is a semi-final, not a
  bronze match, because seeds are within the round.

**How the league seeds, as far as the posted brackets show.** Each pod seeds
its own teams by **record against the other teams in the pod**, not by overall
record. That reproduces the first-round seeds in 49 of the 51 pods posted so
far, against 44 for overall win percentage; the two misses are Spring 2026 4.0,
whose pods ran 12/3/4/4. Every pod sends the same number of teams, three or
four, but the count is not fixed by anything in the data: four pods of 4–6 teams
have sent three and pods of 7–8 four; two-pod divisions sent three at 10 teams
and four at 11–16. So before a bracket is out, a division's section lists the
top four of each pod in in-pod order, with both records, and draws no cutoff.
`playoff-overview.test.js` holds `rankPod` to every archived bracket.

"Next match" is worked out in the browser, not at compile time: it depends on
the day the page is read, and an unreported match stays on the schedule long
after its date. Anything dated before today with no result reads as awaiting a
result rather than as coming up.

A season slug is `<year>-<name>`: `2026-fall`, `2026-spring`, `2026-summer`.
The API numbers seasons 1–4 within a year (1 = Spring, 2 = Summer, 3 = Fall);
the mapping lives in `_cpl/modules/seasons.js`.

**Which season is current.** The newest season `/seasons` returns, and every
older one is archived. The API's own `active` flag is no help — every season it
has ever returned is `active: true`, including ones that finished a year ago.
Two overrides live in `_cpl/seasons.config.json`:

- `pin` holds a season current after its successor's shell appears upstream.
  That is the one window the automatic rule gets wrong: the league creates next
  season before this season's playoffs finish, which would freeze results early.
  **Clear it afterwards, or the league stops updating.** While it is set, any
  season newer than the pinned one is `upcoming`: fetched like the current
  season (so its rosters fill in), listed after the live seasons in the
  /cpl/ and dashboard pickers as "Winter 2026 (upcoming)" once a division has
  compiled data, and kept out of the archive.
- `archive` freezes a season early.

**What archived means.** Archived seasons are never fetched again. They *are*
recompiled on every run — that is what keeps their shards readable by an
`app.js` that has moved on — but nothing upstream can rewrite results that are
settled. The compile is offline and byte-stable, so a season nobody touched
produces no diff.

Archived seasons keep their full dashboards, stay in the player finder forever,
and are dropped from the DUPR bracket audit (auditing a finished roster against
today's ratings reports post-season drift as in-season misplacement). The audit
groups and filters by **season** rather than by league — every division on it is
from a season still being played, and with the two leagues on different
calendars, which season says more than which league. `dupr-audit-scope.test.js`
asserts nothing archived reaches it.

`--season=<slug>` is the only way to fetch a season that is not current. The
crons never pass it, so no scheduled run can reach an archive; a run that does
warns. It is repeatable and works on both scripts:

```sh
node _cpl/run-pipeline.js travel --season=2026-spring   # backfill or refetch
node _cpl/compile.js travel --season=2026-spring        # recompile from cache
```

### Targeting one division

`--division=<slug>` works on both `run-pipeline.js` and `compile.js`, and is
repeatable:

```sh
node _cpl/compile.js local --division=a40bd7e8
node _cpl/run-pipeline.js travel --division=<slug> --division=<other-slug>
```

`--division=` selects **divisions**, nothing else. A typo'd slug is caught: the
run prints `--division slug(s) not found in the … manifest` and exits non-zero
rather than quietly fetching nothing and looking successful. `--season=` is
checked the same way, and it matters more there: the reason to type `--season`
is a backfill, and a silently-empty backfill looks exactly like a season the API
has no data for.

Note that each league has a *landing slug* — the division a bare
`/cpl/local/<season>/` URL opens on. That is only a default landing page. It is
not a "primary" division and carries no special status in the data; do not treat
it as one. It is keyed by league, not by season, so a season the table says
nothing about falls through to its first division.

### Old URLs

`/cpl/<league>/` is no longer a dashboard. It is a stub that redirects into a
season, and it exists because every link shared before seasons — and every link
the player finder used to emit — has the shape `/cpl/travel/?d=<slug>`.

Division slugs are the first eight characters of a division UUID, so they are
unique across seasons. The stub uses that: a `?d=` naming *any* season's
division goes to that season, archived or not, carrying `?team=` and `?player=`
along with it. A bare URL, or an unknown `?d=`, lands on the current season.
GitHub Pages cannot redirect, so this happens in the browser.

### DUPR ratings

`npm run dupr:fetch` reads `DUPR_ACCESS_TOKEN` from `.env` (via Node's
`--env-file`, so `.env` is required for those two scripts and is gitignored).

**The token is a JWT with a roughly 30-day lifetime and must be refreshed.** To
rotate it: sign in to DUPR (completing the emailed 2FA code if prompted), open
DevTools → Application → Cookies, and copy the `__Host-dupr_at` cookie's value
— DUPR authenticates via this session cookie, not a Bearer header, as of
2026-09-09. Update both the `DUPR_ACCESS_TOKEN` repository secret and your
local `.env` with that value. The script decodes
the token's `exp` itself and warns a week out, then errors once it's expired —
if a DUPR run reports no changes, check the token before assuming the ratings
really are unchanged.

`fetch-dupr.js` can also be scoped down, the same way `run-pipeline.js` can be
scoped to `due` divisions or a `--season=`:

- `--refresh-mode` (`npm run dupr:due`) restricts the run to players credited
  with a game in a completed match in the last 7 days. This is a rolling
  window, not a literal "since the last run": there's no persisted last-run
  marker to read (and CI's checkout has no git history to derive one from
  either), but a week matches `update-dupr.yml`'s own weekly cron closely
  enough for that scheduled run, and is a reasonable default for a manual one
  too. Scoped to each league's *current* season only, same restriction as
  `due` division selection.
- `--season=<slug>` restricts the run to players on a roster — active or sub —
  for one season, in either league. Repeatable, and checked the same way
  `--season=` is checked on `run-pipeline.js`/`compile.js`: an unmatched slug
  exits non-zero rather than quietly running against zero players.

Both read only the already-cached division JSON (whatever `run-pipeline.js`
last fetched); neither one fetches league data itself. They combine (a
`due` run can also be `--season=`-scoped), and both are independent of
`--bypass-cache`/`--bypass-cache-nr`, which decide *whether* an in-scope
player is re-fetched, not which players are in scope.

## Generated paths — never hand-edit

A `compiled/` directory sits beside every page that reads generated output —
`cpl/compiled/`, next to the homepage `cpl/index.html`; `cpl/<league>/compiled/`,
next to that league's redirect stub; `cpl/<league>/<season>/compiled/`, next to
that season's dashboard; `cpl/playoffs/compiled/` and
`cpl/dupr-audit/compiled/`, next to those two pages. Anything inside one of
those is written by the pipeline. Editing it by hand works exactly until the
next run, which overwrites your change without a word:

- `cpl/<league>/<season>/compiled/` — the per-division `data-*.js`,
  `detail-*.js` and `dupr-*.js` shards, and that season's `bootstrap.js`
- `cpl/<league>/compiled/redirect.js` — the redirect stub's own script; the
  `index.html` beside it is the real `/cpl/<league>/` URL and is generated too,
  but stays directly in `cpl/<league>/`, not in `compiled/`, because moving it
  would change that URL
- `cpl/compiled/shared.js` — a **verbatim copy of `_cpl/modules/shared.js`**,
  made on every compile. Edit the module in `_cpl/modules/`, never the copy.
  (ESLint is configured to ignore it for this reason.)
- `cpl/compiled/bootstrap-runtime.js` — generated from
  `_cpl/modules/bootstrap-gen.js`
- `cpl/compiled/catalog.js` — the league/season/division index every page reads
- `cpl/compiled/player-index.js`
- `cpl/playoffs/compiled/data.js` and `cpl/dupr-audit/compiled/data.js`
- `cpl/compiled/dupr-ratings.js` — the one file in `compiled/` that
  `npm run compile` doesn't write. `npm run dupr:fetch` does; compile only
  *reads* it, to derive the per-division shards above. It lives in
  `compiled/` anyway, alongside everything else `npm run compile` can't
  reproduce on its own — the distinction that matters day to day is "don't
  hand-edit this," not "which command happens to write it."
- `_cpl/data/**`, `_cpl/data-local/**`, `_cpl/data-travel/**` — the cached raw
  API responses, including `_cpl/data/global_players.json`

Each season's `index.html` is the one exception worth restating: it's real,
generated output (rewritten on every compile) but lives directly in
`cpl/<league>/<season>/`, a level above `compiled/` — it's the actual
`/cpl/<league>/<season>/` URL, so unlike everything above, moving it would
break real links.

The dashboard markup is **not** generated: `_cpl/templates/local.html` and
`_cpl/templates/travel.html` are the two hand-written shells, copied verbatim
into every season's `index.html` on compile. Edit those, never the copies.

**Link styling** is defined once, in `cpl/styles.css`, which all three page
types load: a link is accent and underlined, and `a`, `.app-link`, `.pname` and
`.audit-link` all share the one rule. Two things opt out because neither is a
text link — `.back-link` is chrome labelling the way up a level, and
`.player-result-entry` is a whole-row anchor whose affordance is its hover
background. A test asserts the shared rule still covers all four selectors.

Neither are the standalone pages — `cpl/index.html` + `cpl/home.js`,
`cpl/playoffs/index.html` + `cpl/playoffs/playoffs.js`, and
`cpl/dupr-audit/index.html` — nor the `cpl/archive/index.html` stub that
forwards to the playoffs page. They read the generated data files at runtime
(from their own `compiled/`) rather than being generated themselves.

## Automation

Two workflows write to the repository. They share a `cpl-repo-writes`
concurrency group so they can never race each other's push.

- **`.github/workflows/update-data.yml` — CPL Data Refresh.** Every 6 hours
  it runs a *due-only* refresh, and Sundays at 09:17 UTC (`17 9 * * 0`) it
  runs a *full* refresh of every division. The due schedule is driven mainly
  by a cron-job.org job that calls the `workflow_dispatch` API (02:41, 08:41,
  14:41 and 20:41 UTC, `refresh_mode=due`, `source=cron-job.org`), because
  GitHub's own scheduler drops or delays many runs; the workflow's
  `23 */6 * * *` cron stays as a backup. Each run's name says its mode and
  what started it (GitHub cron, cron-job.org, or the Run workflow button). Either way
  it commits whatever compiled successfully, then fails the run if any division
  errored — so partial data still ships but a broken division can't rot
  unnoticed. Also runnable via **Run workflow** with a `refresh_mode` of `due`
  or `full`.
- **`.github/workflows/update-dupr.yml` — Update DUPR Ratings.** Monday 07:41
  UTC cron (off-cycle from the data workflow's crons on purpose, so the two
  never queue behind each other for nothing), plus `workflow_dispatch`. Needs
  the `DUPR_ACCESS_TOKEN` secret. The cron always runs `full` against every
  player; **Run workflow** can instead set `refresh_mode` to `due` (players
  seen in a match in the last 7 days) and/or a `season` slug to restrict to
  one season's rosters — see "DUPR ratings" above.
- **`.github/workflows/ci.yml` — CI.** Runs on pushes to `main` and on every
  PR: lint, unit tests, and `npm run compile -- --full` as a smoke test.

## Verifying a change

```sh
npm run lint             # ESLint over cpl/ entry points and _cpl/
npm run lint:fix
npm test                 # node --test _cpl/test/*.test.js
npm run compile          # offline smoke test — must succeed
bundle exec jekyll build # the Jekyll site itself
```

Run all four before pushing; CI runs the first three (with `-- --full`, below).

`npm run compile` defaults to recompiling only the divisions whose cached
`_cpl/data*/` inputs (or the compiler code itself — `_cpl/modules/incremental.js`
tracks both) changed since the last time it ran locally, using a small cache at
`_cpl/.compile-cache.json` (gitignored, safe to delete any time — its absence
just means the next compile treats everything as changed). Pass `--full` to
ignore that cache and recompile every division in scope regardless, the way
`npm run compile` always used to behave. CI and the pre-push hook always pass
`--full`: their job is proving a *fresh* compile still matches what's
committed, which an incremental run — by design — can't promise.

A pre-push hook (`.githooks/pre-push`) also runs `npm run compile -- --full`
and checks `cpl/` for drift automatically whenever a push includes commits
that touch `_cpl/` or the generated part of `cpl/` — the same check CI does,
just before the push instead of after. It runs once per push rather than once
per commit, so a string of WIP commits isn't slowed down until you actually
push. It's enabled by the `prepare` npm script, so it activates on
`npm install`; to turn it on without reinstalling, run
`git config core.hooksPath .githooks` once.

"The generated part of `cpl/`" means anything under a `compiled/` directory,
plus the two league/season `index.html` files that are generated but stay
outside `compiled/` (see "Generated paths" above) — not the hand-written
pages (`cpl/app.js`, `cpl/home.js`, `cpl/styles.css`, `cpl/home.css`,
`cpl/index.html`, `cpl/archive/index.html`,
`cpl/playoffs/index.html`, `cpl/playoffs/playoffs.js`,
`cpl/dupr-audit/index.html`). A push that only touches those, or nothing
under `_cpl/`/`cpl/` at all, is left alone.

A commit-msg hook (`.githooks/commit-msg`, enabled the same way) checks each
commit message before it's recorded. On `main` only, the title must be a
conventional commit with a known type and a capitalized first word
(`feat(CPL): Add the thing`), followed by a blank line before any body; commits
on other branches can be titled freely, since the merge commit that lands them
carries the convention. On every branch, any `Co-authored-by: Claude …` trailer
must name a real model. Inside Claude Code, which sets `CLAUDECODE=1` in the shells it spawns,
that trailer is required. Merge, revert and `fixup!`/`squash!` commits are
skipped. `git commit --no-verify` bypasses it for one commit.

## Runbook

**Re-run a single division.** Get the slug from `cpl/compiled/catalog.js` or from
`_cpl/data-<league>/<season>/`, then:

```sh
node _cpl/run-pipeline.js local --division=<slug>   # refetch + recompile
node _cpl/compile.js local --division=<slug>        # recompile from cache only
```

An explicit `--division=` always compiles, regardless of the incremental cache
described above.

Commit the resulting `cpl/` and `_cpl/data*/` changes.

**Archive a season by hand.** The automatic rule archives a season as soon as a
newer one appears upstream, so this is only for freezing one early:

1. Add its slug to `archive` for that league in `_cpl/seasons.config.json`.
2. `npm run compile` — no fetch needed; the split is decided at read time.
3. Commit. The season moves into the Archive panel on `/cpl/` and becomes a
   finished season on the playoffs page, its dashboards start reading "final",
   and no future run will fetch it.

**Backfill a season that was never fetched.** A season in `seasons.json` with no
directory under `_cpl/data-<league>/` is skipped quietly on every compile — that
is the resting state for any season older than the archive we chose to keep.
To pull one in:

```sh
node _cpl/run-pipeline.js travel --season=2026-spring
```

It will warn that it is refetching an archived season; that is the point. Check
the compiled dashboards before committing, and expect the diff to be large —
a season is roughly a megabyte per division.

**Recover from bad published data.** Reverting the commit is not enough — the
6-hourly refresh will refetch and re-commit the same bad data within 6 hours. Do
both, in this order:

1. **Disable the workflow first.** GitHub → Actions → *CPL Data Refresh* →
   `⋯` → **Disable workflow**. That stops the cron-job.org dispatches too (they
   fail while it's disabled); commenting out the `schedule:` block would not.
2. Then revert the bad commit(s) and push.
3. Fix the underlying cause — usually a fetcher or compiler bug, or an upstream
   API change.
4. Re-enable the workflow and dispatch a manual `full` run to confirm the data
   comes back clean.

If you skip step 1, step 2 buys you less than six hours.

**A run went red but data was committed.** That's by design: the pipeline
preserves and commits every division that succeeded, then exits non-zero. Read
the pipeline step log for the `division(s) failed this run` list — those
divisions are serving stale data until they're fixed.

## Data & privacy

The `/cpl/` dashboard is compiled from the **Cross Club League** API and from
**DUPR** ratings. It is an unofficial, personal project and is **not affiliated
with, endorsed by, or supported by** either the Cross Club League or DUPR.

Because it publishes roughly 3,000 real people's names alongside their ratings,
`/cpl/` is deliberately kept out of search engines: the pages carry
`<meta name="robots" content="noindex">`, and `robots.txt` disallows `/cpl/`. The
meta tag is the part that actually prevents indexing; `robots.txt` is only a
request that well-behaved crawlers not fetch at all. Keep both.

**Contributors: do not add new personal fields to the published output.** Names,
team membership, match results and DUPR ratings are already more than enough.
Email addresses, phone numbers, ages, home addresses, photos and anything else
identifying must not be written into `cpl/`, even if the upstream API returns it.
If a change would widen what's published about a person, it needs a deliberate
decision, not a commit.

## License

Source code: [ISC](LICENSE), © Tim Plunkett.

**The license covers the code only.** The compiled league data under `cpl/` and
`_cpl/` is third-party — derived from the Cross Club League and DUPR — and no
rights to it are granted here.
