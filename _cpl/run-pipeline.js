#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { downloadLatestApiData } = require('./modules/fetcher');
const { compileDashboardHtml, buildPlayerIndex } = require('./modules/compiler');
const {
  DEFAULT_MATCH_DURATION_HOURS,
  DEFAULT_RESULTS_WINDOW_HOURS,
  DEFAULT_TIMEZONE,
  DEFAULT_LINEUP_POST_HOUR,
  DEFAULT_AWAY_LINEUP_DAYS_BEFORE,
  selectDueDivisionSlugs,
} = require('./modules/refresh-selector');
const { summarizeMatchedDivisionNames, unmatchedDivisionSlugs } = require('./modules/division-utils');
const { readLeagueSeasons } = require('./modules/catalog');
const { recordDuprSnapshots } = require('./modules/rating-priors');

// The DUPR table the dashboards read, for recordDuprSnapshots.
function readDuprRatings() {
  const ratingsPath = path.join(__dirname, '..', 'cpl', 'compiled', 'dupr-ratings.js');
  if (!fs.existsSync(ratingsPath)) return {};
  const scope = {};
  new Function('window', fs.readFileSync(ratingsPath, 'utf8'))(scope);
  return scope.DUPR_RATINGS || {};
}

function parseArgs(argv) {
  const out = {
    league: null,
    refreshMode: 'full',
    timezone: DEFAULT_TIMEZONE,
    resultsWindowHours: DEFAULT_RESULTS_WINDOW_HOURS,
    matchDurationHours: DEFAULT_MATCH_DURATION_HOURS,
    awayLineupDaysBefore: DEFAULT_AWAY_LINEUP_DAYS_BEFORE,
    lineupPostHour: DEFAULT_LINEUP_POST_HOUR,
    divisionSlugs: null,
    seasonSlugs: null,
  };

  for (const arg of argv) {
    if (arg === 'local' || arg === 'travel') {
      out.league = arg;
    } else if (arg === '--refresh-mode') {
      out.refreshMode = 'due';
    } else if (arg.startsWith('--timezone=')) {
      out.timezone = arg.split('=')[1] || DEFAULT_TIMEZONE;
    } else if (arg.startsWith('--results-window-hours=')) {
      const value = Number(arg.split('=')[1]);
      if (Number.isFinite(value) && value > 0) out.resultsWindowHours = value;
    } else if (arg.startsWith('--match-duration-hours=')) {
      const value = Number(arg.split('=')[1]);
      if (Number.isFinite(value) && value > 0) out.matchDurationHours = value;
    } else if (arg.startsWith('--away-lineup-days-before=')) {
      const value = Number(arg.split('=')[1]);
      if (Number.isFinite(value) && value > 0) out.awayLineupDaysBefore = value;
    } else if (arg.startsWith('--lineup-post-hour=')) {
      const value = Number(arg.split('=')[1]);
      if (Number.isFinite(value) && value >= 0 && value <= 23) out.lineupPostHour = value;
    } else if (arg.startsWith('--division=')) {
      const slug = arg.slice('--division='.length);
      if (slug) out.divisionSlugs = [...(out.divisionSlugs || []), slug];
    } else if (arg.startsWith('--season=')) {
      const slug = arg.slice('--season='.length);
      if (slug) out.seasonSlugs = [...(out.seasonSlugs || []), slug];
    }
  }

  return out;
}

// Runs one league end to end and returns the list of divisions that failed to
// fetch or compile. Hard errors (manifest unreachable, etc.) throw.
async function runPipeline(league, options) {
  let divisionSlugs = null;
  if (options.divisionSlugs) {
    divisionSlugs = options.divisionSlugs;
    console.log(`\n${league.toUpperCase()} refresh mode: explicit divisions (${divisionSlugs.join(', ')}).`);
  } else if (options.refreshMode === 'due') {
    divisionSlugs = selectDueDivisionSlugs(league, options);
  } else {
    console.log(`\n${league.toUpperCase()} refresh mode: full (weekly safety refresh/manual backfill).`);
  }

  // 1. Fetch from Azure APIs and cache raw JSON files to _cpl/data-<league>/<season>/
  const fetchResult = await downloadLatestApiData(league, {
    divisionSlugs,
    seasonSlugs: options.seasonSlugs,
  });

  // 1b. Freeze the DUPR of anyone new on a carryover season's roster, before
  //     compiling from it (rating-priors.js). Here rather than in compile.js,
  //     which only reads it: a compile has to be a pure function of what is
  //     committed, or the pre-push drift check could never pass, and a commit
  //     from this run carries the snapshot together with the output built
  //     from it.
  for (const { season, added } of recordDuprSnapshots(league, readLeagueSeasons(league), readDuprRatings())) {
    console.log(`\n${league} ${season}: froze the DUPR of ${added} new player(s) for their starting rating.`);
  }

  // 2. Load the cached files, compute stats, and write
  //    cpl/<league>/<season>/data-<slug>.js.
  //
  // Compiling is not limited to the seasons that were just fetched: an archived
  // season is frozen against refetching, not against recompiling, and rebuilding
  // its shards on every run is what keeps them readable by an app.js that has
  // moved on since. The compile is offline and the output is byte-stable, so a
  // season nobody touched produces no diff.
  const compileResult = await compileDashboardHtml(league, { divisionSlugs });

  const failedDivisions = [
    ...(fetchResult?.failedDivisions || []),
    ...(compileResult?.failedDivisions || []),
  ];
  if (failedDivisions.length) {
    console.error(`\n⚠️ CPL Pipeline (${league}) finished with failures.`);
  } else {
    console.log(`\n🚀 CPL Pipeline (${league}) completed successfully!`);
  }
  return {
    failedDivisions,
    asOfBySlug: compileResult?.asOfBySlug || new Map(),
    ratingsBySlug: compileResult?.ratingsBySlug || new Map(),
    matchedSlugs: [
      ...(fetchResult?.matchedSlugs || []),
      ...(compileResult?.matchedSlugs || []),
    ],
    // Named off the fetch phase only, not the compile phase: compiling always
    // touches every cached season (including archives that were never
    // refetched), so its matchedSlugs is a much wider set than "what this run
    // actually pulled fresh data for" — which is what the commit message (see
    // run-pipeline.js's main()) wants to report.
    matchedDivisions: fetchResult?.matchedDivisions || [],
    // Same fetch-phase-only reasoning as matchedDivisions above: this is the
    // subset of matchedDivisions where a fetch actually wrote new bytes
    // somewhere, which is what the commit message (see run-pipeline.js's
    // main()) titles itself off. Everything in matchedDivisions but not here
    // is "fetched, no changes" — reported in the commit body instead.
    changedDivisions: fetchResult?.changedDivisions || [],
    matchedSeasonSlugs: fetchResult?.matchedSeasonSlugs || [],
    newPlayerCount: fetchResult?.newPlayerCount || 0,
  };
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const leagues = options.league ? [options.league] : ['local', 'travel'];
  const failedDivisions = [];
  const matchedSlugs = [];
  const matchedDivisions = [];
  const changedDivisions = [];
  const matchedSeasonSlugs = [];
  const asOfBySlug = new Map();
  const ratingsBySlug = new Map();
  let newPlayerCount = 0;

  for (const league of leagues) {
    try {
      const result = await runPipeline(league, options);
      failedDivisions.push(...result.failedDivisions);
      matchedSlugs.push(...result.matchedSlugs);
      matchedDivisions.push(...result.matchedDivisions);
      changedDivisions.push(...result.changedDivisions);
      matchedSeasonSlugs.push(...result.matchedSeasonSlugs);
      newPlayerCount += result.newPlayerCount || 0;
      for (const [key, value] of result.asOfBySlug) asOfBySlug.set(key, value);
      for (const [key, value] of result.ratingsBySlug) ratingsBySlug.set(key, value);
    } catch (err) {
      console.error(`\n❌ Pipeline execution failed (${league}):`, err.message);
      failedDivisions.push({ league, slug: '(pipeline)', name: `${league} pipeline`, error: err.message });
    }
  }

  buildPlayerIndex({ asOfBySlug, ratingsBySlug });

  // Human-readable division names this run actually fetched (across every
  // league processed), split into two greppable lines so the CI workflow can
  // lift them straight into the automated commit message without having to
  // re-derive anything from the divisions.json manifests itself:
  //   - DIVISIONS_CHANGED_JSON: divisions where the fetch wrote new bytes
  //     somewhere. This is the whole point of the split — a `due` run that
  //     re-fetches a division and gets back exactly what was already cached
  //     is not news, and titling the commit off it made every 6-hourly run
  //     look like it moved something it didn't.
  //   - the divisions that were fetched but produced no changes, which the
  //     commit message reports separately (in its body) rather than dropping.
  const changedDivisionNames = summarizeMatchedDivisionNames(changedDivisions);
  if (changedDivisionNames.length) {
    console.log(`\nDivisions with changes: ${changedDivisionNames.join(', ')}`);
  }
  console.log(`DIVISIONS_CHANGED_JSON=${JSON.stringify(changedDivisionNames)}`);

  const changedSlugSet = new Set(changedDivisions.map((d) => d.slug));
  const unchangedDivisionNames = summarizeMatchedDivisionNames(
    matchedDivisions.filter((d) => !changedSlugSet.has(d.slug)),
  );
  if (unchangedDivisionNames.length) {
    console.log(`\nDivisions fetched with no changes: ${unchangedDivisionNames.join(', ')}`);
  }
  console.log(`DIVISIONS_UNCHANGED_JSON=${JSON.stringify(unchangedDivisionNames)}`);

  // Same greppable-line pattern as DIVISIONS_CHANGED_JSON above, so the workflow
  // can decide whether to run a DUPR fetch afterward without re-reading
  // global_players.json itself. A brand-new player always lands with
  // duprRating: null (see fetcher.js), so left alone they'd sit unrated on the
  // site until the next weekly update-dupr.yml cron.
  if (newPlayerCount > 0) {
    console.log(`\n${newPlayerCount} new player(s) added to global_players.json.`);
  }
  console.log(`NEW_PLAYER_COUNT=${newPlayerCount}`);

  // A typo'd --division slug would otherwise fetch and compile nothing while
  // still exiting 0, which reads as "the data is up to date".
  const unmatched = unmatchedDivisionSlugs(options.divisionSlugs, matchedSlugs);
  if (unmatched.length) {
    console.error(`\n❌ --division slug(s) not found in the ${leagues.join('/')} manifest: ${unmatched.join(', ')}`);
    process.exitCode = 1;
  }

  // Same trap, one level up: --season=2026-sprnig would fetch nothing at all and
  // report a clean run. This one matters more than the division case, because
  // the reason to type --season is a backfill, and a silently-empty backfill
  // looks exactly like a season the API has no data for.
  const unmatchedSeasons = unmatchedDivisionSlugs(options.seasonSlugs, matchedSeasonSlugs);
  if (unmatchedSeasons.length) {
    console.error(`\n❌ --season slug(s) not found in the ${leagues.join('/')} seasons manifest: ${unmatchedSeasons.join(', ')}`);
    process.exitCode = 1;
  }

  // Fail loudly: everything above still ran (partial data is preserved and
  // compiled), but the run must go red so a broken division can't rot
  // unnoticed while the site quietly serves stale numbers.
  if (failedDivisions.length) {
    console.error(`\n❌ ${failedDivisions.length} division(s) failed this run:`);
    for (const f of failedDivisions) {
      console.error(`  - [${f.league}] ${f.name} (${f.slug}): ${f.error}`);
    }
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('\n❌ Pipeline execution failed:', err.message);
  process.exit(1);
});
