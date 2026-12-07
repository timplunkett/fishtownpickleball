'use strict';

// Sized so the largest divisions (10+ teams) get a distinct color per team —
// with the old 5-color palette the beeswarm legend showed duplicate colors.
// Ordered so adjacent assignments stay high-contrast on the dark background.
const TEAM_COLOR_PALETTE = Object.freeze([
  '#1db2dc', // Blue
  '#e5534b', // Red
  '#19d39a', // Green
  '#e8c66b', // Yellow
  '#b083f0', // Purple
  '#ff9b66', // Orange
  '#7fd6ee', // Light blue
  '#f27fb2', // Pink
  '#9ccc65', // Lime
  '#4f8ff7', // Royal blue
  '#d4a373', // Tan
  '#66d9c8', // Teal
]);
const TEAM_COLORS = Object.freeze(Object.fromEntries(
  [...(Array.isArray(DATA.teams) ? DATA.teams : [])]
    .sort((a, b) => (a?.name ?? '').localeCompare(b?.name ?? ''))
    .map((team, index) => [
      team.name,
      TEAM_COLOR_PALETTE[index % TEAM_COLOR_PALETTE.length],
    ]),
));
const EMPTY_VALUE = '—';
const DEFAULT_SORT = Object.freeze({ key: 'rating', direction: -1 });
// Mens/Womens divisions (the /gender leg of the API) are single-gender: every
// game is same-gender doubles and no opposite-gender player is on a roster, so
// the mixed splits are always 0–0 and the gender filter has one choice.
// 'Male' | 'Female' | null.
const SINGLE_GENDER = DATA.meta.singleGender || null;
const COLUMNS = Object.freeze([
  { key: 'name', label: 'Player', align: 'left' },
  { key: 'team', label: 'Team', align: 'left' },
  { key: 'rating', label: 'Rating', align: 'right' },
  { key: 'conf', label: 'Conf', align: 'right' },
  { key: 'soo', label: 'Opp <br>Str', align: 'right' },
  { key: 'sop', label: 'Partner <br>Str', align: 'right' },
  { key: 'leagueRank', label: 'Lg <br>Rank', align: 'right' },
  { key: 'dupr', label: 'DUPR', align: 'right' },
  { key: 'matches', label: 'M', align: 'right' },
  { key: 'gamesPlayed', label: 'GP', align: 'right' },
  { key: 'wl', label: 'W–L', align: 'right' },
  { key: 'winPct', label: 'Win%', align: 'right' },
  { key: 'diff', label: '+/–', align: 'right' },
  { key: 'mixed', label: 'Mixed', align: 'right' },
  { key: 'gender', label: 'Gendr', align: 'right' },
  { key: 'clutch', label: 'Clutch', align: 'right' },
  // Mixed is always 0–0 in a single-gender division and Gendr just repeats W–L.
].filter(({ key }) => !(SINGLE_GENDER && (key === 'mixed' || key === 'gender'))));
const GAME_TYPE_LABELS = Object.freeze({
  mixed: ['MIX', 't-mixed'],
  female: ['W', 't-female'],
  male: ['M', 't-male'],
});
// A single-gender division plays one game type, so the Type pill says the same
// thing on every row: the header cell, the body cell and the week-row colspan
// all shrink by one there.
const GAME_TYPE_HEADER = SINGLE_GENDER ? '' : '<th class="l">Type</th>';
const GAME_LOG_COLSPAN = SINGLE_GENDER ? 5 : 6;
function renderGameTypeCell(gameType) {
  if (SINGLE_GENDER) return '';
  const [label, className] = GAME_TYPE_LABELS[gameType] || ['', ''];
  return `<td class="l"><span class="pill ${className}">${label}</span></td>`;
}

// A playoff match's tiebreak round (`tb`, flagged by the compiler — see
// isTiebreakIndex in ratings.js): the extra pairs captains post for a playoff,
// played only when the regular games split evenly. Nothing that adds up a
// match's games — a projected record, a win chance, the weekly pair limit —
// counts them as regular games.
const isTiebreakGame = (game) => Boolean(game?.tb);

// A divider row above the first tiebreak game of a game table, so the round
// reads as the conditional extra it is rather than more of the same night.
// `columns` is the table's column count.
function renderTiebreakDivider(games, index, columns) {
  if (!isTiebreakGame(games[index]) || isTiebreakGame(games[index - 1])) return '';
  const regular = games.filter((game) => !isTiebreakGame(game)).length;
  const tied = regular && regular % 2 === 0 ? ` ${regular / 2}–${regular / 2}` : '';
  return `<tr class="tiebreak-divider"><td colspan="${columns}" class="l">Tiebreak — played only if the match is tied${tied}</td></tr>`;
}

// What a game table's tiebreak game shows in its result cells when the match
// didn't need it.
const TIEBREAK_NOT_PLAYED = '<span class="ns-tag" title="Tiebreak game — not played, since the regular games decided the match">Not needed</span>';
const RESULT_CLASS = Object.freeze({
  win: 'res-W',
  slightWin: 'res-slight-W',
  loss: 'res-L',
  slightLoss: 'res-slight-L',
  neutral: 'mut',
});
// Shared client utilities (cpl/compiled/shared.js loads before this file).
const {
  escapeHtml, slugify, formatDuprRating, formatSignedValue, getPlayerIndex, buildDuprRatingIndex,
  buildTeamAbbreviations, displayPodGroups, loadErrorHtml, formatDataAge, derivePlayerGames, playoffsAsMatches,
} = window.CPLShared;

// Remembered view preferences: which sections you left collapsed, and which of
// the two standings / head-to-head views you read in. Everything here is a
// presentational choice you made about this page — no identifier, no personal
// data, nothing shared with any other origin or sent anywhere — so it is
// functional storage rather than tracking, and needs no consent banner under
// GDPR or the ePrivacy directive. localStorage rather than a cookie for the same
// reason: it never travels with a request.
//
// One key for the whole origin, deliberately not per division: a reader who
// collapses Top Duos means it for the league, not for one division's page.
const PREFS_STORAGE_KEY = 'cpl.ui.v1';

function readPrefs() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(PREFS_STORAGE_KEY) || 'null');
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    // Private browsing, storage disabled by policy, or a value some older
    // version wrote that no longer parses. The page works without it.
    return {};
  }
}

let prefs = readPrefs();

function writePrefs(patch) {
  prefs = { ...prefs, ...patch };
  try {
    window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Quota or a blocked store. The choice still applies for this visit; it
    // just won't survive it.
  }
}

function collapsedSectionIds() {
  return Array.isArray(prefs.collapsed) ? prefs.collapsed : [];
}

// ── Favorites ────────────────────────────────────────────────────────────
// Storage and the GDPR reasoning live in CPLShared (cpl.favorites.v1) so the
// landing page can read the same bookmarks without loading this file. What's
// here is just: build the id/label/href for whatever the reader is looking
// at, render one star button consistently, and one delegated click handler
// that works for all three kinds, since a team page and a player modal both
// build their star button from freshly-rendered HTML rather than a DOM node
// this file already holds onto.
function divisionFavoriteContext() {
  const { league, season } = currentPage();
  const slug = getCurrentDivision()?.slug || DATA.meta.divisionSlug || '';
  return { league, season, slug };
}

function teamFavoriteId(teamName) {
  const { league, season, slug } = divisionFavoriteContext();
  return `team:${league}:${season}:${slug}:${slugify(teamName)}`;
}

function teamFavoriteHref(teamName) {
  const { league, season, slug } = divisionFavoriteContext();
  return CPLShared.divisionPath({ league, season, slug }, { team: slugify(teamName) });
}

// playerId when known — the same identity a route addresses a player by
// (routeKeyForPlayer) — so a person favorited from one division shows their
// star already lit on another division's roster too, rather than tracking a
// favorite per (division, player) pair. Falls back to a slugified name only
// for the rare player with no playerId on file, same as routeKeyForPlayer's
// own fallback.
function playerFavoriteId(player) {
  return `player:${routeKeyForPlayer(player)}`;
}

function playerFavoriteHref(player) {
  const { league, season, slug } = divisionFavoriteContext();
  return CPLShared.divisionPath({ league, season, slug }, { player: routeKeyForPlayer(player) });
}

// One star button's markup: type/id/label/href travel as data attributes so
// the single delegated handler below can read them straight off whichever
// button was clicked, without this file tracking which button belongs to
// which entity. `context` is a division/league label carried along only so
// the /cpl landing page's Favorites block can say which division a team or
// player belongs to — team names repeat across leagues and divisions ("Bounce
// Philly" plays in more than one bracket), and the block has no dataset
// loaded to look that up itself the way this page's own DATA does.
function favoriteStarHtml(type, id, label, href, context = '', extraClass = '') {
  const active = CPLShared.isFavorite(type, id);
  const verb = active ? 'Remove' : 'Add';
  const ariaLabel = `${verb} ${label} ${active ? 'from' : 'to'} favorites`;
  return `<button type="button" class="fav-star${extraClass}${active ? ' active' : ''}" data-fav-type="${type}" data-fav-id="${escapeHtml(id)}" data-fav-label="${escapeHtml(label)}" data-fav-href="${escapeHtml(href)}" data-fav-context="${escapeHtml(context)}" aria-pressed="${active}" aria-label="${escapeHtml(ariaLabel)}">${active ? '★' : '☆'}</button>`;
}

function applyFavoriteButtonState(button, active, label) {
  const verb = active ? 'Remove' : 'Add';
  button.classList.toggle('active', active);
  button.setAttribute('aria-pressed', String(active));
  button.setAttribute('aria-label', `${verb} ${label} ${active ? 'from' : 'to'} favorites`);
  button.textContent = active ? '★' : '☆';
}

// The division header's star is a fixed element in the template (unlike the
// team/player ones, which are redrawn as HTML each time), so it's addressed
// directly rather than through the delegated handler's data attributes —
// simpler than giving a single persistent element a synthetic re-render.
function renderDivisionFavoriteButton() {
  const button = elements.divisionFavorite;
  const { league, season, slug } = divisionFavoriteContext();
  if (!league || !slug) {
    button.hidden = true;
    return;
  }
  const id = `division:${league}:${season}:${slug}`;
  const label = divisionTitleSubject() || 'this division';
  const href = CPLShared.divisionPath({ league, season, slug }, {});
  button.dataset.favType = 'division';
  button.dataset.favId = id;
  button.dataset.favLabel = label;
  button.dataset.favHref = href;
  button.hidden = false;
  applyFavoriteButtonState(button, CPLShared.isFavorite('division', id), label);
}

// One handler, delegated from <body>, for every star on the page — the
// division header's persistent button and any team-page or player-modal
// button a render just created. Reading the entity back off the clicked
// button's own data attributes means nothing here has to know which kind of
// favorite it's handling.
function handleFavoriteStarClick(event) {
  const button = event.target.closest('.fav-star');
  if (!button) return;
  const { favType: type, favId: id, favLabel: label, favHref: href, favContext: context } = button.dataset;
  if (!type || !id) return;
  const active = CPLShared.toggleFavorite(type, { id, label, href, context: context || undefined });
  applyFavoriteButtonState(button, active, label);
}

// Hand-written abbreviations, for the cases the algorithm gets right but reads
// badly. `label` is the header form, `code` the cell chip; either may be given
// alone. An override is applied before uniqueness is resolved, so the rest of
// the division moves around it. Keep this near-empty: an entry here is a claim
// that this team is a special case, and every entry is one more thing to keep in
// step with the league's own naming.
const TEAM_ABBR_OVERRIDES = Object.freeze({});

const elements = {
  body: getRequiredElement('body'),
  // Optional, like lineupView: a cached index.html from before the hosts
  // existed still renders, just with every row drawn.
  bodyMore: document.getElementById('body-more'),
  captain: getRequiredElement('captain'),
  divisionFavorite: getRequiredElement('division-favorite'),
  divisionSelect: getRequiredElement('division-select'),
  duoHost: getRequiredElement('duohost'),
  duoHostMore: document.getElementById('duohost-more'),
  footer: getRequiredElement('foot'),
  gender: getRequiredElement('gender'),
  gridHost: getRequiredElement('grid-host'),
  gridViewToggle: getRequiredElement('grid-view'),
  head: getRequiredElement('head'),
  kicker: getRequiredElement('kicker'),
  lineupLink: document.getElementById('lineup-lab-link'),
  lineupView: document.getElementById('lineupview'),
  mainView: getRequiredElement('mainview'),
  minGames: getRequiredElement('minq'),
  modalBody: getRequiredElement('mbody'),
  modalClose: getRequiredElement('mx'),
  modalHead: getRequiredElement('mhead'),
  overlay: getRequiredElement('overlay'),
  playerCount: getRequiredElement('plabel'),
  playoffsHost: getRequiredElement('playoffs-host'),
  playoffsSection: getRequiredElement('playoffs'),
  pod: getRequiredElement('pod'),
  search: getRequiredElement('search'),
  sectionToc: getRequiredElement('section-toc'),
  subhead: getRequiredElement('sub'),
  standingsView: getRequiredElement('standings-view'),
  swarmHost: getRequiredElement('swarm-host'),
  team: getRequiredElement('team'),
  teams: getRequiredElement('teams'),
  teamView: getRequiredElement('teamview'),
  title: getRequiredElement('title'),
};

// Scoped to the division rather than to each pod's grid. A pod-scoped pass would
// be a little shorter, but every pod of a division renders on this one page, and
// a team reading "HAMI" in one section and "KING" in the next is worse than a
// character or two of width.
//
// Built over the schedule as well as the standings, because the two don't always
// agree: 3.25 Womens has 13 matches against a team with no row in DATA.teams
// (Pickleball Kingdom Hillsborough, which the league dropped from the division
// without dropping its fixtures). The matrix never showed such a team — it only
// ever drew pairs of rostered teams — but the by-week grid names each opponent
// inside the cell, so an opponent missing here falls back to its full name and
// takes the whole column with it.
const TEAM_ABBR = Object.freeze(buildTeamAbbreviations(
  [...new Set([
    ...(Array.isArray(DATA.teams) ? DATA.teams : []).map((team) => team.name),
    ...(DATA.matches || []).flatMap((match) => [match.home, match.away]),
  ])].filter(Boolean),
  TEAM_ABBR_OVERRIDES,
));

// Teams with a row of their own. An opponent outside this set still gets a code
// and a key entry, but no row and no link — there's no team page to open.
const ROSTERED_TEAMS = new Set((Array.isArray(DATA.teams) ? DATA.teams : []).map((team) => team.name));

// Build a name → rating lookup from DATA (the division's data-<slug>.js loads
// before app.js).
// Game logs reference players by display name, so expectation math stays
// name-keyed; identity-sensitive lookups (routes, ranks, modals) use playerId.
const DUPR_RATINGS = window.DUPR_RATINGS || {};
const playerRatingByName = Object.fromEntries(
  DATA.players
    .filter((p) => p.rating != null)
    .map((p) => [p.name, p.rating]),
);

// DUPR converted onto the rating's points/game scale, for players with nothing
// earned in this division yet. The roster is rebuilt from the players array
// plus extraPlayerIds, which carries only the names with no player row of their
// own — subs, who don't appear in DATA.players but do appear in lineups.
const duprRatingByName = buildDuprRatingIndex(
  {
    ...Object.fromEntries(DATA.players.filter((p) => p.playerId).map((p) => [p.name, p.playerId])),
    ...(DATA.extraPlayerIds || {}),
  },
  DUPR_RATINGS,
);

// The rating to use for one player, preferring what they've earned in this
// division. A player with no league games yet falls back to their DUPR, so a
// lineup of newcomers still projects instead of showing a dash — at the cost of
// resting on an outside number, which `estimated` flags for the UI.
function resolvePlayerRating(name) {
  const rating = playerRatingByName[name];
  if (rating != null) return { rating, estimated: false };
  const derived = duprRatingByName[name];
  if (derived != null) return { rating: derived, estimated: true };
  return null;
}

// Real teammate-pair "chemistry" from the season so far: how much a specific
// pair over/under-performs what their two individual ratings alone would
// predict (see computePairSynergy in _cpl/modules/ratings.js — a shrunk
// average of actual-minus-expected margin across their games together).
// Keyed the same way lineupPairKey keys everything else pair-related
// (lineupPairKey is defined further down but hoisted, so it's safe to use
// here), so a lookup for any two names finds it the same way a pair itself
// is tracked. Only pairs with a few games together are compiled into
// DATA.duos, so most hypothetical Lineup Lab pairings simply have no entry
// — correctly: there's no real signal for two people who've never played
// together.
const pairSynergyByKey = new Map(
  (DATA.duos || [])
    .map((duo) => [lineupPairKey([duo.a, duo.b]), duo])
    .filter(([key]) => key),
);

function pairSynergyFor(nameX, nameY) {
  return pairSynergyByKey.get(lineupPairKey([nameX, nameY])) || null;
}
const playersById = new Map(
  DATA.players
    .filter((player) => player.playerId)
    .map((player) => [player.playerId, player]),
);
const currentRatingRankByPid = new Map(
  DATA.players
    .filter((player) => player.rating != null)
    .slice()
    .sort((playerA, playerB) => (
      (playerB.rating - playerA.rating) ||
      (playerB.confidence - playerA.confidence) ||
      (playerB.ratingGames - playerA.ratingGames) ||
      playerA.name.localeCompare(playerB.name)
    ))
    .map((player, index) => [player.playerId, index + 1]),
);

function isActivationKey(event) {
  return event.key === 'Enter' || event.key === ' ';
}

// Team cards, player names and the "← All standings" link are real anchors with
// real hrefs, routed in-page on a plain click. A modified click is the browser's
// — open in a new tab, a new window, save — and preventing its default is how
// "open ← All standings in a new tab" ended up duplicating the tab it was on.
// (Middle-click fires auxclick, not click, so it was never affected.)
function isPlainClick(event) {
  return event.button === 0 &&
    !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

// The fragment the page is currently showing, carried across in-page route
// changes so opening and closing a player modal doesn't lose the match block a
// team page was deep-linked to.
function currentFragment() {
  const raw = window.location.hash.slice(1);
  if (!raw) return '';
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

// href for a team page that preserves the current division selection, so team
// cards and grid cells are real links (middle-click / open-in-new-tab work).
// `fragment` deep-links into the page: a head-to-head cell knows which match it
// is about, and lands on that match's block rather than at the top of the team.
function teamHref(teamName, fragment = '') {
  const url = new URL(window.location.href);
  url.searchParams.set('team', slugify(teamName));
  url.searchParams.delete('player');
  url.searchParams.delete('lineup');
  url.hash = fragment ? `#${fragment}` : '';
  return `${url.pathname}${url.search}${url.hash}`;
}

// href for the division's main standings, with any team/player selection
// dropped. The "← All standings" link used to be href="#", which read as "this
// page" — so opening it in a new tab reproduced the team page it was trying to
// leave. It needs a real destination, not just a click handler.
function standingsHref() {
  const url = new URL(window.location.href);
  url.searchParams.delete('team');
  url.searchParams.delete('player');
  url.searchParams.delete('lineup');
  url.hash = '';
  return `${url.pathname}${url.search}`;
}

function lineupLabHref() {
  const url = new URL(window.location.href);
  // ?team=, if present, is a team page's own team — left in rather than
  // dropped, so this reads the same way the click handler behaves: opening
  // the lab from a team's page carries it in as Team A. (This href is only
  // set once at load, from renderHeader — the click handler re-derives it
  // fresh, which is what makes team-switching after that still work.)
  url.searchParams.delete('player');
  url.searchParams.set('lineup', '1');
  url.hash = '';
  return `${url.pathname}${url.search}`;
}

// Opponent name inside a team page's Match history / Pending matchups block,
// linked to that opponent's own team page. `fragment` is the match's own block
// id (matchBlockId is built the same way from either side, see there) so the
// opponent's page opens landed on this same matchup rather than at its top.
// Not every named opponent has a page of its own (a bye, an unrostered
// fill-in), so this falls back to plain text when the name isn't in
// ROSTERED_TEAMS. Carries both a real href (new-tab / middle-click) and the
// data-team/data-fragment pair handleTeamCardClick reads for SPA routing.
function opponentLinkHtml(name, fragment = '') {
  if (!ROSTERED_TEAMS.has(name)) return escapeHtml(name);
  const fragmentAttr = fragment ? ` data-fragment="${escapeHtml(fragment)}"` : '';
  return `<a class="pname" href="${escapeHtml(teamHref(name, fragment))}" data-team="${slugify(name)}"${fragmentAttr}>${escapeHtml(name)}</a>`;
}

// ?lineup=1, when present, is kept: a player opened from the Lineup Lab opens
// over the lab (see handleRoute), the same way one opened from a team page
// keeps ?team=.
function playerHref(player) {
  const url = new URL(window.location.href);
  url.searchParams.set('player', routeKeyForPlayer(player));
  url.hash = '';
  return `${url.pathname}${url.search}`;
}

// The stable key a player is addressed by in URLs and data- attributes:
// playerId when known, slugified name as the legacy fallback.
function routeKeyForPlayer(player) {
  return player.playerId || slugify(player.name);
}

// Resolve a ?player= value: playerId first, then legacy name-slug links.
function findPlayerByRouteParam(param) {
  if (!param) return null;
  return playersById.get(param) ||
    DATA.players.find((candidate) => slugify(candidate.name) === param) ||
    null;
}
// Each entry is a "round": one calendar date's worth of matches within a
// division week. Most weeks are a single round (round object's `label` is
// just the week number, e.g. "3"); a week where some matches were made up on
// a different date becomes two+ rounds in chronological order, labeled
// "3a"/"3b"/... so the chart/table can tell them apart instead of stacking
// two snapshots under one "Week 3". `seq` is the round's position in the
// whole season's chronological round order — that's what's used for even
// x-axis spacing, since round numbers aren't evenly spaced week numbers.
const ratingHistoryWeeks = (() => {
  const raw = Array.isArray(DATA.meta.ratingHistoryWeeks) && DATA.meta.ratingHistoryWeeks.length
    ? DATA.meta.ratingHistoryWeeks
    : (() => {
        const match = String(DATA.meta.weeks || '').match(/(\d+)(?!.*\d)/);
        return match ? [Number(match[1])] : [];
      })();
  // Back-compat with older compiled data where this was a plain array of week numbers.
  return raw.map((entry, seq) => (
    typeof entry === 'number'
      ? { week: entry, label: String(entry), seq }
      : entry
  ));
})();

let sortKey = DEFAULT_SORT.key;
let sortDirection = DEFAULT_SORT.direction;
let rosterSortKey = 'rating';
let rosterSortDirection = -1;
// Columns shared by every Top Duos table: the division page's, the team page's
// (which drops Team), and the Lineup Lab's.
const DUO_COLUMNS = [
  { key: 'rank', label: '#', align: 'left' },
  { key: 'pair', label: 'Pair', align: 'left' },
  { key: 'team', label: 'Team', align: 'left' },
  { key: 'n', label: 'Together' },
  { key: 'wl', label: 'W–L' },
  { key: 'synergy', label: 'Synergy' },
  { key: 'avgActual', label: 'Actual/g' },
  { key: 'avgExpected', label: 'Expected/g' },
];
const DUO_ASCENDING = new Set(['rank', 'pair', 'team']);
const DUO_SORT_VALUES = {
  rank: (duo, rankOf) => rankOf.get(duo),
  pair: (duo) => `${duo.a ?? ''} & ${duo.b ?? ''}`,
  team: (duo) => duo.team ?? '',
  n: (duo) => duo.n,
  // Win share, so 3–0 outranks 4–3; more wins breaks a tie between equal shares.
  wl: (duo) => (duo.w + duo.l ? duo.w / (duo.w + duo.l) : 0) + duo.w * 1e-6,
  synergy: (duo) => duo.synergy,
  avgActual: (duo) => duo.avgActual,
  avgExpected: (duo) => duo.avgExpected,
};
// Each duo table's sort, keyed by its data-duo-table name. Not persisted, same
// as the roster table's.
const duoTableSorts = {};
// What each duo table last rendered, so a header click can re-sort that table
// in place rather than re-render the page around it.
const duoTableInputs = {};

// The two division-wide tables run to hundreds of rows — on the largest
// division 586 players and 1,552 duos, four-fifths of the page's fifty thousand
// elements, every one of them laid out before anything was drawn. Each now
// draws its first TABLE_PREVIEW_ROWS rows in the current sort and filter, with
// a button for the rest. Within TABLE_PREVIEW_SLACK rows of that, the table is
// drawn whole: a button that hides a dozen rows costs a click to save nothing.
//
// Once shown in full a table stays that way through re-sorts and filter
// changes until the page is reloaded — not persisted, same as the sorts.
const TABLE_PREVIEW_ROWS = 100;
const TABLE_PREVIEW_SLACK = 25;
const expandedTables = new Set();

function previewRowCount(name, total) {
  if (expandedTables.has(name) || total <= TABLE_PREVIEW_ROWS + TABLE_PREVIEW_SLACK) return total;
  return TABLE_PREVIEW_ROWS;
}

function renderShowAll(host, name, shown, total, noun) {
  if (!host) return;
  const more = shown < total;
  host.hidden = !more;
  host.innerHTML = more
    ? `<button type="button" class="show-all" data-show-all="${name}">Show all ${total} ${noun}</button>`
    : '';
}
let routeSetByApp = false;
// 'table' (one division-wide ranking) or 'cards' (pod-grouped). The table is the
// default: it answers "where does everyone stand" in one glance and one screen,
// where the cards make you scroll past a pod to compare across pods. Cards are
// still the league's own framing and stay a click away. Either way the choice is
// remembered: a reader who prefers one prefers it on the next division too, and
// re-picking it on every page was the friction that outweighed the clean start.
let standingsView = prefs.standingsView === 'cards' ? 'cards' : 'table';

function getRequiredElement(id) {
  const element = document.getElementById(id);

  if (!element) {
    throw new Error(`Missing required element: #${id}`);
  }

  return element;
}

function getCurrentDivision() {
  const currentSlug = DATA.meta.divisionSlug;
  if (currentSlug) {
    const matchedDivision = DIVISIONS.find((division) => division.slug === currentSlug);
    if (matchedDivision) {
      return matchedDivision;
    }
  }

  return DIVISIONS[0] || null;
}

function isMissing(value) {
  return value === null || value === undefined;
}

function teamLabel(teamName) {
  return (TEAM_ABBR[teamName] && TEAM_ABBR[teamName].label) || teamName;
}

function teamCode(teamName) {
  return (TEAM_ABBR[teamName] && TEAM_ABBR[teamName].code) || teamName;
}

function getTeamColor(teamName) {
  return TEAM_COLORS[teamName] ?? 'var(--accent)';
}

function parseLegacyHashRoute(hashValue) {
  const hash = hashValue || '';
  const teamPlayerMatch = hash.match(/^#team\/([^/]+)\/player\/(.+)$/);
  if (teamPlayerMatch) {
    return {
      team: decodeURIComponent(teamPlayerMatch[1]),
      player: decodeURIComponent(teamPlayerMatch[2]),
    };
  }

  const teamMatch = hash.match(/^#team\/(.+)$/);
  if (teamMatch) {
    return {
      team: decodeURIComponent(teamMatch[1]),
      player: '',
    };
  }

  const playerMatch = hash.match(/^#player\/(.+)$/);
  if (playerMatch) {
    return {
      team: '',
      player: decodeURIComponent(playerMatch[1]),
    };
  }

  return { team: '', player: '' };
}

function getRouteFromLocation() {
  const url = new URL(window.location.href);
  const team = url.searchParams.get('team') || '';
  const player = url.searchParams.get('player') || '';
  const lineup = url.searchParams.get('lineup') === '1';
  if (lineup || team || player) {
    return { team, player, lineup };
  }
  return parseLegacyHashRoute(url.hash);
}

// render:false updates the address bar without re-running handleRoute() —
// for a caller already inside the lineup view that's about to re-render
// itself (e.g. with { scroll: false }), where handleRoute()'s own
// unconditional renderLineupLab() (which always scrolls to top) would be a
// second, more disruptive render of the same change.
function setRouteInUrl(route, { replace = false, render = true } = {}) {
  const url = new URL(window.location.href);
  if (route.team) {
    url.searchParams.set('team', route.team);
  } else {
    url.searchParams.delete('team');
  }
  if (route.player) {
    url.searchParams.set('player', route.player);
  } else {
    url.searchParams.delete('player');
  }
  if (route.lineup) {
    url.searchParams.set('lineup', '1');
  } else {
    url.searchParams.delete('lineup');
  }
  url.hash = route.hash ? `#${route.hash}` : '';
  const nextUrl = url.toString();
  const currentUrl = window.location.href;
  if (nextUrl === currentUrl) {
    if (render) handleRoute();
    return;
  }
  if (replace) {
    history.replaceState(null, '', nextUrl);
  } else {
    history.pushState(null, '', nextUrl);
  }
  if (render) handleRoute();
}

function migrateLegacyHashRoute() {
  const url = new URL(window.location.href);
  if (!url.hash) return;
  if (url.searchParams.get('team') || url.searchParams.get('player')) return;
  const legacyRoute = parseLegacyHashRoute(url.hash);
  if (!legacyRoute.team && !legacyRoute.player) return;
  if (legacyRoute.team) {
    url.searchParams.set('team', legacyRoute.team);
  }
  if (legacyRoute.player) {
    url.searchParams.set('player', legacyRoute.player);
  }
  url.hash = '';
  history.replaceState(null, '', url.toString());
}

function formatWinPct(wins, losses) {
  const total = wins + losses;
  return total ? ((100 * wins) / total).toFixed(1) : '0.0';
}

function formatRecordWithPct(wins, losses) {
  return `${wins}–${losses} (${formatWinPct(wins, losses)}%)`;
}

// A player's Mixed or Gender split can be 0–0 in a division that plays both —
// most often a brand-new sub who hasn't logged that game type yet — which
// formatWinPct alone would render as an indistinguishable "0.0%". EMPTY_VALUE
// keeps "hasn't played this format" visually distinct from "has played it and
// lost every game."
function formatCategoryWinPct(wins, losses) {
  return (wins + losses) ? `${formatWinPct(wins, losses)}%` : EMPTY_VALUE;
}

function formatDiffSpan(value) {
  // Zero isn't a win, so it doesn't get the green a real positive diff gets —
  // most commonly a team or player who hasn't played yet, which "+0" reads as
  // a favorable result rather than "no data".
  if (value === 0) return `<span class="mut">${EMPTY_VALUE}</span>`;
  const className = value > 0 ? 'pos-diff' : 'neg-diff';
  return `<span class="${className}">${formatSignedValue(value)}</span>`;
}

function getWinLossClass(won) {
  return won ? RESULT_CLASS.win : RESULT_CLASS.loss;
}

function pluralize(count, singular, plural = `${singular}s`) {
  return count === 1 ? singular : plural;
}

// Per-player detail (match log, rating history, partners) ships in a separate
// detail-*.js the compiler writes next to the data file, and is only loaded
// once a player modal opens. A data file without meta.detailFile (a stale copy
// cached mid-deploy) resolves instantly to a summary-only modal. The game log
// is the exception: it's rebuilt from DATA.matches by derivePlayerGames
// instead of shipped, for every player whose name is unambiguous — see
// mergePlayerDetails — so it's available even without detail-*.js loading
// (or ever having been written) at all.
let playerDetailsPromise = null;

function loadScriptOnce(src) {
  return new Promise((resolve) => {
    if (!src) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = false;
    script.onload = () => resolve();
    script.onerror = () => resolve(); // degrade rather than block the modal
    document.body.appendChild(script);
  });
}

// The cross-league finder index is the largest asset on the site (114 KB
// gzipped) and the only thing on a dashboard page that reads it is the "Also
// plays in" row inside a player modal. renderOtherLeaguesSummary already returns
// nothing when the index is absent, so a modal opened before it arrives simply
// omits that row — which is exactly what the comment here used to claim while
// the code sat inside ensurePlayerDetails' Promise.all and made every first
// modal open wait for it anyway. It is fired off on the side now, and the row is
// filled in on whatever modal is open by the time it lands.
let playerIndexPromise = null;

function loadPlayerIndexScript() {
  if (!playerIndexPromise) {
    playerIndexPromise = (
      window.PLAYER_INDEX_TABLES || window.PLAYER_INDEX_PACKED || window.PLAYER_INDEX
        ? Promise.resolve()
        // Two levels up: a dashboard lives at cpl/<league>/<season>/, and
        // player-index.js sits at cpl/compiled/. A single '../' here 404s
        // silently (loadScriptOnce degrades to a missing row rather than an
        // error) — it was right before seasons added the <season> directory.
        : loadScriptOnce('../../compiled/player-index.js')
    ).then(refreshOtherLeaguesRow);
  }
  return playerIndexPromise;
}

function mergePlayerDetails() {
  const details = (window.CPL_DETAILS || {})[DATA.meta.divisionSlug] || {};
  // Rebuilt here rather than memoized per player: this runs once, the first
  // time any modal opens in the division (ensurePlayerDetails already
  // memoizes the call into this function), and every player's game log comes
  // out of the same pass over DATA.matches.
  const derivedGames = derivePlayerGames(DATA.matches, DATA.players);
  const derivedPlayoffGames = derivePlayerGames(playoffsAsMatches(DATA.playoffs), DATA.players);
  for (const player of DATA.players) {
    const detail = player.playerId ? details[player.playerId] : null;
    // detail.games is the compiler's fallback for the players the derivation
    // above can't name unambiguously (see derivePlayerGames), and also covers
    // a stale cached detail-*.js from before this split that still has games
    // on every player. Prefer it when present; derive for everyone else —
    // including when detail-*.js itself failed to load, since DATA.matches is
    // already on the page regardless.
    player.games = (detail && detail.games) || derivedGames[player.playerId] || [];
    // The playoff game log, the same way: `wk` is the playoff round.
    player.playoffGames = (detail && detail.playoffGames) || derivedPlayoffGames[player.playerId] || [];
    if (!detail) continue;
    player.log = detail.log || [];
    player.playoffLog = detail.playoffLog || [];
    player.ratingHistory = detail.ratingHistory || [];
    player.partners = detail.partners || [];
  }
}

function ensurePlayerDetails() {
  if (!playerDetailsPromise) {
    playerDetailsPromise = loadScriptOnce(DATA.meta.detailFile).then(mergePlayerDetails);
  }
  return playerDetailsPromise;
}

function getPlayerRatingHistory(player) {
  if (Array.isArray(player.ratingHistory) && player.ratingHistory.length) {
    return player.ratingHistory;
  }

  const fallbackRound = ratingHistoryWeeks[ratingHistoryWeeks.length - 1];
  if (player.rating == null || fallbackRound == null) {
    return [];
  }

  return [{
    week: fallbackRound.week,
    label: fallbackRound.label,
    seq: fallbackRound.seq,
    rating: player.rating,
    confidence: player.confidence,
    rank: currentRatingRankByPid.get(player.playerId) ?? null,
    ratingGames: player.ratingGames,
    strengthOfPartners: player.strengthOfPartners,
    strengthOfOpponents: player.strengthOfOpponents,
  }];
}

function getLatestRatingSnapshot(player) {
  const history = getPlayerRatingHistory(player);
  return history.length ? history[history.length - 1] : null;
}

// --- Major sections: collapse state, table of contents, fragment links -------
//
// The dashboard is five or six full-width sections deep, and the ones at the
// bottom (Rating Distribution, Top Duos) were effectively undiscoverable — you
// had to already know they were there to scroll that far. Each section now has
// a stable id, a heading that collapses it, and an entry in a sticky table of
// contents. Collapsing is what makes the whole page reachable without paging
// through the Player Leaderboard.
//
// Sections are read out of the DOM rather than listed here: a new
// <section class="msec"> with an id and a `.sec-name` heading gets a contents
// entry and a collapse toggle by existing.

// Both views have sections and a strip of their own now, so everything below
// works against whichever one is on screen rather than against the dashboard.
// A hidden view keeps its markup, and a section in it measures zero and has no
// place on the page — reading it would put the wrong chip in the wrong strip.
function activeView() {
  return elements.mainView.hidden ? elements.teamView : elements.mainView;
}

// The dashboard's strip is in the page's markup and cached at boot; the team
// page's is rebuilt with the rest of #teamview on every render, so it has to be
// looked up each time. Null while a team page has yet to render one.
function activeToc() {
  if (elements.mainView.hidden) return elements.teamView.querySelector('.section-toc');
  return elements.sectionToc;
}

function getSections() {
  return [...activeView().querySelectorAll('section.msec')];
}

function sectionLabel(section) {
  const name = section.querySelector('.sec-name');
  return (name && name.textContent.trim()) || section.id;
}

function isSectionCollapsed(section) {
  return collapsedSectionIds().includes(section.id);
}

function applySectionState(section) {
  const collapsed = isSectionCollapsed(section);
  const toggle = section.querySelector('.sec-toggle');
  const body = section.querySelector('.msec-body');
  section.classList.toggle('collapsed', collapsed);
  if (toggle) toggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
  if (body) body.hidden = collapsed;
}

function setSectionCollapsed(section, collapsed) {
  const ids = new Set(collapsedSectionIds());
  if (collapsed) {
    ids.add(section.id);
  } else {
    ids.delete(section.id);
  }
  writePrefs({ collapsed: [...ids] });
  applySectionState(section);
  renderSectionToc();
  // The bulk button's label changes width, which can change how the strip
  // wraps; and a body that was hidden a moment ago could not be measured for
  // overflow, so its table needs re-measuring now that it is on screen.
  refreshStickyLayout();
}

// The contents strip. A collapsed section still gets an entry — marked as such,
// because a link that silently opens what it points at is friendlier than one
// that vanishes when you put the section away.
function renderSectionToc() {
  const toc = activeToc();
  if (!toc) return;
  const sections = getSections().filter((section) => !section.hidden);
  if (!sections.length) {
    toc.hidden = true;
    toc.innerHTML = '';
    return;
  }
  const links = sections.map((section) => {
    const collapsed = isSectionCollapsed(section);
    const className = collapsed ? ' class="toc-collapsed"' : '';
    const title = collapsed ? ' title="Collapsed — opens when you jump to it"' : '';
    return `<a href="#${section.id}"${className}${title}>${escapeHtml(sectionLabel(section))}</a>`;
  }).join('');
  const anyExpanded = sections.some((section) => !isSectionCollapsed(section));
  const bulkAction = anyExpanded ? 'collapse' : 'expand';
  const bulkLabel = anyExpanded ? 'Collapse all' : 'Expand all';
  // The strip is sticky, so it is also the way back up — the header, the
  // division selector and the summary all live above the first section and have
  // no entry of their own.
  toc.innerHTML =
    '<button type="button" class="toc-top" data-toc-top="1" title="Back to the top of the page">↑ Top</button>' +
    `${links}` +
    `<button type="button" class="toc-bulk" data-bulk="${bulkAction}">${bulkLabel}</button>`;
  toc.hidden = false;
  updateCurrentSection();
}

// Back to the header, and to a URL with no fragment left in it — otherwise a
// reload or a shared link would drop straight back to the section just left.
function scrollToPageTop() {
  const url = new URL(window.location.href);
  if (url.hash) {
    url.hash = '';
    history.replaceState(null, '', url.toString());
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --toc-height carries the strip's measured height to the stylesheet, which uses
// it for scroll-margin and for anything else sticky at the top of the viewport.
// Measured rather than assumed: the strip wraps to two rows on a narrow screen,
// and the two views' strips are different heights — a team page's has fewer
// entries, so it wraps at a narrower width than the dashboard's.
// The contents strip's height, kept so the scroll handler has it without
// re-measuring. Each section's heading height goes onto the section as a custom
// property instead, because it is the stylesheet that needs that one.
const stickyOffsets = { toc: 0 };

// The gap a fragment link leaves between the strip and the section it lands on.
// Published to the stylesheet, which spends it as scroll-margin, so that this
// one number is also the one the scroll spy allows for below — see
// updateCurrentSection. The stylesheet repeats it as a fallback for the moment
// before this runs.
const SECTION_SCROLL_GAP = 10;

function syncStickyOffset() {
  const toc = activeToc();
  const height = toc && !toc.hidden
    ? Math.round(toc.getBoundingClientRect().height)
    : 0;
  stickyOffsets.toc = height;
  document.documentElement.style.setProperty('--toc-height', `${height}px`);
  document.documentElement.style.setProperty('--section-scroll-gap', `${SECTION_SCROLL_GAP}px`);
}

// How far down the viewport the sticky layer reaches. The contents strip is all
// of it: section headings used to stick below it too, and on a phone that cost
// four wrapped lines of heading before any content — a fifth of the screen, to
// say something the strip can say by highlighting one chip.
function stickyCeiling() {
  return stickyOffsets.toc;
}

// Which section the reader is in: the last one whose top has passed under the
// strip. Marked in the contents strip, which is now the only thing that says so.
//
// The ceiling has to reach past the scroll gap, not just the strip. Clicking a
// chip parks that section's top SECTION_SCROLL_GAP below the strip — that is what
// the scroll-margin is for — so a ceiling measured at the strip alone left the
// section you had just jumped to sitting ten pixels short of being "reached", and
// the chip stayed unmarked until the reader nudged the page down. The extra 2px
// covers subpixel rounding between the measured strip height and where the
// browser actually settles the scroll.
function updateCurrentSection() {
  const toc = activeToc();
  if (!toc) return;
  const sections = getSections().filter((section) => !section.hidden);
  if (!sections.length) return;
  const ceiling = stickyCeiling() + SECTION_SCROLL_GAP + 2;
  let current = sections[0];
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= ceiling) current = section;
  });

  let currentLink = null;
  toc.querySelectorAll('a[href^="#"]').forEach((link) => {
    const on = link.getAttribute('href') === `#${current.id}`;
    link.classList.toggle('toc-current', on);
    if (on) {
      link.setAttribute('aria-current', 'true');
      currentLink = link;
    } else {
      link.removeAttribute('aria-current');
    }
  });
  keepChipInView(currentLink);
}

// On a phone the strip is one row that scrolls sideways, so the chip it is
// marking can be off the end of it. Nudged into view by scrolling the strip
// itself — never scrollIntoView, which would drag the page as well.
function keepChipInView(link) {
  if (!link) return;
  const strip = activeToc();
  if (!strip || strip.scrollWidth <= strip.clientWidth + 1) return;
  const stripBox = strip.getBoundingClientRect();
  const linkBox = link.getBoundingClientRect();
  if (linkBox.left < stripBox.left + 8) {
    strip.scrollLeft -= (stripBox.left + 8) - linkBox.left;
  } else if (linkBox.right > stripBox.right - 8) {
    strip.scrollLeft += linkBox.right - (stripBox.right - 8);
  }
}

// A table only needs a horizontal scroll container when it is actually wider
// than the page. While it has one, that container — not the viewport — is what
// `position: sticky` inside it resolves against, so a sticky column header can
// only stick to a box that never scrolls vertically, i.e. not at all. Measuring
// which wrappers really overflow and unlatching the rest is what lets their
// headers stick under the contents strip, and it beats guessing a breakpoint:
// whether the Player Leaderboard overflows depends on the window, the font and
// how many columns the division has.
function syncScrollWrappers() {
  // Only the view on screen: a hidden one measures zero and would be filed as
  // fitting, so both views get re-measured as they are shown.
  const host = elements.mainView.hidden ? elements.teamView : elements.mainView;
  // Every wrapper measured before any class is written, for the same reason as
  // in measureMirroredHeaders: a write between two reads makes the second read
  // lay the page out again.
  const readings = [...host.querySelectorAll('.scroll, .grid-wrap')].map((wrapper) => {
    // Measured as it stands. scrollWidth reports overflowing content whether or
    // not the wrapper is currently clipping, so the class never has to come off
    // to take a reading — and it must not, because dropping a wrapper's overflow
    // dismantles its scroll container and discards its scrollLeft. A table that
    // is scrolling keeps the class it already has, so a resize, a sort, a
    // collapse or a keystroke in the search box leaves the reader's column
    // alone. The extra pixel absorbs sub-pixel table widths.
    return { wrapper, fits: wrapper.scrollWidth <= wrapper.clientWidth + 1 };
  });
  readings.forEach(({ wrapper, fits }) => wrapper.classList.toggle('scroll-fits', fits));
}

// --- Mirrored column headers ------------------------------------------------
//
// A wrapper that has to scroll sideways is a scroll container, and a scroll
// container is what `position: sticky` inside it resolves against — so its own
// column header can never stick to the viewport, whatever offset it is given.
// The alternative was to cap the wrapper's height so it scrolled vertically too
// and the header had something to stick to, which works and is horrible: a box
// scrolling in two directions inside a page scrolling in one.
//
// So the header is mirrored instead. A fixed copy is drawn at the sticky
// ceiling while the real one is above it, with the real column widths copied
// cell by cell and its scrollLeft slaved to the wrapper's. The page keeps one
// scrollbar and the table keeps its full height.
//
// Only .scroll wrappers, which hold one table each. The head-to-head grid can
// render several tables into one wrapper and carries a left-sticking row band of
// its own; mirroring that is a bigger job than the header is worth, so a grid
// too wide to fit keeps its header in flow, as it always did.
const mirroredHeaders = [];
let mirrorHost = null;
let scrollFrame = 0;

function getMirrorHost() {
  if (!mirrorHost) {
    mirrorHost = document.createElement('div');
    mirrorHost.className = 'float-heads';
    document.body.appendChild(mirrorHost);
  }
  return mirrorHost;
}

function clearMirroredHeaders() {
  mirroredHeaders.forEach((mirror) => {
    mirror.wrapper.removeEventListener('scroll', onScrollFrame);
    mirror.box.remove();
  });
  mirroredHeaders.length = 0;
}

// Replays a click on the mirror onto the real header cell in the same column, so
// whatever delegated handler owns that table — sorting the leaderboard, sorting
// a roster — sees the click it expects. The mirror is a copy, not a control.
function forwardMirrorClick(mirror, event) {
  const cell = event.target.closest('th');
  if (!cell) return;
  const index = [...mirror.row.children].indexOf(cell);
  const original = mirror.sourceRow.children[index];
  if (original) original.click();
}

// Every table that needs a mirror: one per latched wrapper, except the
// head-to-head grid, where a wrapper holds a table per pod section and each
// needs its own. Keying on tables rather than wrappers is what lets the grid in
// — two tables in one wrapper can never both be crossing the ceiling, so at
// most one of their mirrors is ever showing.
function mirrorTargets() {
  const host = elements.mainView.hidden ? elements.teamView : elements.mainView;
  return [...host.querySelectorAll('.scroll:not(.scroll-fits), .grid-wrap:not(.scroll-fits)')]
    .flatMap((wrapper) => [...wrapper.querySelectorAll('table')]
      .map((table) => ({ wrapper, table })));
}

function buildMirroredHeader({ wrapper, table }) {
  const sourceRow = table.querySelector('thead tr');
  if (!sourceRow || !sourceRow.children.length) return;

  const box = document.createElement('div');
  box.className = 'float-head';
  box.hidden = true;
  // A copy, not a second header: a screen reader should walk the real one once,
  // not two identical column-header rows. tabindex="-1" below keeps the copy out
  // of the tab order; this keeps it out of the accessibility tree.
  box.setAttribute('aria-hidden', 'true');
  // The grid's header cells are styled through `.grid-wrap th` descendant
  // selectors — padding, border spacing, the row band's sticky left, and a
  // phone's narrower version of all three. Reproducing those for the mirror
  // would be a second copy to keep in step, so the mirror gets a `.grid-wrap` of
  // its own to sit inside instead. On an inner element rather than on the box:
  // that class also carries `overflow: visible`, and the box's own overflow is
  // what both its scrollLeft and the sticky row band depend on.
  let mount = box;
  if (wrapper.classList.contains('grid-wrap')) {
    const inner = document.createElement('div');
    inner.className = 'grid-wrap';
    box.appendChild(inner);
    mount = inner;
  }

  const mirrorTable = document.createElement('table');
  // The same classes, so the same CSS reaches the copied cells.
  mirrorTable.className = table.className;
  const head = document.createElement('thead');
  const row = sourceRow.cloneNode(true);
  // No duplicate ids, and no second set of tab stops: a keyboard user reaches
  // the real header, which is the one that owns the behaviour.
  row.removeAttribute('id');
  row.querySelectorAll('[id]').forEach((node) => node.removeAttribute('id'));
  row.querySelectorAll('[tabindex]').forEach((node) => node.setAttribute('tabindex', '-1'));
  head.appendChild(row);
  mirrorTable.appendChild(head);
  mount.appendChild(mirrorTable);
  getMirrorHost().appendChild(box);

  const mirror = { wrapper, table, sourceRow, box, mirrorTable, row, syncing: false };
  box.addEventListener('click', (event) => forwardMirrorClick(mirror, event));
  wrapper.addEventListener('scroll', onScrollFrame, { passive: true });
  // The mirror scrolls the table, not just the other way round. Without this the
  // only handle on a table's horizontal scroll is the scrollbar at the very
  // bottom of it — a thousand pixels below the columns you are trying to reach —
  // so the header you are looking at is made the handle. The guard is against
  // the two nudging each other back and forth.
  box.addEventListener('scroll', () => {
    if (mirror.syncing) return;
    mirror.syncing = true;
    wrapper.scrollLeft = box.scrollLeft;
    mirror.syncing = false;
  }, { passive: true });
  mirroredHeaders.push(mirror);
}

// The signature of what is currently mirrored: which wrappers, and the markup of
// each header row. A filter or a re-sort replaces the table under the wrapper, so
// the mirror has to be rebuilt when the header's own markup changes — a sort
// moves the `sorted` class. Typing in the search box does not touch it, and
// `render` runs on every keystroke, so the difference is worth checking: a
// rebuild clones and re-measures, and this only re-measures.
function mirrorSignature(targets) {
  return targets.map(({ wrapper, table }, index) => {
    const sourceRow = table.querySelector('thead tr');
    return `${wrapper.id}/${index} ${sourceRow ? sourceRow.innerHTML : ''}`;
  }).join('|');
}

let mirroredSignature = null;

function rebuildMirroredHeaders() {
  const targets = mirrorTargets();
  const signature = mirrorSignature(targets);
  if (signature === mirroredSignature && mirroredHeaders.length === targets.length) {
    measureMirroredHeaders();
    return;
  }
  clearMirroredHeaders();
  targets.forEach(buildMirroredHeader);
  mirroredSignature = signature;
  measureMirroredHeaders();
}

// Widths and the box's own geometry, which change with a render or a resize but
// not with a scroll. Kept apart from placement so a scroll frame does no more
// layout reading than it has to.
function measureMirroredHeaders() {
  // Every mirror's source read before any mirror is written — across mirrors,
  // not just within one. The mirrors are copies, so writing one changes nothing
  // the next one reads, but the browser cannot know that: interleaving them made
  // each read flush the layout the previous write invalidated, a layout of the
  // whole page per table where one would do.
  const readings = mirroredHeaders.map(({ wrapper, sourceRow, table }) => ({
    wrapperRect: wrapper.getBoundingClientRect(),
    clientLeft: wrapper.clientLeft,
    clientWidth: wrapper.clientWidth,
    // ceil, not round: the header's bottom border lives inside the row's height,
    // and the box clips, so half a pixel short of it shaves the border off.
    headHeight: Math.ceil(sourceRow.getBoundingClientRect().height),
    widths: [...sourceRow.children].map((cell) => cell.getBoundingClientRect().width),
    tableWidth: table.getBoundingClientRect().width,
  }));
  mirroredHeaders.forEach((mirror, mirrorIndex) => {
    const { box, mirrorTable, row } = mirror;
    const { wrapperRect, clientLeft, clientWidth, headHeight, widths, tableWidth } = readings[mirrorIndex];
    mirror.headHeight = headHeight;
    // The wrapper's content box, not its border box. The wrapper is a .panel with
    // a 1px border, so the table starts a pixel inside the rect — mirroring the
    // border box puts every column a pixel left of the real one and lets the
    // mirror overhang the panel edge.
    box.style.left = `${Math.round(wrapperRect.left + clientLeft)}px`;
    box.style.width = `${clientWidth}px`;
    // No height: the box wraps the mirror table, which reproduces the real
    // table's top edge — including the border-spacing above and below the header
    // row that the grid has and the other tables don't. Pinning the box to the
    // header row's own height instead clipped the grid's cells against that
    // spacing and let a strip of the rows beneath show through above them.

    // Every source width was read above, before any mirror width is written.
    // Interleaving them makes each read flush the layout the previous write
    // invalidated — sixteen forced layouts on the leaderboard rather than one.
    [...row.children].forEach((cell, index) => {
      if (index >= widths.length) return;
      const width = `${widths[index]}px`;
      cell.style.width = width;
      cell.style.minWidth = width;
      cell.style.maxWidth = width;
    });
    // The real table's own width, which under table-layout: fixed leaves the
    // browser to account for whatever sits between the columns. Not the sum of
    // them: the grid is border-collapse: separate with border-spacing, so its
    // columns fall short of the table by every gap between them, and the
    // difference would be redistributed across the columns as misalignment. An
    // explicit width is also what beats the `table { width: 100% }` that would
    // otherwise squeeze the mirror into the width of its box.
    mirrorTable.style.width = `${tableWidth}px`;
  });
  placeMirroredHeaders();
}

// Shown only while the real header has passed above the ceiling and the table
// has not yet scrolled clear of it — outside that window there is nothing to
// mirror and a floating bar would be a lie.
//
// Runs on every scroll frame, so every table is read before any box is written:
// showing or moving one box between two reads would make the second read lay
// the page out again, once per table per frame.
function placeMirroredHeaders() {
  const ceiling = stickyCeiling();
  const readings = mirroredHeaders.map(({ wrapper, table }) => ({
    rect: table.getBoundingClientRect(),
    scrollLeft: wrapper.scrollLeft,
  }));
  mirroredHeaders.forEach((mirror, index) => {
    const { box } = mirror;
    const { rect, scrollLeft } = readings[index];
    const headHeight = mirror.headHeight || 0;
    const show = rect.top < ceiling && rect.bottom > ceiling + headHeight;
    box.hidden = !show;
    if (!show) return;
    box.style.top = `${ceiling}px`;
    // Not while the mirror is the one being dragged — it is already where the
    // reader put it, and writing back mid-gesture fights them for it.
    if (!mirror.syncing) box.scrollLeft = scrollLeft;
  });
}

// Everything that has to answer to a scroll, in one frame: which section the
// strip should be marking, and where the mirrored headers sit. Coalesced,
// because a scroll fires far faster than a frame.
function onScrollFrame() {
  if (scrollFrame) return;
  scrollFrame = window.requestAnimationFrame(() => {
    scrollFrame = 0;
    updateCurrentSection();
    placeMirroredHeaders();
  });
}

// Set while initialize renders the dashboard section by section. Each of those
// renders calls refreshStickyLayout, and each call forces a layout of the whole
// page so far — on a large division that was half a dozen layouts of a page
// growing towards fifty thousand nodes, for measurements only the last one kept.
// Held, a call just notes that one is owed, and initialize pays it once.
let stickyLayoutHeld = false;
let stickyLayoutOwed = false;

// Everything the sticky layers measure, in one call. Cheap, and called after
// anything that changes what is on the page or how wide it is — the two view
// toggles, a filter, a collapse, a route change, a window resize.
function refreshStickyLayout() {
  if (stickyLayoutHeld) {
    stickyLayoutOwed = true;
    return;
  }
  stickyLayoutOwed = false;
  syncStickyOffset();
  syncScrollWrappers();
  rebuildMirroredHeaders();
}

// Watches whichever strip is on screen for a change in height, which is how a
// strip that rewraps to a second row gets --toc-height updated without a resize
// event to prompt it. One observer, re-pointed: a team page builds a new strip
// on every render, and observing each of them would leave a growing pile of
// subscriptions to elements that no longer exist.
let tocObserver = null;

function observeToc() {
  if (typeof window.ResizeObserver !== 'function') return;
  const toc = activeToc();
  if (!toc) return;
  // An observer reports every element once as soon as it starts watching it,
  // and that first report is of the height the view that just re-pointed it has
  // already measured. Only a height the page has not seen yet is worth the
  // re-measure, which on a large division is a layout of the whole page.
  if (!tocObserver) {
    tocObserver = new window.ResizeObserver((entries) => {
      const box = entries[entries.length - 1].borderBoxSize?.[0];
      if (box && Math.round(box.blockSize) === stickyOffsets.toc) return;
      refreshStickyLayout();
    });
  }
  tocObserver.disconnect();
  tocObserver.observe(toc);
}

function applyAllSectionStates() {
  getSections().forEach(applySectionState);
  renderSectionToc();
  refreshStickyLayout();
}

function handleSectionToggleClick(event) {
  const toggle = event.target.closest('.sec-toggle');
  if (!toggle) return;
  const section = toggle.closest('section.msec');
  if (!section) return;
  setSectionCollapsed(section, !isSectionCollapsed(section));
}

function handleTocClick(event) {
  if (event.target.closest('.toc-top')) {
    scrollToPageTop();
    return;
  }
  const button = event.target.closest('.toc-bulk');
  if (!button) return;
  const collapse = button.dataset.bulk === 'collapse';
  // Only the sections in the view this strip belongs to. The stored list spans
  // both views, so replacing it wholesale would let "Collapse all" on a team
  // page silently discard the reader's choices on the dashboard, and vice versa.
  const ids = new Set(collapsedSectionIds());
  getSections()
    .filter((section) => !section.hidden)
    .forEach((section) => (collapse ? ids.add(section.id) : ids.delete(section.id)));
  writePrefs({ collapsed: [...ids] });
  applyAllSectionStates();
}

// A fragment link has to open whatever it points into before anything can
// scroll to it: a collapsed section body and a closed <details> are both
// display:none and have no position on the page. Applies to the contents strip,
// to "how the Rating works ↑" (which sits in a section of its own and points
// into the Player Leaderboard), and to a head-to-head cell landing on a match
// block inside a team page.
function revealFragmentTarget(id) {
  const target = id ? document.getElementById(id) : null;
  if (!target) return null;
  // Both views keep their markup while hidden, so getElementById still finds a
  // match block on a team page you have already left. It has no position to
  // scroll to and no business being marked as where you arrived.
  const owningView = target.closest('#mainview, #teamview');
  if (owningView && owningView.hidden) return null;
  const section = target.closest('section.msec');
  if (section) {
    // Both views have sections, so the question is which view this one is in:
    // a #team-roster arriving on a dashboard URL, or a #top-duos arriving on a
    // team-page one, points at something not on screen. Refusing it matters more
    // than it looks — expanding a section is a write to the stored preferences,
    // and a stale fragment must not quietly undo the reader's collapse choice
    // for a section they can't even see.
    const sectionView = section.closest('#mainview, #teamview') || elements.mainView;
    if (section.hidden || sectionView.hidden) return null;
    if (isSectionCollapsed(section)) setSectionCollapsed(section, false);
  }
  let details = target.tagName === 'DETAILS' ? target : target.closest('details');
  while (details) {
    details.open = true;
    details = details.parentElement ? details.parentElement.closest('details') : null;
  }
  // A match block's own game-by-game, one level down rather than up. Arriving
  // from a head-to-head cell you already read the score off the cell — the
  // games are what you came for, so the block opens as well as scrolls.
  if (target.classList.contains('wk-block')) {
    const gameLog = target.querySelector('details');
    if (gameLog) gameLog.open = true;
  }
  return target;
}

function navigateToFragment(id, { updateHash = true, smooth = true } = {}) {
  const target = revealFragmentTarget(id);
  if (!target) return false;
  if (updateHash) {
    const url = new URL(window.location.href);
    url.hash = `#${id}`;
    // replaceState, not pushState: jumping around the contents of one page
    // shouldn't fill the back button with stops on the way.
    history.replaceState(null, '', url.toString());
  }
  target.scrollIntoView({ block: 'start', behavior: smooth ? 'smooth' : 'auto' });
  // A section heading is its own landmark; a match block deep inside a team page
  // needs saying which one of a dozen identical-looking blocks you arrived at.
  if (!target.classList.contains('msec')) {
    target.classList.add('fragment-flash');
    window.setTimeout(() => target.classList.remove('fragment-flash'), 1800);
  }
  return true;
}

function handleFragmentLinkClick(event) {
  if (!isPlainClick(event)) return;
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  const raw = link.getAttribute('href').slice(1);
  if (!raw) return;
  let id = raw;
  try {
    id = decodeURIComponent(raw);
  } catch {
    // A literal '%' in a fragment is not an escape sequence — use it as written.
  }
  if (navigateToFragment(id)) event.preventDefault();
}

// The fragment a page was opened with, applied once its content exists. The
// browser can't do this itself: nothing on a dashboard page is in the document
// when it parses the URL.
function applyLocationFragment({ smooth = false } = {}) {
  const raw = window.location.hash.slice(1);
  if (!raw) return;
  let id = raw;
  try {
    id = decodeURIComponent(raw);
  } catch {
    // See handleFragmentLinkClick.
  }
  navigateToFragment(id, { updateHash: false, smooth });
}

// Where this page is: which league, which season. bootstrap.js sets it, and the
// catalog (cpl/compiled/catalog.js) is what everything else about the other
// leagues and seasons is read from.
//
// The dataset carries its own season too (DATA.meta.seasonSlug), and it is the
// fallback here: a data file that has been saved or linked from elsewhere still
// knows which season it is even if bootstrap.js never ran.
function currentPage() {
  const page = window.CPL_PAGE || {};
  return {
    league: page.league || (DATA.meta.leagueType === 'travel' ? 'travel' : 'local'),
    season: page.season || DATA.meta.seasonSlug || '',
  };
}

// Every division the reader might jump to from here, grouped by season across
// both leagues — CPLShared.seasonsInPlay, the same grouping /cpl/'s own picker
// uses. This used to be two controls: a Division selector that spanned leagues
// but stayed inside one season, and a separate Season selector beside it for
// switching within the current league alone. The two disagreed about what
// "season" meant — picking the other league in Division could silently land
// on a season Season still claimed you were on, because Division borrowed that
// league's *current* season under the covers rather than answering to the
// Season control next to it. One control removes the disagreement, and reads
// the same way the picker on /cpl/ already does.
//
// Current and upcoming seasons, matching /cpl/'s picker — archived browsing is what
// /cpl/archive/ is for. The one exception is the page you are actually on: if
// it is itself an archived season, that season is added back as its own group
// so the control still shows where you are and still lets you switch divisions
// within it, rather than offering nothing that matches the page you're on.
function divisionSelectorGroups() {
  const { league: currentLeague, season: currentSeasonSlug } = currentPage();
  // Upcoming seasons follow the live ones, as on /cpl/.
  const groups = [
    ...CPLShared.seasonsInPlay('current'),
    ...(CPLShared.upcomingSeasonGroups ? CPLShared.upcomingSeasonGroups() : []),
  ];

  const alreadyListed = groups.some((group) => (
    group.slug === currentSeasonSlug && group.entries.some((entry) => entry.key === currentLeague)
  ));
  if (!alreadyListed) {
    const season = CPLShared.catalogSeason(currentLeague, currentSeasonSlug);
    if (season && season.divisions.length) {
      const league = CPLShared.catalogLeague(currentLeague);
      groups.push({
        slug: season.slug,
        // Marked the same way the old Season selector marked one, so the
        // reason this dashboard stopped updating is legible from the control
        // that got you here.
        label: `${season.label} (${season.status === 'upcoming' ? 'upcoming' : 'archived'})`,
        entries: [{ key: currentLeague, label: league ? league.label : currentLeague, season }],
      });
    }
  }

  if (groups.length) return groups;

  // The catalog failed to load, or holds nothing at all. DIVISIONS is set by
  // bootstrap-runtime.js from the same catalog, so it is usually empty in
  // exactly this case too — but when it is not, this league's own divisions
  // are worth more than an empty selector.
  return DIVISIONS.length
    ? [{
      slug: currentSeasonSlug,
      label: 'Divisions',
      entries: [{
        key: currentLeague, label: '', season: { slug: currentSeasonSlug, divisions: DIVISIONS },
      }],
    }]
    : [];
}

function renderDivisionSelector() {
  const currentSlug = getCurrentDivision()?.slug || '';
  const { league: currentLeague, season: currentSeasonSlug } = currentPage();
  const groups = divisionSelectorGroups();
  if (!groups.length) return;

  // A single group needs no heading — grouping one season's divisions under its
  // own label repeats what the whole menu already says. More than one is the
  // case the grouping exists for: it's what turns a Fall 2026 (Cross Club) →
  // Summer 2026 (Local) switch, or a trip back to an archived season, into one
  // click instead of a detour through /cpl/.
  const optionsFor = (group) => group.entries.map((entry) => (
    entry.season.divisions.map((division) => {
      const isCurrent = entry.key === currentLeague
        && entry.season.slug === currentSeasonSlug
        && division.slug === currentSlug;
      const href = CPLShared.divisionHref(entry.key, entry.season.slug, division.slug, '../../');
      const label = CPLShared.divisionOptionLabel(entry.key, division);
      return `<option value="${escapeHtml(href)}"${isCurrent ? ' selected' : ''}>${escapeHtml(label)}</option>`;
    }).join('')
  )).join('');

  elements.divisionSelect.innerHTML = groups.length > 1
    ? groups.map((group) => (
        `<optgroup label="${escapeHtml(group.label)}">${optionsFor(group)}</optgroup>`
      )).join('')
    : optionsFor(groups[0]);

  // The option value is the full path to the target dashboard (see
  // CPLShared.divisionHref) — the same thing /cpl/'s own picker and the archive
  // page's division links already navigate with — so there is no ?team=/
  // ?player= to strip and no path-rewriting of this page's own URL to get
  // right: it is a fresh relative link, resolved by the browser the same way
  // any other relative link on the page would be, file:// preview included.
  elements.divisionSelect.addEventListener('change', () => {
    if (elements.divisionSelect.value) window.location.href = elements.divisionSelect.value;
  });
}

// Shared by renderHeader (initial load) and showMainView (returning from a
// team page) so the division-level <title> is computed the same way in both
// places. The player modal deliberately never touches document.title — see
// showPlayerModal/closeModal.
function divisionTitleSubject() {
  const currentDivision = getCurrentDivision();
  const isTravel = DATA.meta.leagueType === 'travel';
  const clubName = DATA.meta.clubName || currentDivision?.clubName || '';
  const divisionName = DATA.meta.divisionName || currentDivision?.divisionName || '';
  return isTravel
    ? ['Cross Club League', divisionName].filter(Boolean).join(' ')
    : [clubName, divisionName].filter(Boolean).join(' ');
}

function applyDivisionTitle() {
  const titleSubject = divisionTitleSubject();
  document.title = titleSubject ? `${titleSubject} Standings` : 'League Standings';
}

function renderHeader() {
  const currentDivision = getCurrentDivision();
  const isTravel = DATA.meta.leagueType === 'travel';
  const clubName = DATA.meta.clubName || currentDivision?.clubName || '';
  const divisionName = DATA.meta.divisionName || currentDivision?.divisionName || '';
  const titlePrefix = divisionName ? `${divisionName} ` : '';
  const typicalDay = DATA.meta.typicalDay || null;
  if (isTravel) {
    const regionName = DATA.meta.regionName || 'Philadelphia';
    elements.kicker.textContent = typicalDay
      ? `Cross Club League • ${regionName} • ${typicalDay}`
      : `Cross Club League • ${regionName}`;
  } else {
    if (!clubName) {
      throw new Error('Missing clubName for current CPL dataset.');
    }
    elements.kicker.textContent = typicalDay ? `${clubName} • ${typicalDay}` : clubName;
  }
  elements.title.textContent = `${titlePrefix}Standings & Player Stats`;
  if (elements.lineupLink) elements.lineupLink.href = lineupLabHref();
  renderDivisionFavoriteButton();

  // One HTML file serves every division in its league, so the <title> in it can
  // only ever be right for one of them — it read "Bounce Pickleball" on
  // Flemington, Robbinsville and Chantilly alike, in the tab and in every share
  // preview. The division is only known once its dataset has loaded, so this is
  // the earliest the real name can be set.
  applyDivisionTitle();
}

function renderSummary() {
  const currentSlug = DATA.meta.divisionSlug || getCurrentDivision()?.slug || '';
  const isTravel = DATA.meta.leagueType === 'travel';
  const leagueLabel = isTravel ? 'Cross Club League API' : 'Local League API';
  // Provisional results count toward everything on the page; the note says how
  // many of the totals rest on results the league hasn't confirmed yet.
  const provisionalCount = DATA.meta.provisionalMatches || 0;
  const provisionalNote = provisionalCount
    ? ` (${provisionalCount} provisional)`
    : '';
  // No fallback here printed the literal "as of undefined" to readers whenever a
  // shard predated meta.asOf. formatDataAge owns every degenerate case, including
  // the date-only stamps older shards carry.
  //
  // An archived season says so instead of reporting an age. "updated 47d ago" is
  // true of a frozen season and still misleads: it reads as a page that has
  // fallen behind and will catch up, when in fact these are the final numbers
  // and nothing will ever move them again.
  const isArchived = DATA.meta.seasonStatus === 'archived';
  const age = formatDataAge(DATA.meta.asOf);
  const freshness = isArchived
    ? {
      text: `final${DATA.meta.seasonLabel ? ` • ${DATA.meta.seasonLabel}` : ''}`,
      title: age.title || '',
      className: 'asof archived',
    }
    : { text: age.text, title: age.title, className: 'asof' };
  elements.subhead.innerHTML =
    escapeHtml(`${DATA.meta.matchesPlayed} matches played${provisionalNote} (Weeks ${DATA.meta.weeks}) • ` +
      `${DATA.meta.totalPlayers} players • `) +
    `<span class="${freshness.className}"${freshness.title ? ` title="${escapeHtml(freshness.title)}"` : ''}>${escapeHtml(freshness.text)}</span>`;
  elements.footer.textContent =
    // "Live from" invited the reading that this page reflects the league right
    // now. It is a static snapshot the bot recompiles every six hours.
    `Compiled from the ${leagueLabel} • division ${currentSlug} • Weeks ${DATA.meta.weeks}, ` +
    `${DATA.meta.matchesPlayed} completed matches${provisionalNote}. ` +
    (provisionalCount
      ? `Provisional matches are ones the league has not officially closed out, ` +
        `scored from posted lineups; they count toward standings, records and ` +
        `ratings, and are labelled wherever they appear. `
      : '') +
    `"PF/PA" are the league's recorded ` +
    `points for/against; +/- is their difference. Win% = game wins ÷ games played. ` +
    `Rating is a ridge-regularized adjusted plus-minus: each player's net points per ` +
    `game above an average player, controlling for partner and opponent strength. The ` +
    `"Conf" column shows how much of each rating is backed by real game evidence ` +
    `(0–100%) — early-season ratings are low-confidence and will shift as more ` +
    `games are played.` +
    (ratingStartSources() ? ` Ratings this season started from ${ratingStartSources()} rather than from average.` : '');
  renderRatingStartNote();

  // The bootstrap sets this when neither the division's DUPR shard nor the
  // league-wide table loaded. Without a note, an entire division reads as though
  // nobody in it has a DUPR rating — a wrong claim about real people, made by an
  // empty column.
  if (window.CPL_DUPR_UNAVAILABLE) {
    elements.footer.textContent += ' The DUPR table did not load on this visit, ' +
      'so the DUPR column is blank for everyone — reload to try again.';
  }
}

// The label for a schedule section — the set of teams that actually play each
// other, which is what the head-to-head grids are split by. A section borrows the
// league's pod names, joined when it spans more than one, and stays numbered when
// the league published none.
function podLabel(pod) {
  const names = DATA.meta && DATA.meta.podNames;
  const name = names && names[pod - 1];
  return name || `Pod ${pod}`;
}

// The league's own pod for a team ("Southeast"), shown as a tag. Suppressed when
// the heading the card sits under already names it, so the label isn't rendered
// twice.
function reportedPodTag(team, groupLabel) {
  const reported = team && team.reportedPod;
  if (!reported || reported === groupLabel) return '';
  return `<span class="tag pod-tag">${escapeHtml(reported)}</span>`;
}

// A schedule row against a team from another pod otherwise reads like any other
// week, so it names the opponent's pod. Only reported pods compare cleanly —
// schedule sections can span several of them, which is the cross-pod case itself.
function crossPodTag(teamName, opponentName) {
  const teams = DATA.teams || [];
  const ours = teams.find((team) => team.name === teamName);
  const theirs = teams.find((team) => team.name === opponentName);
  const ourPod = ours && ours.reportedPod;
  const theirPod = theirs && theirs.reportedPod;
  if (!ourPod || !theirPod || ourPod === theirPod) return '';
  return ` • <span class="tag cross-pod-tag">Pod: ${escapeHtml(theirPod)}</span>`;
}

function teamCard(team, rank, groupLabel) {
  return `
        <a class="tcard" href="${escapeHtml(teamHref(team.name))}" data-team="${slugify(team.name)}" style="border-top:3px solid ${getTeamColor(team.name)}">
          <div class="seed">#${rank}</div>
          <h3>${escapeHtml(team.name)}${reportedPodTag(team, groupLabel)}</h3>
          <div class="rec">${team.w}–${team.l} <small>match${pluralize(team.w + team.l, '', 'es')}</small></div>
          <div class="pts">Games <b class="txt-strong">${formatRecordWithPct(team.gw, team.gl)}</b></div>
          <div class="pts">PF ${team.pf} • PA ${team.pa} • <span class="d">${formatDiffSpan(team.diff)}</span></div>
          <div class="go">View team →</div>
        </a>
      `;
}

// The groups the cards are split into, and the groups a team is ranked within
// wherever the page states a rank. The rule lives in shared.js, because the
// pipeline ranks by it too — see displayPodGroups there for why the cards go by
// the league's pods while the head-to-head grids keep the schedule sections.
function cardPodGroups() {
  return displayPodGroups(DATA.teams, DATA.meta || {});
}

// The group a single team's card sits in, for the pages that state its rank
// within it. Falls back to the whole division for a team the grouping missed.
function podGroupOf(team) {
  const groups = cardPodGroups();
  return groups.find((group) => group.teams.some((candidate) => candidate.name === team.name))
    || { label: null, teams: DATA.teams };
}

function renderTeamCards() {
  const groups = cardPodGroups();
  // An undivided division has nothing to head, so the cards go in one grid and
  // are seeded across the whole division. Otherwise each group gets a heading
  // and is seeded within itself — DATA.teams already arrives in ranked order,
  // so filtering preserves it.
  if (groups.length === 1 && !groups[0].label) {
    elements.teams.innerHTML = groups[0].teams
      .map((team, index) => teamCard(team, index + 1, null))
      .join('');
    return;
  }
  elements.teams.innerHTML = groups
    .map(({ label, teams }) => {
      const cards = teams.map((team, index) => teamCard(team, index + 1, label)).join('');
      return `<div class="pod-section"><h3 class="pod-heading">${escapeHtml(label)}</h3><div class="tgrid">${cards}</div></div>`;
    })
    .join('');
}

// The Pod cell in the standings table. The cards group by the league's own pods
// and carry the pod name as their heading; this view is one flat division-wide
// ranking with no groups in it, so the same fact has to travel in a column. A
// schedule-section label describes nothing on screen here — and where a section
// spans several pods it reads as a combination like "Northeast / Southeast /
// Southwest", the least useful string available for a sortable column. So the
// league's own pod is the answer in both views; the section label only stands in
// where the league reported none.
function teamPodCell(team, podCount) {
  if (team.reportedPod) return escapeHtml(team.reportedPod);
  return podCount > 1 ? escapeHtml(podLabel(team.pod)) : '';
}

// The card view seeds within a pod, which is what the schedule and playoffs run
// on but leaves the division leader unstated. This view drops the pod grouping
// and ranks every team against every other, keeping the pod as a column so the
// two readings stay reconcilable. DATA.teams already arrives in division order.
function renderTeamTable() {
  const podCount = DATA.meta && DATA.meta.podCount > 1 ? DATA.meta.podCount : 1;
  const podCells = DATA.teams.map((team) => teamPodCell(team, podCount));
  // A column every team answers the same way sorts nothing and explains nothing.
  const showPod = new Set(podCells.filter(Boolean)).size > 1;
  const podHead = showPod ? '<th scope="col" class="l">Pod</th>' : '';
  const rows = DATA.teams
    .map((team, index) => {
      const podCell = showPod ? `<td class="l trow-pod">${podCells[index]}</td>` : '';
      return `
        <tr class="trow" data-team="${slugify(team.name)}">
          <td class="l trow-seed">${index + 1}</td>
          <td class="l trow-name">
            <span class="teamdot" style="background:${getTeamColor(team.name)}"></span><a class="pname" href="${escapeHtml(teamHref(team.name))}">${escapeHtml(team.name)}</a>
          </td>
          ${podCell}
          <td class="txt-strong">${team.w}–${team.l}</td>
          <td>${formatRecordWithPct(team.gw, team.gl)}</td>
          <td>${team.pf}</td>
          <td>${team.pa}</td>
          <td>${formatDiffSpan(team.diff)}</td>
        </tr>
      `;
    })
    .join('');
  elements.teams.innerHTML = `
    <div class="panel scroll stable-wrap">
      <table class="stable">
        <thead><tr>
          <th scope="col" class="l">#</th>
          <th scope="col" class="l">Team</th>
          ${podHead}
          <th scope="col">Matches</th>
          <th scope="col">Games</th>
          <th scope="col">PF</th>
          <th scope="col">PA</th>
          <th scope="col">+/−</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function renderTeams() {
  elements.teams.classList.toggle('teams-table', standingsView === 'table');
  if (standingsView === 'table') {
    renderTeamTable();
  } else {
    renderTeamCards();
  }
  // Cards and table are different widths, and only the table has a header to
  // stick.
  refreshStickyLayout();
}

function renderStandingsViewToggle() {
  elements.standingsView.querySelectorAll('button[data-view]').forEach((button) => {
    const on = button.dataset.view === standingsView;
    button.classList.toggle('on', on);
    button.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
}

function handleStandingsViewClick(event) {
  const button = event.target.closest('button[data-view]');
  if (!button || button.dataset.view === standingsView) return;
  standingsView = button.dataset.view;
  writePrefs({ standingsView });
  renderStandingsViewToggle();
  renderTeams();
}

function renderTeamFilterOptions() {
  elements.team.innerHTML = [
    '<option value="">All teams</option>',
    ...DATA.teams.map(
      (team) => `<option value="${escapeHtml(team.name)}">${escapeHtml(team.name)}</option>`,
    ),
  ].join('');
}

function renderPodFilterOptions() {
  const podCount = DATA.meta && DATA.meta.podCount > 1 ? DATA.meta.podCount : 1;
  const reported = (DATA.meta && DATA.meta.reportedPods) || null;
  // Filter on the league's own pods when it names them: that's the finer and more
  // meaningful grouping, even where it cuts across the schedule sections. Divisions
  // without reported pods fall back to filtering by section.
  const options = reported && reported.length > 1
    ? reported.map((name) => ({ value: name, label: name }))
    : Array.from({ length: podCount }, (_, i) => ({ value: String(i + 1), label: podLabel(i + 1) }));

  if (options.length <= 1) {
    elements.pod.hidden = true;
    return;
  }
  elements.pod.dataset.mode = reported && reported.length > 1 ? 'reported' : 'section';
  elements.pod.innerHTML = [
    '<option value="">All pods</option>',
    ...options.map(({ value, label }) => `<option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`),
  ].join('');
  elements.pod.hidden = false;
}

function renderTableHead() {
  elements.head.innerHTML = COLUMNS.map(({ key, label, align }) => {
    const classes = [];

    if (align === 'left') {
      classes.push('l');
    }

    if (key === sortKey) {
      classes.push('sorted');
    }

    const classAttribute = classes.length > 0 ? ` class="${classes.join(' ')}"` : '';
    const ariaSort = key === sortKey ? (sortDirection === -1 ? 'descending' : 'ascending') : 'none';
    return `<th scope="col" data-k="${key}" tabindex="0" aria-sort="${ariaSort}"${classAttribute}>${label}</th>`;
  }).join('');
}

function getSortValue(player, key) {
  switch (key) {
    case 'rating':
      return isMissing(player.rating) ? Number.NEGATIVE_INFINITY : player.rating;
    case 'conf':
      return player.confidence;
    case 'soo':
      return isMissing(player.strengthOfOpponents)
        ? Number.NEGATIVE_INFINITY
        : player.strengthOfOpponents;
    case 'sop':
      return isMissing(player.strengthOfPartners)
        ? Number.NEGATIVE_INFINITY
        : player.strengthOfPartners;
    case 'wl':
      return player.wins * 1000 - player.losses;
    case 'mixed':
      return player.mixedWins;
    case 'gender':
      return player.genderWins;
    case 'mixedWinPct':
      return player.mixedWins + player.mixedLosses
        ? player.mixedWins / (player.mixedWins + player.mixedLosses)
        : Number.NEGATIVE_INFINITY;
    case 'genderWinPct':
      return player.genderWins + player.genderLosses
        ? player.genderWins / (player.genderWins + player.genderLosses)
        : Number.NEGATIVE_INFINITY;
    case 'clutch':
      return player.clutchWins;
    case 'dupr':
      return isMissing(DUPR_RATINGS[player.playerId]?.rating) ? Number.NEGATIVE_INFINITY : DUPR_RATINGS[player.playerId].rating;
    default:
      return player[key];
  }
}

function renderPlayerName(player) {
  const captainTag = player.isCaptain ? ' <sup class="captain-tag" title="Team captain">C</sup>' : '';
  const subTag = player.outsideSub ? ' <span class="sub-tag" title="Outside sub — not a rostered team member">sub</span>' : '';
  return `<a class="pname" href="${escapeHtml(playerHref(player))}" data-player="${escapeHtml(routeKeyForPlayer(player))}">${escapeHtml(player.name)}</a>${captainTag}${subTag}`;
}

function renderTeamCell(teamName) {
  return `
    <span class="teamdot" style="background:${getTeamColor(teamName)}"></span>${escapeHtml(teamName)}
  `;
}

// Where a player's rating started this season, for a season that carries
// ratings over (DATA.meta.ratingStart; see _cpl/modules/rating-priors.js), as
// a phrase to finish a tooltip with. Empty for anyone who started at average.
function ratingStartPhrase(player) {
  if (player.ratingStart == null) return '';
  return `started the season at ${formatSignedValue(player.ratingStart, 1)}`;
}

// What a season's starting ratings came from, in words: "Fall 2026 ratings
// and DUPR", "DUPR", …
function ratingStartSources() {
  const start = DATA.meta.ratingStart;
  if (!start) return '';
  const from = start.from && start.from.label ? `${start.from.label} ratings` : '';
  return [from, start.dupr ? 'DUPR' : ''].filter(Boolean).join(' and ');
}

function renderRatingStartNote() {
  const note = document.getElementById('rating-start-note');
  if (!note) return;
  const sources = ratingStartSources();
  note.hidden = !sources;
  if (!sources) return;
  note.textContent = `This season's ratings don't start from scratch. Before their first game, each player ` +
    `starts from what was already known about them: ${sources}` +
    (DATA.meta.ratingStart.from && DATA.meta.ratingStart.dupr ? ', half each, or whichever one they have' : '') +
    (DATA.meta.ratingStart.from ? ', with last season adjusted for a move up or down a level' : '') +
    `. Anyone new to the league starts at average. Their games here take over as the season goes on, ` +
    `and Conf here is how much of a rating rests on those games rather than on where it started.`;
}

function renderRatingCell(player) {
  if (isMissing(player.rating)) {
    return EMPTY_VALUE;
  }

  const className = player.rating >= 0 ? 'pos-diff' : 'neg-diff';
  const start = ratingStartPhrase(player);
  return `
    <span class="rating ${className}" title="${player.ratingGames} games${start ? ` · ${start}` : ''}">
      ${formatSignedValue(player.rating, 1)}
    </span>
  `;
}

function renderConfidenceCell(player) {
  if (isMissing(player.rating)) {
    return EMPTY_VALUE;
  }

  const matchLabel = pluralize(player.matches, 'match');
  const title =
    `${player.confidence}% confidence — share of this rating driven by real game evidence ` +
    `(${player.matches} ${matchLabel}, ${player.ratingGames} games) vs. ` +
    (player.ratingStart != null
      ? `where it started (${ratingStartSources()}: ${formatSignedValue(player.ratingStart, 1)})`
      : 'the average-player prior');

  return `
    <span class="confwrap" title="${escapeHtml(title)}">
      <span class="confbar"><i style="width:${player.confidence}%"></i></span>
      <span class="confnum">${player.confidence}%</span>
    </span>
  `;
}

function renderStrengthCell(player, key) {
  const value = key === 'soo' ? player.strengthOfOpponents : player.strengthOfPartners;

  if (isMissing(value)) {
    return EMPTY_VALUE;
  }

  const counterpart = key === 'soo' ? 'opponents faced' : 'partners played with';
  const tooltip =
    `Average rating of ${counterpart}, on the same points/game scale. ` +
    'Above 0 = stronger than league average.';

  return `<span class="sos" title="${escapeHtml(tooltip)}">${formatSignedValue(value, 1)}</span>`;
}

function renderCell(player, key) {
  switch (key) {
    case 'name':
      return renderPlayerName(player);
    case 'team':
      return renderTeamCell(player.team);
    case 'wl':
      return `<b>${player.wins}</b>–${player.losses}`;
    case 'diff':
      return formatDiffSpan(player.diff);
    case 'pointsWon':
      return `<span class="pf">${player.pointsWon}</span>`;
    case 'mixed':
      return `${player.mixedWins}–${player.mixedLosses}`;
    case 'gender':
      return `${player.genderWins}–${player.genderLosses}`;
    case 'clutch':
      return `${player.clutchWins}–${player.clutchLosses}`;
    case 'rating':
      return renderRatingCell(player);
    case 'conf':
      return renderConfidenceCell(player);
    case 'soo':
    case 'sop':
      return renderStrengthCell(player, key);
    case 'leagueRank':
      return isMissing(player.leagueRank)
        ? EMPTY_VALUE
        : `<span class="lgrank">#${player.leagueRank}</span>`;
    case 'dupr':
      if (isMissing(DUPR_RATINGS[player.playerId]?.rating)) return EMPTY_VALUE;
      return formatDuprRating(DUPR_RATINGS[player.playerId]);
    case 'winPct':
    case 'ppg':
      return player[key].toFixed(1);
    default:
      return escapeHtml(player[key]);
  }
}

function getFilteredPlayers() {
  const query = elements.search.value.trim().toLowerCase();
  const teamFilter = elements.team.value;
  const podFilter = elements.pod.value;
  const podFilterMode = elements.pod.dataset.mode;
  const genderFilter = elements.gender.value;
  const matchFilter = Number(elements.minGames.value);
  const captainFilter = elements.captain.value;

  return DATA.players.filter(
    (player) =>
      (!query || player.name.toLowerCase().includes(query)) &&
      (!teamFilter || player.team === teamFilter) &&
      (!podFilter || (() => {
        const t = DATA.teams.find((tm) => tm.name === player.team);
        if (!t) return false;
        return podFilterMode === 'reported' ? t.reportedPod === podFilter : t.pod === Number(podFilter);
      })()) &&
      (!genderFilter || player.gender === genderFilter) &&
      (!captainFilter || player.isCaptain) &&
      (matchFilter === 0 || (matchFilter === 1 ? player.matches === 1 : player.matches >= matchFilter)),
  );
}

function comparePlayers(playerA, playerB, key = sortKey, direction = sortDirection) {
  const valueA = getSortValue(playerA, key);
  const valueB = getSortValue(playerB, key);
  const winDiff = playerB.winPct - playerA.winPct;

  if (valueA === 'NR' && valueB === 'NR') return winDiff;
  if (valueA === 'NR') return 1;
  if (valueB === 'NR') return -1;

  const diff = (valueA - valueB);
  return (diff !== 0 ? diff : winDiff) * direction;
}


function renderRows(rows) {
  const shown = elements.bodyMore ? previewRowCount('players', rows.length) : rows.length;
  elements.body.innerHTML = rows
    .slice(0, shown)
    .map((player, index) => {
      const rankClass =
        sortKey === 'winPct' && sortDirection === -1 && index < 3 ? ` g${index + 1}` : '';
      const rankMarkup = `<span class="pos${rankClass}">${index + 1}</span>`;

      const cells = COLUMNS.map(({ key, align }, columnIndex) => {
        const classAttribute = align === 'left' ? ' class="l"' : '';
        const prefix = columnIndex === 0 ? rankMarkup : '';
        return `<td${classAttribute}>${prefix}${renderCell(player, key)}</td>`;
      }).join('');

      return `<tr>${cells}</tr>`;
    })
    .join('');

  elements.playerCount.textContent = shown < rows.length
    ? `${shown} of ${rows.length} shown`
    : `${rows.length} shown`;
  renderShowAll(elements.bodyMore, 'players', shown, rows.length, 'players');
}

function updateSortedHeader() {
  elements.head.querySelectorAll('th').forEach((headerCell) => {
    const sorted = headerCell.dataset.k === sortKey;
    headerCell.classList.toggle('sorted', sorted);
    headerCell.setAttribute('aria-sort', sorted ? (sortDirection === -1 ? 'descending' : 'ascending') : 'none');
  });
}

function render() {
  const rows = getFilteredPlayers().sort(comparePlayers);
  updateSortedHeader();
  renderRows(rows);
  // A filter can change the widest cell in a column, and so whether the
  // leaderboard still fits the page.
  refreshStickyLayout();
}

function describeStrength(value, strongLabel, weakLabel) {
  if (value >= 1) {
    return strongLabel;
  }

  if (value <= -1) {
    return weakLabel;
  }

  return 'average';
}

function sosNarrative(player) {
  if (isMissing(player.rating)) {
    return '';
  }

  const opponentWord = describeStrength(player.strengthOfOpponents, 'tough', 'weak');
  const partnerWord = describeStrength(player.strengthOfPartners, 'strong', 'weak');
  let tail = '';

  if (player.winPct >= 80 && player.strengthOfOpponents <= -0.5 && player.strengthOfPartners >= 0.5) {
    tail = ' Their record is helped by favorable conditions.';
  } else if (player.winPct < 50 && player.strengthOfOpponents >= 0.5) {
    tail = ' Their record is dragged down by a hard schedule.';
  } else if (player.strengthOfPartners <= -0.5 && player.rating >= 0.5) {
    tail = ' Strong showing given below-average partners.';
  }

  return `Rated <b>${formatSignedValue(player.rating)}</b> pts/game vs. an average player ` +
    `(${player.confidence}% confidence), facing <b>${opponentWord}</b> opponents ` +
    `(${formatSignedValue(player.strengthOfOpponents, 1)}) alongside <b>${partnerWord}</b> ` +
    `partners (${formatSignedValue(player.strengthOfPartners, 1)}).${tail}`;
}

// Every partner this player has had in the division, best chemistry first.
// Partners with 3+ rated games together (player.partners, from the detail
// shard) take their numbers from the pair's own DATA.duos row, so they match
// the Top Duos table exactly and cost the detail shard nothing extra. Everyone
// else comes from the game log: record and actual margin straight off the
// scores, expected margin from computeExpectedOutcome (the game log's own
// projection, DUPR stand-ins included), and no chemistry number — too few games
// to call it that, the same cut as Top Duos. Forfeits aren't rated, so they're
// left out of both.
function collectPartnerChemistry(player) {
  const duoByPartner = new Map();
  for (const duo of DATA.duos || []) {
    if (duo.aId === player.playerId) duoByPartner.set(duo.bId, duo);
    else if (duo.bId === player.playerId) duoByPartner.set(duo.aId, duo);
  }

  const rows = (player.partners || []).map((partner) => {
    const duo = duoByPartner.get(partner.pid);
    return {
      key: partner.pid || partner.name,
      name: partner.name,
      n: partner.n,
      w: duo ? duo.w : null,
      l: duo ? duo.l : null,
      synergy: partner.synergy,
      avgActual: duo ? duo.avgActual : null,
      avgExpected: duo ? duo.avgExpected : null,
    };
  });

  const listed = new Set(rows.map((row) => row.name));
  const thinByName = new Map();
  for (const game of player.games || []) {
    if (game.ff || !game.with || listed.has(game.with)) continue;
    const entry = thinByName.get(game.with) || { name: game.with, n: 0, w: 0, sumActual: 0, sumExpected: 0, expectedKnown: true };
    const expected = computeExpectedOutcome(player.name, game.with, game.vs[0], game.vs[1]).margin;
    entry.n += 1;
    entry.w += game.w;
    entry.sumActual += game.f - game.a;
    if (expected === null) entry.expectedKnown = false;
    else entry.sumExpected += expected;
    thinByName.set(game.with, entry);
  }
  const round1 = (value) => Math.round(value * 10) / 10;
  const thinRows = [...thinByName.values()]
    .map((entry) => ({
      key: entry.name,
      name: entry.name,
      n: entry.n,
      w: entry.w,
      l: entry.n - entry.w,
      synergy: null,
      avgActual: round1(entry.sumActual / entry.n),
      avgExpected: entry.expectedKnown ? round1(entry.sumExpected / entry.n) : null,
    }))
    .sort((a, b) => (b.n - a.n) || a.name.localeCompare(b.name));

  return rows.concat(thinRows);
}

// Over the Lineup Lab, partners the captain has marked unavailable are left out
// (see lineupHiddenNames) — the table answers "who should I pair them with this
// week", and someone who isn't coming isn't an answer.
function renderPartnerChemistrySection(player) {
  const hiddenNames = lineupHiddenNames();
  const allPartners = collectPartnerChemistry(player);
  const partners = allPartners.filter((partner) => !hiddenNames.has(partner.name));
  const hiddenCount = allPartners.length - partners.length;

  if (partners.length === 0 && !hiddenCount) {
    return '';
  }

  const signedCell = (value) => (value == null ? EMPTY_VALUE : formatSignedValue(value, 1));
  const rows = partners.map((partner) => {
    const hasSynergy = partner.synergy != null;
    const synergyCell = hasSynergy
      ? `<span class="rating ${partner.synergy >= 0 ? 'pos-diff' : 'neg-diff'}">${formatSignedValue(partner.synergy, 1)}</span>`
      : `<span title="Fewer than 3 rated games together — too few to call it chemistry">${EMPTY_VALUE}</span>`;
    const record = partner.w == null ? EMPTY_VALUE : `<b>${partner.w}</b>–${partner.l}`;
    return `
      <tr class="partner-row${hasSynergy ? '' : ' thin'}" data-player="${escapeHtml(partner.key)}" tabindex="0" role="button" aria-label="Open ${escapeHtml(partner.name)}'s player detail">
        <td class="l">${escapeHtml(partner.name)}</td>
        <td>${partner.n}</td>
        <td>${record}</td>
        <td>${synergyCell}</td>
        <td>${signedCell(partner.avgActual)}</td>
        <td class="mut">${signedCell(partner.avgExpected)}</td>
      </tr>
    `;
  }).join('');
  const thinCount = partners.filter((partner) => partner.synergy == null).length;
  const countLabel = `${partners.length} ${pluralize(partners.length, 'partner', 'partners')}` +
    (thinCount ? ` (${thinCount} under 3 games)` : '') +
    (hiddenCount ? `, ${hiddenCount} unavailable hidden` : '');

  return `
    <section class="mchem">
      <div class="gtitle">Partner chemistry <span>${countLabel} • how much a pair beats the result their four ratings predict, per game</span></div>
      <table class="mlog partner-table">
        <thead>
          <tr>
            <th class="l">Partner</th>
            <th>Together</th>
            <th>W–L</th>
            <th>Chemistry</th>
            <th>Actual/g</th>
            <th>Expected/g</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </section>
  `;
}

function renderModalHeader(player) {
  const genderLabel = player.gender === 'Male' ? 'Men' : 'Women';
  const ratingClass = player.rating >= 0 ? 'pos-diff' : 'neg-diff';
  const diffClass = player.diff >= 0 ? 'pos-diff' : 'neg-diff';
  const narrative = !isMissing(player.rating) ? `<p class="mh-narr">${sosNarrative(player)}</p>` : '';
  const latestRatingSnapshot = getLatestRatingSnapshot(player);
  const divisionRankStat = latestRatingSnapshot?.rank == null
    ? ''
    : `<div class="mh-stat"><div class="n">#${latestRatingSnapshot.rank}</div><div class="l">DIV RANK</div></div>`;
  const leagueRankStat = isMissing(player.leagueRank)
    ? ''
    : `<div class="mh-stat"><div class="n">#${player.leagueRank}</div><div class="l">LG RANK</div></div>`;
  const duprStat = isMissing(DUPR_RATINGS[player.playerId]?.rating)
    ? ''
    : `<div class="mh-stat"><div class="n">${formatDuprRating(DUPR_RATINGS[player.playerId])}</div><div class="l">DUPR</div></div>`;
  const captainTag = player.isCaptain ? ' <sup class="captain-tag" title="Team captain">C</sup>' : '';
  // Same-gender divisions (the /gender leg of the API) play one game type —
  // every mixed split is 0–0 and the gender split just repeats the overall
  // record — so these four stats add nothing there. See SINGLE_GENDER above.
  const mixedSplitStats = SINGLE_GENDER ? '' : `
      <div class="mh-stat"><div class="n">${player.mixedWins}–${player.mixedLosses}</div><div class="l">MIXED RECORD</div></div>
      <div class="mh-stat"><div class="n">${formatCategoryWinPct(player.mixedWins, player.mixedLosses)}</div><div class="l">MIXED WIN%</div></div>
      <div class="mh-stat"><div class="n">${player.genderWins}–${player.genderLosses}</div><div class="l">GENDER RECORD</div></div>
      <div class="mh-stat"><div class="n">${formatCategoryWinPct(player.genderWins, player.genderLosses)}</div><div class="l">GENDER WIN%</div></div>
  `;

  return `
    <div class="mh-name">${escapeHtml(player.name)}${captainTag} ${favoriteStarHtml('player', playerFavoriteId(player), player.name, playerFavoriteHref(player), `${player.team} — ${divisionTitleSubject()}`, ' mh-fav')}</div>
    <div class="mh-sub">
      <span class="teamdot" style="background:${getTeamColor(player.team)}"></span>
      ${escapeHtml(player.team)} • ${genderLabel} • season totals
    </div>
    <div class="mh-stats">
      <div class="mh-stat"><div class="n ${ratingClass}">${isMissing(player.rating) ? EMPTY_VALUE : formatSignedValue(player.rating)}</div><div class="l">RATING</div></div>
      <div class="mh-stat"><div class="n">${isMissing(player.rating) ? EMPTY_VALUE : `${player.confidence}%`}</div><div class="l">CONFIDENCE</div></div>
      <div class="mh-stat"><div class="n">${isMissing(player.strengthOfOpponents) ? EMPTY_VALUE : formatSignedValue(player.strengthOfOpponents)}</div><div class="l">OPP STR</div></div>
      <div class="mh-stat"><div class="n">${isMissing(player.strengthOfPartners) ? EMPTY_VALUE : formatSignedValue(player.strengthOfPartners)}</div><div class="l">PARTNER STR</div></div>
      <div class="mh-stat"><div class="n">${player.wins}–${player.losses}</div><div class="l">RECORD</div></div>
      <div class="mh-stat"><div class="n">${player.winPct.toFixed(0)}%</div><div class="l">WIN RATE</div></div>
      ${mixedSplitStats}
      <div class="mh-stat"><div class="n">${player.pointsWon}</div><div class="l">POINTS FOR</div></div>
      <div class="mh-stat"><div class="n ${diffClass}">${formatSignedValue(player.diff)}</div><div class="l">DIFF</div></div>
      <div class="mh-stat"><div class="n">${player.matches}</div><div class="l">MATCH${pluralize(player.matches, '', 'ES')}</div></div>
      ${divisionRankStat}
      ${leagueRankStat}
      ${duprStat}
    </div>
    ${narrative}
  `;
}

// A rating snapshot's round, or an axis tick's: a regular-season week reads
// "Wk 3" ("Wk 3a" for one of a split week's rounds), a playoff round by the
// bracket's name for it. The compiler labels playoff rounds "P1", "P2", … and
// marks them with `playoffRound` (see computeWeeklyRatingHistory).
const PLAYOFF_ROUND_SHORT_LABELS = { Championship: 'Final', Semifinals: 'SF', Quarterfinals: 'QF' };
function playoffRoundShortLabel(round) {
  const name = playoffRoundLabel(round);
  return PLAYOFF_ROUND_SHORT_LABELS[name] || name.replace('Round of ', 'R');
}
function ratingRoundSuffix(entry) {
  return String(entry.label ?? '').replace(/^P\d+/, '');
}
function ratingRoundLabel(entry) {
  if (entry.playoffRound == null) return `Wk ${entry.label ?? entry.week}`;
  return `${playoffRoundShortLabel(entry.playoffRound)}${ratingRoundSuffix(entry)}`;
}
function ratingRoundTitle(entry) {
  if (entry.playoffRound == null) return `Week ${entry.label ?? entry.week}`;
  return `${playoffRoundLabel(entry.playoffRound)}${ratingRoundSuffix(entry)}`;
}
function ratingAxisLabel(entry) {
  return entry.playoffRound == null ? `W${entry.label}` : ratingRoundLabel(entry);
}

function renderRatingTrendChart(player, history) {
  const weeks = ratingHistoryWeeks.length
    ? ratingHistoryWeeks
    : history.map((snapshot, seq) => ({ week: snapshot.week, label: snapshot.label || String(snapshot.week), seq }));
  if (!weeks.length) {
    return '';
  }

  const ratings = history.map((snapshot) => snapshot.rating).filter((rating) => rating != null);
  if (!ratings.length) {
    return '';
  }

  let domainMin = Math.min(...ratings, 0);
  let domainMax = Math.max(...ratings, 0);
  if (domainMin === domainMax) {
    domainMin -= 1;
    domainMax += 1;
  } else {
    const pad = Math.max(0.5, (domainMax - domainMin) * 0.2);
    domainMin -= pad;
    domainMax += pad;
  }

  const W = 640;
  const H = 180;
  const left = 46;
  const right = 12;
  const top = 14;
  const bottom = 34;
  const firstSeq = weeks[0].seq;
  const lastSeq = weeks[weeks.length - 1].seq;
  const xScale = (seq) => {
    if (firstSeq === lastSeq) {
      return (left + (W - right)) / 2;
    }
    return left + ((seq - firstSeq) / (lastSeq - firstSeq)) * (W - left - right);
  };
  const yScale = (rating) => top + ((domainMax - rating) / (domainMax - domainMin)) * (H - top - bottom);
  const yTicks = Array.from({ length: 5 }, (_, index) => {
    if (index === 4) {
      return domainMax;
    }
    return domainMin + ((domainMax - domainMin) * index) / 4;
  });
  // Draw the line through the player's own history entries directly (sorted
  // by seq), not by walking the shared axis ticks. The axis can include
  // extra round ticks for weeks where some OTHER player in the division had
  // a same-week doubleheader; a player who didn't personally split still
  // carries forward a single collapsed entry for that week (see
  // collapsePlayerHistory in _cpl/modules/ratings.js), which lands on only
  // one of those ticks. Matching against every axis tick treated that
  // as a missing snapshot and broke the polyline into disconnected dots.
  const sortedHistory = [...history].sort((a, b) => a.seq - b.seq);
  const segments = [];
  let currentSegment = [];

  for (const snapshot of sortedHistory) {
    if (snapshot.rating == null) {
      if (currentSegment.length) {
        segments.push(currentSegment.join(' '));
        currentSegment = [];
      }
      continue;
    }
    currentSegment.push(`${xScale(snapshot.seq).toFixed(1)},${yScale(snapshot.rating).toFixed(1)}`);
  }
  if (currentSegment.length) {
    segments.push(currentSegment.join(' '));
  }

  const lineMarkup = segments
    .map((points) => `<polyline fill="none" stroke="${getTeamColor(player.team)}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${points}"/>`)
    .join('');
  const dotMarkup = history
    .map((snapshot, index) => {
      const cx = xScale(snapshot.seq).toFixed(1);
      const cy = yScale(snapshot.rating).toFixed(1);
      const radius = index === history.length - 1 ? 5 : 4;
      const rankLabel = snapshot.rank == null ? '' : ` • #${snapshot.rank}`;
      return `
        <circle cx="${cx}" cy="${cy}" r="${radius}" fill="${getTeamColor(player.team)}" stroke="rgb(0 0 0 / 30%)" stroke-width="1.2">
          <title>${escapeHtml(ratingRoundTitle(snapshot))}: ${formatSignedValue(snapshot.rating, 1)}${rankLabel} • ${snapshot.confidence}% confidence</title>
        </circle>
      `;
    })
    .join('');
  const tickMarkup = weeks
    .map((round) => {
      const x = xScale(round.seq).toFixed(1);
      return `
        <line x1="${x}" y1="${top}" x2="${x}" y2="${H - bottom}" stroke="var(--line)" stroke-dasharray="2 4" opacity="0.45"/>
        <text x="${x}" y="${H - 11}" text-anchor="middle" font-size="11" fill="var(--mut)">${escapeHtml(ratingAxisLabel(round))}</text>
      `;
    })
    .join('');
  const yAxisMarkup = yTicks
    .map((tick) => {
      const y = yScale(tick).toFixed(1);
      const isZero = Math.abs(tick) < 0.05;
      return `
        <line x1="${left}" y1="${y}" x2="${W - right}" y2="${y}" stroke="var(--line)" stroke-width="${isZero ? 1.3 : 1}"${isZero ? '' : ' stroke-dasharray="2 4"'} opacity="${isZero ? 0.8 : 0.35}"/>
        <text x="${left - 8}" y="${(Number(y) + 3.5).toFixed(1)}" text-anchor="end" font-size="10.5" fill="var(--mut)">${formatSignedValue(Math.round(tick * 10) / 10, 1)}</text>
      `;
    })
    .join('');
  const lastSnapshot = history[history.length - 1];
  const lastX = xScale(lastSnapshot.seq).toFixed(1);
  const lastY = yScale(lastSnapshot.rating).toFixed(1);
  const labelYOffset = Number(lastY) > ((H - bottom + top) / 2) ? -10 : 16;
  const currentLabel = `
    <text x="${lastX}" y="${(Number(lastY) + labelYOffset).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="${getTeamColor(player.team)}">
      ${formatSignedValue(lastSnapshot.rating, 1)}
    </text>
  `;

  return `
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Player rating by week">
      ${yAxisMarkup}
      <line x1="${left}" y1="${top}" x2="${left}" y2="${H - bottom}" stroke="var(--line)" stroke-width="1.1"/>
      ${tickMarkup}
      ${lineMarkup}
      ${dotMarkup}
      ${currentLabel}
    </svg>
  `;
}

function renderRatingHistorySection(player) {
  const history = getPlayerRatingHistory(player);
  if (!history.length) {
    return '';
  }

  const firstSnapshot = history[0];
  const latestSnapshot = history[history.length - 1];
  const change = latestSnapshot.rating - firstSnapshot.rating;
  const changeClass = change >= 0 ? 'pos-diff' : 'neg-diff';
  const currentRank = latestSnapshot.rank == null ? EMPTY_VALUE : `#${latestSnapshot.rank}`;
  const trendSummary = history.length > 1
    ? `Change since ${ratingRoundLabel(firstSnapshot)}`
    : 'Current snapshot';
  const rows = history
    .map((snapshot, index) => {
      const previousSnapshot = index > 0 ? history[index - 1] : null;
      const diff = previousSnapshot == null ? null : snapshot.rating - previousSnapshot.rating;
      const roundedDiff = diff == null ? null : Math.round(diff * 10) / 10;
      const rankCell = snapshot.rank == null ? EMPTY_VALUE : `#${snapshot.rank}`;
      return `
        <div class="rhist-row">
          <div class="wk">${escapeHtml(ratingRoundLabel(snapshot))}</div>
          <div class="val ${snapshot.rating >= 0 ? 'pos-diff' : 'neg-diff'}">${formatSignedValue(snapshot.rating, 1)}</div>
          <div class="df ${roundedDiff == null || roundedDiff === 0 ? 'mut' : roundedDiff > 0 ? 'pos-diff' : 'neg-diff'}">${roundedDiff == null || roundedDiff === 0 ? EMPTY_VALUE : formatSignedValue(roundedDiff, 1)}</div>
          <div class="rk">${rankCell}</div>
          <div class="cf">${snapshot.confidence}%</div>
        </div>
      `;
    })
    .join('');

  return `
    <section class="mtrend">
      <div class="gtitle">Rating by week <span>cumulative through each week, playoffs included • rank = among rated players in this division</span></div>
      <div class="mtrend-chart">${renderRatingTrendChart(player, history)}</div>
      <div class="mtrend-summary">
        <div><span class="lab">Current</span><b class="${latestSnapshot.rating >= 0 ? 'pos-diff' : 'neg-diff'}">${formatSignedValue(latestSnapshot.rating, 1)}</b></div>
        <div><span class="lab">Rank</span><b>${currentRank}</b></div>
        <div><span class="lab">${trendSummary}</span><b class="${changeClass}">${formatSignedValue(change, 1)}</b></div>
      </div>
      <div class="rhist-head">
        <span>Week</span>
        <span>Rating</span>
        <span>Diff</span>
        <span>Rank</span>
        <span>Conf</span>
      </div>
      <div class="rhist">${rows}</div>
    </section>
  `;
}

// One row per match: a player's regular-season `log`, or with `playoff` their
// `playoffLog`, whose rows carry the playoff round in place of the week.
function renderMatchLogRows(player, { playoff = false } = {}) {
  return ((playoff ? player.playoffLog : player.log) || [])
    .map(
      (game) => `
        <tr${game.sub ? ' class="subrow"' : ''}>
          <td class="l">${playoff ? escapeHtml(playoffRoundLabel(game.round)) : `Wk ${game.week}`}${game.sub ? ` <span class="sub-tag" title="Intra-league sub — not counted in match totals">sub</span>` : ''}</td>
          <td class="l"><span class="teamdot" style="background:${getTeamColor(game.opp)}"></span>${game.homeAway === 'H' ? 'vs' : '@'} ${escapeHtml(game.opp)}${game.sub && game.subFor ? ` <span class="mut">(for ${escapeHtml(game.subFor)})</span>` : ''}</td>
          <td><b>${game.w}</b>–${game.l}</td>
          <td>${game.pf}–${game.pa}</td>
          ${SINGLE_GENDER ? '' : `<td>${game.mx[0]}–${game.mx[1]}</td><td>${game.gn[0]}–${game.gn[1]}</td>`}
          <td>${game.cl[0]}–${game.cl[1]}</td>
          <td class="res-${game.teamRes}">${game.teamRes} ${game.teamGW}–${game.teamGL}</td>
        </tr>
      `,
    )
    .join('');
}

// The expected scoring margin for pair [nameA, nameB] vs [nameC, nameD] as
// `{ margin, estimated }`: margin is positive when [A,B] are favoured and null
// when any of the four has neither a league rating nor a DUPR to stand in for
// one; estimated is true when at least one slot leaned on DUPR.
const NO_EXPECTATION = Object.freeze({ margin: null, estimated: false });

// options.useSynergy opts into adjusting the margin with each side's real
// pair chemistry (see pairSynergyFor). Every forward-looking projection opts
// in — pending matches, a player's upcoming games and the Lineup Lab, all via
// projectPendingGame — so a posted lineup and the same lineup in the Lab
// project the same. Games already played stay off: synergy is itself a
// shrunk average of actual-minus-expected over a pair's games, so folding it
// back into those games' expectations (the upset/exp tags, the partner
// chemistry table's Expected/g) would be circular.
function computeExpectedOutcome(nameA, nameB, nameC, nameD, { useSynergy = false } = {}) {
  const ours = [nameA, nameB].map(resolvePlayerRating);
  const theirs = [nameC, nameD].map(resolvePlayerRating);
  const all = [...ours, ...theirs];
  if (all.some((entry) => entry === null)) return NO_EXPECTATION;
  const sum = (pair) => pair.reduce((total, entry) => total + entry.rating, 0);
  const oursSynergy = useSynergy ? pairSynergyFor(nameA, nameB) : null;
  const theirsSynergy = useSynergy ? pairSynergyFor(nameC, nameD) : null;
  const margin = sum(ours) - sum(theirs) + (oursSynergy?.synergy || 0) - (theirsSynergy?.synergy || 0);
  return {
    margin: Math.round(margin * 10) / 10,
    estimated: all.some((entry) => entry.estimated),
    synergy: (oursSynergy || theirsSynergy) ? { ours: oursSynergy, theirs: theirsSynergy } : null,
  };
}

// A small pill marking a projection that rests on a DUPR stand-in rather than
// on games played in this division.
function renderEstimateTag(estimated) {
  if (!estimated) return '';
  return ' <span class="exp-tag exp-dupr" title="Estimated from DUPR — at least one player has no rating from this division yet">DUPR</span>';
}

// A small pill marking a projection adjusted for real partner chemistry (see
// pairSynergyFor) — shown only when at least one side's exact pairing has
// enough shared history for a synergy figure to exist. Unlike the DUPR tag
// (which qualifies a rating as a stand-in), this marks a real signal being
// folded in, so it gets its own distinct styling rather than reusing the
// "deliberately colourless" DUPR treatment.
// Each entry is [label, duo, sign], sign being how that duo's synergy enters
// the number beside this tag (+1 added, -1 subtracted — see
// computeExpectedOutcome's margin formula). Naming each side's own synergy
// isn't enough once there are two of them: "this pair +3.1, the other pair
// +1.8" still leaves the reader to work out that those partly cancel out,
// so with more than one entry the tooltip also spells out the net effect on
// the number it's attached to.
function renderPairChemistryTag(pairs) {
  const entries = pairs.filter(([, duo]) => duo);
  if (!entries.length) return '';
  const detail = entries
    .map(([label, duo]) => `${label} ${formatSignedValue(duo.synergy, 1)} pts/game over ${duo.n} games together`)
    .join('; ');
  const net = Math.round(entries.reduce((total, [, duo, sign = 1]) => total + sign * duo.synergy, 0) * 10) / 10;
  const netNote = entries.length > 1 ? ` — net effect on this number: ${formatSignedValue(net, 1)} pts/game` : '';
  return ` <span class="exp-tag exp-chem" title="Adjusted for real partner chemistry — ${detail}${netNote}">chem</span>`;
}

// Returns a small HTML pill showing whether the result matched the expectation.
// `expectedMargin` is the margin from computeExpectedOutcome (positive = this
// pair favoured). `won` is whether this pair won the game.
function renderExpectationTag(expectedMargin, won) {
  if (expectedMargin === null) return '';
  const absMargin = Math.abs(expectedMargin);
  if (absMargin < 1.0) return '';
  const favoured = expectedMargin > 0;
  const diff = absMargin.toFixed(1);
  if ((favoured && won) || (!favoured && !won)) {
    return ' <span class="exp-tag exp-met" title="Result matched the rating-based expectation">exp</span>';
  }
  if (!favoured && won) {
    return ` <span class="exp-tag exp-upset" title="Upset win — overcame a ${diff} pt/game pair-rating deficit">↑</span>`;
  }
  return ` <span class="exp-tag exp-drop" title="Upset loss — despite a ${diff} pt/game pair-rating advantage">↓</span>`;
}

// Takes an expectation from computeExpectedOutcome and describes it for the
// projection columns. Labels come back clean; `estimateTag` is the pill marking
// a DUPR stand-in, left to the caller to place. Callers rendering a table where
// every row is estimated say so once above it instead, rather than repeating an
// identical pill down the column.
function describeProjectedOutcome(expectation) {
  const { margin, estimated, synergy } = expectation || NO_EXPECTATION;
  if (margin === null) {
    return {
      outcome: 'unrated',
      resultClass: RESULT_CLASS.neutral,
      estimated: false,
      estimateTag: '',
      chemistryTag: '',
      marginLabel: EMPTY_VALUE,
      resultLabel: '—',
      displayLabel: '—',
    };
  }
  const marginLabel = formatSignedValue(margin, 1);
  // Only ever populated when the caller opted into useSynergy (see
  // computeExpectedOutcome) and at least one side's pair has real chemistry
  // data — '' for completed games, which never opt in.
  const chemistryTag = synergy
    ? renderPairChemistryTag([['this pair', synergy.ours, 1], ['the other pair', synergy.theirs, -1]])
    : '';
  const describe = (outcome, resultClass, label) => ({
    outcome,
    resultClass,
    estimated,
    estimateTag: renderEstimateTag(estimated),
    chemistryTag,
    marginLabel,
    resultLabel: label,
    displayLabel: `${label} (${marginLabel})${chemistryTag}`,
  });
  if (Math.abs(margin) < 1.0) return describe('tie', RESULT_CLASS.neutral, 'Even');
  if (margin > 2.5) return describe('win', RESULT_CLASS.win, 'Proj W');
  if (margin > 0) return describe('win', RESULT_CLASS.slightWin, 'Slight W');
  if (margin < -2.5) return describe('loss', RESULT_CLASS.loss, 'Proj L');
  return describe('loss', RESULT_CLASS.slightLoss, 'Slight L');
}

// A lineup slot the league hasn't filled in yet. In the days before a match one
// team routinely submits before the other, and a single slot can sit open
// inside an otherwise-set pair, so the slot is rendered rather than the whole
// game hidden — the pairs that are settled are the useful part.
const TBD_SLOT = '<span class="tbd-slot" title="Not posted yet">TBD</span>';

// Escapes `name` and appends the sub-tag pill when `isSub` is truthy. The one
// place all per-player sub badges should route through, so a name never
// silently drops its tag depending on which side of a match is rendering it.
function nameWithSubTag(name, isSub) {
  return escapeHtml(name) + (isSub ? ' <span class="sub-tag" title="Intra-league sub">sub</span>' : '');
}

function renderPendingPair(names, subs) {
  return (names || []).map((name, i) => (name ? nameWithSubTag(name, subs && subs[i]) : TBD_SLOT)).join(' / ');
}

function isPairPosted(names) {
  return (names || []).length > 0 && names.every(Boolean);
}

// A game with an open slot can't be projected, but that is a different thing
// from four named players who have no rating between them. It gets its own
// outcome so summarizeProjections can say "waiting on a lineup" rather than
// "missing ratings", which would blame the model for the league's paperwork.
const INCOMPLETE_PROJECTION = Object.freeze({
  outcome: 'incomplete',
  resultClass: RESULT_CLASS.neutral,
  estimated: false,
  estimateTag: '',
  chemistryTag: '',
  marginLabel: EMPTY_VALUE,
  resultLabel: EMPTY_VALUE,
  displayLabel: EMPTY_VALUE,
});

// Every game not yet played projects through here, chemistry included (see
// computeExpectedOutcome), so pending matches and the Lineup Lab agree.
function projectPendingGame(ourPlayers, theirPlayers) {
  if (!isPairPosted(ourPlayers) || !isPairPosted(theirPlayers)) return INCOMPLETE_PROJECTION;
  return describeProjectedOutcome(
    computeExpectedOutcome(ourPlayers[0], ourPlayers[1], theirPlayers[0], theirPlayers[1], { useSynergy: true }),
  );
}

// How far along each side's submission is, across a scheduled match's whole
// lineup. `usLabel`/`themLabel` are the team names, so the note reads the same
// from either team's page. Only the side that is behind gets named: saying a
// team has posted 32 of 32 spends a clause on the absence of news, and what a
// reader wants off this line is who they are waiting on. The count is the
// shortfall for the same reason — "17/32 posted" and "15 still to come" are one
// fact, and stating both is what made this line hard to scan.
function summarizeLineupPosting(entries, usLabel, themLabel) {
  const total = entries.length;
  let usPosted = 0, themPosted = 0;
  for (const { usPlayers, themPlayers } of entries) {
    if (isPairPosted(usPlayers)) usPosted++;
    if (isPairPosted(themPlayers)) themPosted++;
  }
  const complete = total > 0 && usPosted === total && themPosted === total;
  const behind = [[usLabel, total - usPosted], [themLabel, total - themPosted]]
    .filter(([, missing]) => missing > 0);
  const describe = ([label, missing]) => (
    `<b>${escapeHtml(label)}</b> ${missing === total ? 'for the whole lineup' : `for ${missing} of ${total}`}`
  );
  return {
    total,
    complete,
    note: complete ? '' : `Waiting on ${behind.map(describe).join(' and ')}`,
  };
}

// The second line under a pending match's headline: who the lineup is still
// waiting on, then whatever qualifies the projection. Set smaller and dimmer so
// the eye takes the projection first and reads the conditions on it only if it
// wants them — inline they compete with the number they are qualifying.
function renderPendingSubline(posting, tally) {
  const parts = [posting.note, ...tally.caveats].filter(Boolean);
  if (!parts.length) return '';
  return `<div class="match-subline">${parts.join(' • ')}</div>`;
}

// Returns an inline HTML fragment summarising expected and upset outcomes for
// rated games, e.g. "• exp W 2  exp L 1  ups W 1  ups L 1". Returns '' when
// there are no rated games to report.
function renderUpsetSummary(expectedWins, expectedLosses, upsetWins, upsetLosses) {
  if (!expectedWins && !expectedLosses && !upsetWins && !upsetLosses) return '';
  const parts = [];
  if (expectedWins) {
    parts.push(`<span class="exp-tag exp-upset" title="Expected wins (rating-based favorite won)">${expectedWins} exp W</span>`);
  }
  if (expectedLosses) {
    parts.push(`<span class="exp-tag exp-drop" title="Expected losses (rating-based underdog lost)">${expectedLosses} exp L</span>`);
  }
  if (upsetWins) {
    parts.push(`<span class="exp-tag exp-upset" title="Upset wins (won despite a pair-rating deficit)">${upsetWins} ups W</span>`);
  }
  if (upsetLosses) {
    parts.push(`<span class="exp-tag exp-drop" title="Upset losses (lost despite a pair-rating advantage)">${upsetLosses} ups L</span>`);
  }
  return ` • ${parts.join('&ensp;')}`;
}

// Rolls a pending match's per-game projections into the one-line summary above
// the table, and decides how the DUPR estimate is disclosed. When every
// projection rests on DUPR — the whole of week 1, before anyone has a league
// rating — repeating the pill on each row says nothing that one note above the
// table doesn't; the pill is reserved for the mixed case, where it marks which
// rows in particular are standing on an outside number.
function summarizeProjections(projections) {
  let wins = 0, losses = 0, ties = 0, unrated = 0, incomplete = 0, estimated = 0;
  for (const projection of projections) {
    if (projection.outcome === 'win') wins++;
    if (projection.outcome === 'loss') losses++;
    if (projection.outcome === 'tie') ties++;
    if (projection.outcome === 'unrated') unrated++;
    if (projection.outcome === 'incomplete') incomplete++;
    if (projection.estimated) estimated++;
  }
  const projected = projections.length - unrated - incomplete;
  const allEstimated = projected > 0 && estimated === projected;
  // Everything qualifying the headline number comes back separately, for the
  // caller to set below it rather than in the same chain of bullets. Strung
  // inline they read as equals of the projection, and half a dozen equals in a
  // row is a line nobody finishes.
  const caveats = [];
  if (allEstimated) {
    caveats.push('<span title="No player in this match has a rating from league play yet, so every projection is converted from DUPR">projected from DUPR</span>');
  } else if (estimated) {
    caveats.push(`${estimated} ${pluralize(estimated, 'game', 'games')} projected from DUPR`);
  }
  if (unrated) caveats.push(`${unrated} ${pluralize(unrated, 'lineup', 'lineups')} missing ratings`);
  // With no side fully posted there is nothing to project, and "Projected games
  // 0–0" would read as a forecast rather than as an absence of one. The count of
  // games waiting is the posting note's job, so the headline just steps aside.
  if (!projected) {
    return {
      summary: '<span class="mut">No games can be projected yet</span>',
      caveats,
      rowTag: () => '',
    };
  }
  // Whenever the record covers only part of the match — lineups still open,
  // ratings missing, or both — it says so, so a 3–7–3 that omits nineteen games
  // can't be read as the whole night. The three numbers on these two lines add
  // up to the game count, which is what makes them checkable against each other.
  const scope = projected < projections.length
    ? ` <span class="mut">from ${projected} of ${projections.length} games</span>`
    : '';
  return {
    summary: `Projected games <b>${wins}–${losses}${ties ? `–${ties}` : ''}</b>${scope}`,
    caveats,
    rowTag: (projection) => (allEstimated ? '' : projection.estimateTag),
  };
}

// ── Lineup Lab ──────────────────────────────────────────────────────────
// This is deliberately client-only: captains can experiment without saving or
// sending a lineup anywhere. The model is the same one used by pending-match
// projections above, so a hypothetical row and a posted row answer the same
// question with the same thresholds.

// Games within a match are played in rounds of 4 simultaneous courts (games
// 1-4, then 5-8, ...) — a rule this league's scheduling already assumes, not
// a choice made here. A player in two games of the same round would need to
// be on two courts at once, which the weekly pair-limit check doesn't catch
// on its own (that one's about a pair repeating across the whole week, not
// about a single player's own schedule within one round).
const LINEUP_ROUND_SIZE = 4;

const lineupLabState = {
  teamA: '',
  // teamB is never set independently — it's always derived from whichever
  // matchup is selected (see ensureLineupLabState), because the league's own
  // schedule already determines who Team A plays each week.
  teamB: '',
  matchupIndex: null,
  games: [],
  // Team A players the captain has marked as not available, per matchup (see
  // lineupAvailabilityKey). Stored as the unavailable set rather than the
  // available one so a roster that grows mid-season (a new sub) defaults to
  // available, the same as everyone else on a fresh matchup.
  unavailable: new Map(),
  // 'manual', or one of LINEUP_AUTO_MODES' ids. An auto mode owns Team A's side
  // of the grid: it's rebuilt whenever its inputs change (availability, the
  // playing-time slider, the opponent's lineup) until the captain edits a
  // Team A slot by hand, which drops back to manual and keeps that edit.
  mode: 'manual',
  // Team A's side as it was before an auto mode replaced it, so choosing
  // Manual again hands back what the captain had rather than the optimizer's.
  manualA: null,
  // Playing-time flexibility, in games either side of an even split — see
  // lineupPlayTimeBands. 0 is an even split; its maximum is no limit at all.
  // Until the captain moves the slider (flexTouched), it's chosen for them:
  // see lineupAutoFlex.
  flex: 0,
  flexTouched: false,
  // Why the auto default landed where it did — see lineupAutoFlex.
  flexReason: '',
  // Team B's side while it isn't posted yet: 'manual', or one of
  // LINEUP_OPP_MODES' ids, which fills it with a simulated lineup (see
  // simulateOpponentLineup) the same way an auto mode fills Team A's.
  oppMode: 'manual',
  // Team B's side as it was before a simulation replaced it (see manualA).
  manualB: null,
  // Which of the simulated lineups the grid shows; "Best chance to win" plans
  // against all of them, whichever one is on screen.
  oppRoll: 0,
  // Team B players marked out, per matchup — the opponent's half of
  // `unavailable`, used only while their side is simulated.
  oppUnavailable: new Map(),
};

// Unlike the main team page's roster (which only ever shows DATA.players —
// see renderTeamPage — so a sub who hasn't played yet stays invisible there),
// the Lineup Lab needs every player a captain could plausibly pencil in,
// including a rostered sub with zero appearances. DATA.availableSubs carries
// exactly those (see compiler.js); DATA.players already covers everyone who
// has played, so the two are merged and de-duped by playerId (falling back to
// name for the rare row without one) rather than switched between wholesale,
// since DATA.players also has the real stats (rating, games played) this
// feature displays and availableSubs does not.
function lineupRoster(teamName) {
  const seen = new Set();
  const roster = [];
  for (const player of DATA.players) {
    if (player.team !== teamName) continue;
    const key = player.playerId || player.name;
    if (seen.has(key)) continue;
    seen.add(key);
    roster.push(player);
  }
  for (const sub of (DATA.availableSubs || [])) {
    if (sub.team !== teamName) continue;
    const key = sub.playerId || sub.name;
    if (seen.has(key)) continue;
    seen.add(key);
    roster.push(sub);
  }
  return roster;
}

function lineupPlayer(name) {
  return DATA.players.find((player) => player.name === name)
    || (DATA.availableSubs || []).find((sub) => sub.name === name)
    || null;
}

// ── Availability ──
// Who can actually play this week is per matchup, not per team: the same
// captain marks a different set every week. Kept in memory only — the lab saves
// nothing, by design (see the section comment above).
function lineupAvailabilityKey() {
  return `${lineupLabState.teamA}\u0000${lineupLabState.matchupIndex}`;
}

// Outside subs — players who aren't rostered on this team (see renderPlayerName's
// "sub" badge). Captains reach for them only when they're short.
function lineupOutsideSubNames(teamName) {
  return lineupRoster(teamName).filter((player) => player.outsideSub).map((player) => player.name);
}

// The Team A names marked unavailable for the current matchup. On first visit
// to a matchup whose Team A lineup is already posted, everyone not in that
// lineup starts unavailable — the posted lineup is the best evidence of who's
// around that week. Otherwise the default is "No subs": the team's own roster
// available, outside subs not.
function lineupUnavailable() {
  const key = lineupAvailabilityKey();
  let unavailable = lineupLabState.unavailable.get(key);
  if (!unavailable) {
    const match = lineupSeasonMatchesForTeam(lineupLabState.teamA)[lineupLabState.matchupIndex];
    const posted = new Set();
    for (let index = 0; index < (match?.games || []).length; index++) {
      for (const name of lineupPairFromMatch(match, lineupLabState.teamA, index)) if (name) posted.add(name);
    }
    unavailable = new Set(posted.size
      ? lineupRoster(lineupLabState.teamA).map((player) => player.name).filter((name) => !posted.has(name))
      : lineupOutsideSubNames(lineupLabState.teamA));
    lineupLabState.unavailable.set(key, unavailable);
  }
  return unavailable;
}

// Which bulk preset (All / No subs / None) the current checkboxes match, so its
// button stays lit until the captain's ticks drift away from it. Null when
// they match none — a hand-picked set, or a posted lineup's.
function lineupAvailabilityPreset(side = 'a') {
  const unavailable = lineupSideUnavailable(side);
  const teamName = side === 'b' ? lineupLabState.teamB : lineupLabState.teamA;
  const roster = lineupRoster(teamName);
  const subs = new Set(lineupOutsideSubNames(teamName));
  if (!unavailable.size) return 'available-all';
  if (unavailable.size === roster.length) return 'available-none';
  if (unavailable.size === subs.size && [...unavailable].every((name) => subs.has(name))) return 'available-no-subs';
  return null;
}

function lineupAvailableRoster(teamName) {
  const unavailable = lineupUnavailable();
  return lineupRoster(teamName).filter((player) => !unavailable.has(player.name));
}

// The selected matchup itself, from Team A's season list.
function lineupCurrentMatch() {
  const { teamA, matchupIndex } = lineupLabState;
  return matchupIndex == null ? null : lineupSeasonMatchesForTeam(teamA)[matchupIndex] || null;
}

// Whether the opponent's side of the selected matchup is posted in full. Read
// from the match, not the grid: a simulated or hand-filled side is still open.
function lineupOpponentPosted() {
  const match = lineupCurrentMatch();
  if (!match?.games?.length) return false;
  const opponent = match.home === lineupLabState.teamA ? match.away : match.home;
  return match.games.every((_, index) => isPairPosted(lineupPairFromMatch(match, opponent, index)));
}

// The opponent's side can be simulated (and their availability ticked) only
// while it isn't posted: once it is, that's what they're playing.
function lineupOpponentSimulatable() {
  return lineupLabState.games.length > 0 && !lineupOpponentPosted();
}

// The Team B names marked out for the current matchup. Defaults to who's
// likely around: outside subs never (a simulated lineup shouldn't lean on
// players the team only borrows), nor a rostered player who hasn't appeared in
// any of their posted lineups this season — unless they've posted none yet,
// when there's no evidence either way.
function lineupOppUnavailable() {
  const key = lineupAvailabilityKey();
  let unavailable = lineupLabState.oppUnavailable.get(key);
  if (!unavailable) {
    const { teamB } = lineupLabState;
    const history = lineupOpponentHistory(teamB);
    unavailable = new Set(lineupRoster(teamB)
      .filter((player) => player.outsideSub || (history.matches && !history.players.has(player.name)))
      .map((player) => player.name));
    lineupLabState.oppUnavailable.set(key, unavailable);
  }
  return unavailable;
}

// Side-aware availability. Team A always picks its players; Team B only while
// its side is open — a posted opponent is read-only, everyone "available".
function lineupSidePicks(side) {
  return side === 'a' || lineupOpponentSimulatable();
}

function lineupSideUnavailable(side) {
  return side === 'b' ? lineupOppUnavailable() : lineupUnavailable();
}

function isLineupSideAvailable(side, name) {
  return !lineupSidePicks(side) || !lineupSideUnavailable(side).has(name);
}

// The names chemistry views hide while the lab is open — the Top Duos table
// and the partner table in a player modal opened over it — so a captain only
// sees pairings they can actually field. Empty anywhere else on the site.
function lineupHiddenNames() {
  if (!elements.lineupView || elements.lineupView.hidden) return new Set();
  return lineupUnavailable();
}

// Every one of Team A's matches for the whole season, earliest week first —
// whether it's finished, still to come, or has no lineups posted yet at all —
// followed by any playoff matches, earliest round first. Playoff entries are
// copies flagged `playoff` (their `round` is not a week number, so they can't
// be told apart by week). A matchup is addressed by its position in this exact
// list (matchupIndex), never by week number: a team can have two matches filed
// under the same week (a makeup alongside the regular slate), which made a
// by-week lookup resolve to the wrong one. Playoffs go last so a regular-season
// index means the same match before and after the bracket is drawn.
function lineupSeasonMatchesForTeam(teamName) {
  const involves = (match) => match.home === teamName || match.away === teamName;
  const regular = (DATA.matches || [])
    .filter(involves)
    .sort((a, b) => a.week - b.week);
  const playoffs = (DATA.playoffs || [])
    .filter(involves)
    .sort((a, b) => (a.round || 1) - (b.round || 1))
    .map((match) => ({ ...match, playoff: true }));
  return [...regular, ...playoffs];
}

// "Week 3" for a regular-season match, the bracket's own round name
// ("Playoffs", "Semifinals", …) for a playoff one.
function lineupMatchLabel(match) {
  return match.playoff ? playoffRoundLabel(match.round) : `Week ${match.week}`;
}

// The sensible matchup to land on when nothing else has been chosen yet: the
// earliest match Team A hasn't played, so opening the lab defaults to "who do
// we play next" regardless of whether that match's lineups are posted. If the
// season's already finished, falls back to the last match played.
function lineupDefaultMatchupIndex(teamName) {
  const matches = lineupSeasonMatchesForTeam(teamName);
  if (!matches.length) return null;
  const nextIndex = matches.findIndex((match) => !match.complete);
  return nextIndex === -1 ? matches.length - 1 : nextIndex;
}

function lineupPairFromMatch(match, teamName, gameIndex) {
  if (!match || !match.games?.[gameIndex]) return ['', ''];
  const game = match.games[gameIndex];
  const pair = match.home === teamName ? game.h : game.a;
  return [pair?.[0] || '', pair?.[1] || ''];
}

// Builds games for the currently selected matchup. When that match already
// has posted lineups, they come straight from it. When it doesn't yet (a
// future week nobody's posted for), the game-type/count "shape" is borrowed
// from any other match that does have games, but both sides still start
// blank — lineupPairFromMatch already returns blank for a match with no
// games array at all, so borrowing the shape never leaks another match's
// actual players into this one.
//
// A playoff match borrows from another playoff match first: a bracket can play
// a different format from the regular season, and a posted playoff lineup is
// the best evidence of it. That includes its tiebreak round (isTiebreakGame):
// a playoff match still to be played whose posted games stop short of one gets
// the borrowed round's games appended, blank, since its captains are expected
// to set those pairs too and the posted lineup just doesn't have them yet.
// Last season's match format (DATA.meta.lineupFormat, see
// _cpl/modules/lineup-format.js), standing in for a posted lineup until the
// division has one: before then there is nothing in it to copy the games
// from. Null once any lineup is posted, or for a format the compiler did not
// supply.
function lineupAssumedFormat() {
  const format = DATA.meta.lineupFormat;
  if (!format || !Array.isArray(format.games) || !format.games.length) return null;
  const posted = [...(DATA.matches || []), ...(DATA.playoffs || [])].some((m) => m.games?.length);
  return posted ? null : format;
}

const LINEUP_GAME_TYPE_WORDS = { mixed: 'mixed', female: "women's", male: "men's" };

// "16 mixed, 8 women's and 8 men's games", in the order the types first appear.
function describeLineupFormat(games) {
  const counts = new Map();
  for (const type of games) counts.set(type, (counts.get(type) || 0) + 1);
  const parts = [...counts].map(([type, count]) => `${count} ${LINEUP_GAME_TYPE_WORDS[type] || type}`);
  const list = parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}` : parts[0];
  return `${list} games`;
}

function lineupGamesFromMatchup(match, teamA, teamB) {
  const donors = match?.playoff ? [...(DATA.playoffs || []), ...(DATA.matches || [])] : (DATA.matches || []);
  const assumed = lineupAssumedFormat();
  const shape = match?.games?.length ? match
    : donors.find((m) => m.games?.length)
      || (assumed ? { games: assumed.games.map((t) => ({ t })) } : null);
  if (!shape) return [];
  const games = shape.games.map((game, index) => ({
    type: game.t,
    a: lineupPairFromMatch(match, teamA, index),
    b: lineupPairFromMatch(match, teamB, index),
    tb: isTiebreakGame(game),
  }));
  if (match?.playoff && !match.complete && !games.some(isTiebreakGame)) {
    const round = (DATA.playoffs || []).find((m) => m.games?.some(isTiebreakGame))?.games.filter(isTiebreakGame) || [];
    for (const game of round) games.push({ type: game.t, a: ['', ''], b: ['', ''], tb: true });
  }
  return games;
}

// The one place lineupLabState.games gets (re)built, so every caller —
// ensureLineupLabState, the matchup dropdown, "Reload this lineup", switching
// teams — rebuilds a given matchupIndex the same way. Team B is always this
// matchup's actual opponent; there's no independent Team B to resolve.
// Team B comes from the match itself, not lineupLabState.teamB: when the
// matchup dropdown changes, this runs before ensureLineupLabState has caught
// teamB up, and the stale name made lineupPairFromMatch hand Team A's own
// players to the opponent's side.
function rebuildLineupLabGames() {
  const { teamA, matchupIndex } = lineupLabState;
  if (matchupIndex == null) return [];
  const match = lineupSeasonMatchesForTeam(teamA)[matchupIndex];
  if (!match) return [];
  const teamB = match.home === teamA ? match.away : match.home;
  return lineupGamesFromMatchup(match, teamA, teamB);
}

function ensureLineupLabState() {
  const teamNames = DATA.teams.map((team) => team.name);
  if (!teamNames.includes(lineupLabState.teamA)) lineupLabState.teamA = teamNames[0] || '';
  const matches = lineupSeasonMatchesForTeam(lineupLabState.teamA);
  if (lineupLabState.matchupIndex == null || !matches[lineupLabState.matchupIndex]) {
    lineupLabState.matchupIndex = lineupDefaultMatchupIndex(lineupLabState.teamA);
  }
  const match = lineupLabState.matchupIndex == null ? null : matches[lineupLabState.matchupIndex];
  lineupLabState.teamB = match ? (match.home === lineupLabState.teamA ? match.away : match.home) : '';
  if (!lineupLabState.games.length) lineupLabState.games = rebuildLineupLabGames();
}

// DATA.teams is standings order (division rank), the right order for a
// standings table but not for finding a team by name in a dropdown — sorted
// alphabetically here instead, same as any other name picker on the page.
function lineupTeamOptions(selected) {
  return DATA.teams
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((team) => (
      `<option value="${escapeHtml(team.name)}"${team.name === selected ? ' selected' : ''}>${escapeHtml(team.name)}</option>`
    )).join('');
}

// One option per Team A's own match, for the whole season (see
// lineupSeasonMatchesForTeam), named by the actual opponent rather than a
// bare week number — regenerated every render, since the list is specific to
// whichever team is currently Team A. Choosing one of these is what picks
// Team B; there's no separate Team B control.
//
// Once Team A has a playoff match, the list splits into "Regular season" and
// "Playoffs" groups so the bracket doesn't read as more weeks.
function lineupMatchupOptions() {
  const matches = lineupSeasonMatchesForTeam(lineupLabState.teamA);
  const option = (match, index) => {
    const opponent = match.home === lineupLabState.teamA ? match.away : match.home;
    const status = match.complete ? '' : match.games?.length ? ' — posted, not yet played' : ' — not yet posted';
    return `<option value="${index}"${lineupLabState.matchupIndex === index ? ' selected' : ''}>${escapeHtml(lineupMatchLabel(match))} vs ${escapeHtml(opponent)}${status}</option>`;
  };
  const options = matches.map((match, index) => ({ match, html: option(match, index) }));
  if (!matches.some((match) => match.playoff)) return options.map(({ html }) => html).join('');
  const group = (label, entries) => (
    entries.length ? `<optgroup label="${label}">${entries.map(({ html }) => html).join('')}</optgroup>` : ''
  );
  return group('Regular season', options.filter(({ match }) => !match.playoff))
    + group('Playoffs', options.filter(({ match }) => match.playoff));
}

function lineupExpectedGender(gameType, slotIndex) {
  if (gameType === 'female') return 'Female';
  if (gameType === 'male') return 'Male';
  if (gameType === 'mixed') return slotIndex === 0 ? 'Female' : 'Male';
  return '';
}

function lineupRatingText(name) {
  const rating = resolvePlayerRating(name);
  if (!rating) return 'no rating';
  return `${formatSignedValue(rating.rating, 1)}${rating.estimated ? ' est.' : ''}`;
}

// Team A's dropdowns list only available players, and so do Team B's while
// their side is open (see lineupSidePicks). One already in a slot stays
// listed (marked) rather than silently vanishing from the grid — unchecking
// someone shouldn't rewrite a lineup behind the captain's back; the rule check
// above the grid flags it instead.
function lineupPlayerOptions(teamName, gameType, slotIndex, selected, side) {
  const expectedGender = lineupExpectedGender(gameType, slotIndex);
  const roster = lineupRoster(teamName)
    .filter((player) => isLineupSideAvailable(side, player.name))
    .filter((player) => !expectedGender || player.gender === expectedGender)
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name));
  if (selected && !roster.some((player) => player.name === selected)) {
    roster.push(lineupPlayer(selected) || { name: selected, gender: '' });
  }
  return [
    '<option value="">TBD</option>',
    ...roster.map((player) => {
      const unavailable = !isLineupSideAvailable(side, player.name) ? ' — unavailable' : '';
      return `<option value="${escapeHtml(player.name)}"${player.name === selected ? ' selected' : ''}>${escapeHtml(player.name)} (${escapeHtml(lineupRatingText(player.name))})${unavailable}</option>`;
    }),
  ].join('');
}

function lineupPairKey(pair) {
  if (!pair?.[0] || !pair?.[1] || pair[0] === pair[1]) return '';
  return pair.slice().sort((a, b) => a.localeCompare(b)).join('\u0000');
}

// The weekly pair limit counts the regular games only: a tiebreak round is
// extra pairs on top of them, so repeating a pair there breaks nothing.
function lineupPairCounts(side) {
  const counts = new Map();
  for (const game of lineupLabState.games) {
    if (isTiebreakGame(game)) continue;
    const key = lineupPairKey(game[side]);
    if (key) counts.set(key, (counts.get(key) || 0) + 1);
  }
  return counts;
}

function lineupPairViolations(side, teamName, counts) {
  return [...counts.entries()]
    .filter(([, count]) => count > LINEUP_PAIR_LIMIT)
    .map(([key, count]) => ({ teamName, pair: key.split('\u0000'), count, side }));
}

// Which round (0-based) a game index falls in — see LINEUP_ROUND_SIZE.
function lineupRoundIndex(gameIndex) {
  return Math.floor(gameIndex / LINEUP_ROUND_SIZE);
}

// Counts each player's appearances within their own round, for one side.
// Returns both the violation list (for the summary panel) and a lookup set
// keyed "round\u0000name" (for flagging the exact <select>s at fault) so the
// two stay in sync from one pass over the games instead of two.
function lineupRoundConflicts(side, teamName) {
  const byRound = new Map();
  lineupLabState.games.forEach((game, index) => {
    const round = lineupRoundIndex(index);
    const counts = byRound.get(round) || new Map();
    for (const name of game[side] || []) {
      if (name) counts.set(name, (counts.get(name) || 0) + 1);
    }
    byRound.set(round, counts);
  });
  const violations = [];
  const conflictKeys = new Set();
  for (const [round, counts] of byRound) {
    const tiebreak = isTiebreakGame(lineupLabState.games[round * LINEUP_ROUND_SIZE]);
    for (const [name, count] of counts) {
      if (count > 1) {
        violations.push({ teamName, side, round, name, count, tiebreak });
        conflictKeys.add(`${round}\u0000${name}`);
      }
    }
  }
  return { violations, conflictKeys };
}

function renderLineupPair(teamName, pair, gameType, gameIndex, side, pairCounts, roundConflictKeys, { tiebreak = false } = {}) {
  const pairCount = pairCounts.get(lineupPairKey(pair)) || 0;
  const violatesPairLimit = !tiebreak && pairCount > LINEUP_PAIR_LIMIT;
  const round = lineupRoundIndex(gameIndex);
  return `<div class="lineup-pair${violatesPairLimit ? ' lineup-pair-over-limit' : ''}">
    ${[0, 1].map((slotIndex) => {
      const selected = pair[slotIndex] || '';
      const gender = lineupExpectedGender(gameType, slotIndex);
      const roundConflict = !!selected && roundConflictKeys.has(`${round}\u0000${selected}`);
      const unavailable = !!selected && !isLineupSideAvailable(side, selected);
      const title = roundConflict ? 'Also playing another game in this round' : unavailable ? 'Marked unavailable' : '';
      return `<label>
        <span>${gender === 'Female' ? 'Woman' : gender === 'Male' ? 'Man' : `Player ${slotIndex + 1}`}</span>
        <select class="lineup-slot${roundConflict || unavailable ? ' lineup-slot-round-conflict' : ''}" data-game="${gameIndex}" data-side="${side}" data-slot="${slotIndex}" aria-label="${escapeHtml(teamName)} game ${gameIndex + 1} ${gender || `player ${slotIndex + 1}`}"${title ? ` title="${title}"` : ''}>
          ${lineupPlayerOptions(teamName, gameType, slotIndex, selected, side)}
        </select>
      </label>`;
    }).join('')}
    ${violatesPairLimit ? `<span class="lineup-pair-warning">Pair used ${pairCount}× — weekly maximum is ${LINEUP_PAIR_LIMIT}</span>` : ''}
  </div>`;
}

function lineupGameProjection(game) {
  const duplicateA = game.a[0] && game.a[0] === game.a[1];
  const duplicateB = game.b[0] && game.b[0] === game.b[1];
  if (duplicateA || duplicateB) {
    return { ...INCOMPLETE_PROJECTION, invalid: true };
  }
  return projectPendingGame(game.a, game.b);
}

// For a game where exactly one side has a full pair chosen and the other
// hasn't been touched at all: that pair's raw combined rating. Not a
// projection — there's no real opponent pair to project against — just the
// one piece of real information available, meant to be read alongside every
// other game with the same signal (see lineupKnownPairRanks) rather than on
// its own. Null whenever that isn't the shape of this game — both sides
// blank, both set, or a side only half-filled.
function lineupKnownPairRating(game) {
  const aBlank = !game.a[0] && !game.a[1];
  const bBlank = !game.b[0] && !game.b[1];
  let pair;
  if (isPairPosted(game.a) && bBlank) pair = game.a;
  else if (isPairPosted(game.b) && aBlank) pair = game.b;
  else return null;
  const ratings = pair.map(resolvePlayerRating);
  if (ratings.some((rating) => !rating)) return null;
  // This pair's own chemistry counts here too — it's real signal about this
  // specific pair, independent of who winds up on the other side.
  const synergy = pairSynergyFor(pair[0], pair[1]);
  return {
    rating: Math.round((ratings[0].rating + ratings[1].rating + (synergy?.synergy || 0)) * 10) / 10,
    estimated: ratings.some((rating) => rating.estimated),
    synergy,
  };
}

// Ranks every game's lineupKnownPairRating against each other, strongest
// combined rating first — the closest thing to "easier/harder" available
// when there's no real opponent to project against: a raw number on its own
// doesn't say much, but where it falls among this same matchup's other
// known-but-unopposed pairs does. Returns a Map from game index to
// { rank, total }; a game with no known-pair rating simply isn't in it.
function lineupKnownPairRanks(games) {
  const known = games
    .map((game, index) => ({ index, entry: lineupKnownPairRating(game) }))
    .filter(({ entry }) => entry)
    .sort((x, y) => y.entry.rating - x.entry.rating);
  return new Map(known.map(({ index }, rank) => [index, { rank: rank + 1, total: known.length }]));
}

function lineupTypeBadge(gameType) {
  const [label, className] = GAME_TYPE_LABELS[gameType] || ['GAME', ''];
  return `<span class="pill ${className}">${label}</span>`;
}

function lineupUsage(teamName, side) {
  const counts = new Map(lineupRoster(teamName).map((player) => [player.name, 0]));
  for (const game of lineupLabState.games) {
    for (const name of game[side] || []) {
      if (name && counts.has(name)) counts.set(name, counts.get(name) + 1);
    }
  }
  return counts;
}

// Same rating a hypothetical pairing is scored on (resolvePlayerRating, with
// its DUPR stand-in for anyone with no games in this division yet), styled
// the way every other table on the dashboard styles a rating: signed, color
// by direction, and a DUPR pill when it's standing on that stand-in rather
// than a real one.
function renderLineupRatingCell(player) {
  const rating = resolvePlayerRating(player.name);
  if (!rating) return EMPTY_VALUE;
  const className = rating.rating >= 0 ? 'pos-diff' : 'neg-diff';
  const title = rating.estimated ? 'Estimated from DUPR' : `${player.ratingGames} games`;
  return `<span class="rating ${className}" title="${escapeHtml(title)}">${formatSignedValue(rating.rating, 1)}</span>${renderEstimateTag(rating.estimated)}`;
}

// Team A's roster (side 'a') doubles as the availability picker: a checkbox
// beside each name (in the name cell, not a column of its own, so the table
// still fits half the page), and the header counts and averages only who's
// available. Team B's is ordered by what the captain needs to know about the
// other team: who's in their lineup first, then everyone sitting, under a
// divider. It's read-only once posted; while their side is open it gets
// checkboxes too, for who a simulated lineup may use (lineupOppUnavailable).
function renderLineupRoster(teamName, side) {
  const usage = lineupUsage(teamName, side);
  const picker = lineupSidePicks(side);
  const ordered = side === 'b';
  const playing = (player) => (usage.get(player.name) || 0) > 0;
  const roster = lineupRoster(teamName).slice().sort((a, b) => (
    (ordered ? Number(playing(b)) - Number(playing(a)) : 0)
    || a.gender.localeCompare(b.gender) || a.name.localeCompare(b.name)
  ));
  const sittingFrom = ordered ? roster.findIndex((player) => !playing(player)) : -1;
  const available = picker ? roster.filter((player) => isLineupSideAvailable(side, player.name)) : roster;
  const averageDuprValues = available
    .map((player) => DUPR_RATINGS[player.playerId]?.rating)
    .filter((rating) => Number.isFinite(rating));
  const averageDupr = averageDuprValues.length
    ? averageDuprValues.reduce((sum, rating) => sum + rating, 0) / averageDuprValues.length
    : null;
  const rows = roster.map((player, index) => {
    const isAvailable = isLineupSideAvailable(side, player.name);
    const checkbox = picker
      ? `<input type="checkbox" class="lineup-available" data-side="${side}" data-player-name="${escapeHtml(player.name)}"${isAvailable ? ' checked' : ''} aria-label="${escapeHtml(player.name)} is available" title="${side === 'b' ? 'May play in a simulated lineup' : 'Available for this matchup'}">`
      : '';
    // Only once anyone is playing: with no lineup posted, every row is
    // "sitting" and a divider above all of them would say nothing.
    const divider = index === sittingFrom && sittingFrom > 0
      ? `<tr class="lineup-sitting-divider"><td colspan="5" class="l">Not in lineup</td></tr>`
      : '';
    const rowClass = [
      isAvailable ? '' : 'lineup-unavailable',
      ordered && sittingFrom > 0 && !playing(player) ? 'lineup-sitting' : '',
    ].filter(Boolean).join(' ');
    return `${divider}
    <tr${rowClass ? ` class="${rowClass}"` : ''}>
      <td class="l">${checkbox}${renderPlayerName(player)}</td>
      <td>${player.gender === 'Female' ? 'W' : 'M'}</td>
      <td>${renderLineupRatingCell(player)}</td>
      <td>${renderCell(player, 'dupr')}</td>
      <td>${usage.get(player.name) || 0}</td>
    </tr>`;
  }).join('');
  const countLabel = picker
    ? `${available.length} of ${roster.length} available`
    : sittingFrom > 0 ? `${sittingFrom} in lineup of ${roster.length}` : `${roster.length} players`;
  const preset = picker ? lineupAvailabilityPreset(side) : null;
  const bulkButton = (action, label, title = '') => (
    `<button type="button" data-lineup-action="${action}" data-side="${side}"${preset === action ? ' class="active" aria-pressed="true"' : ' aria-pressed="false"'}${title ? ` title="${title}"` : ''}>${label}</button>`
  );
  const bulk = picker
    ? `<span class="lineup-available-bulk">${bulkButton('available-all', 'All')}${bulkButton('available-no-subs', 'No subs', 'Everyone on the roster except outside subs')}${bulkButton('available-none', 'None')}</span>`
    : '';
  return `<section class="lineup-roster" style="--team-color:${getTeamColor(teamName)}">
    <div class="lineup-roster-head">
      <h3>${escapeHtml(teamName)}</h3>
      <span>${countLabel}${averageDupr == null ? '' : ` • Avg DUPR ${averageDupr.toFixed(3)}`}${bulk}</span>
    </div>
    <div class="scroll lineup-roster-table-wrap">
      <table class="lineup-roster-table">
        <thead><tr><th class="l">${picker ? 'Available' : 'Player'}</th><th></th><th>Rating</th><th>DUPR</th><th title="Games in this lineup">Games</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  </section>`;
}

// The dashboard's Top Duos table, narrowed to the two teams in this matchup.
// A <details> rather than a collapsible .msec: the lab has no contents strip,
// and this starts closed, the opposite of the dashboard's sections, so it gets
// its own remembered flag instead of a slot in prefs.collapsed. Every change in
// the lab re-renders the whole view, so the open state has to live somewhere
// other than the element — see handleLineupDuosToggle.
function renderLineupDuos(teamA, teamB) {
  const teams = new Set([teamA, teamB].filter(Boolean));
  // Only Team A's unavailable players are hidden — the opponent's duos are
  // context, not choices.
  const hidden = lineupUnavailable();
  const duos = (DATA.duos || []).filter((duo) => teams.has(duo.team)
    && !(duo.team === teamA && (hidden.has(duo.a) || hidden.has(duo.b))));
  const table = renderDuoTable('lineup', duos, {
    emptyMessage: 'Neither team has a pair with 3+ games together yet.',
  });
  return `<details class="lineup-duos"${prefs.lineupDuosOpen ? ' open' : ''}>
    <summary>
      <span class="lineup-duos-title">Top duos</span>
      <span class="lineup-duos-tag">${duos.length} ${pluralize(duos.length, 'pair', 'pairs')} • chemistry — how much a pair beats the result their four ratings predict, per game (min 3 games together)</span>
    </summary>
    <div class="panel scroll lineup-duos-wrap">
      ${table}
    </div>
  </details>`;
}

// <details> toggles don't bubble, so this is registered in the capture phase.
// Re-rendering with `open` fires a toggle too; writing the same value back is
// harmless.
function handleLineupDuosToggle(event) {
  if (!event.target.classList?.contains('lineup-duos')) return;
  if (Boolean(prefs.lineupDuosOpen) === event.target.open) return;
  writePrefs({ lineupDuosOpen: event.target.open });
}

// ── Auto lineups ──
// For the captain setting their lineup second: the opponent's games are
// fixed, and the question is which of our available pairs to put where. One
// objective — the chance of winning the match — rather than a choice of
// counting rules: maximizing it plays safe when we're the favourite (turn as
// many games as possible into ones we're at least even in) and stacks when
// we're the underdog (concede some games to make sure of the rest), without
// the captain having to know which they are. It plays by the league's own rules
// (gendered slots, one game per round per player, a pair at most twice a week)
// plus the captain's playing-time band. A playoff tiebreak round is planned
// too, as what it is: games that decide the match only from an even split,
// outside the pair limit and the playing-time band.
const LINEUP_AUTO_MODES = [
  {
    id: 'best',
    title: 'Best chance to win',
    blurb: 'The lineup most likely to win the match from your available players. Plays it safe as the favourite, stacks as the underdog.',
  },
];

// Chance the pair with an expected margin of `margin` points wins the game:
// a logistic curve, 1 / (1 + e^(-k·margin)). k was fitted by maximum
// likelihood on every completed, non-forfeit game in the archive (about
// 51,000) using each player's rating as of the week *before* the game — the
// same position the lab is in, projecting next week from ratings so far. Fitted
// on end-of-season ratings instead, k comes out near 0.45: overconfident,
// because those ratings were built from the very games being predicted. With
// 0.32 the predicted and actual win rates agree to within a point in every
// band (54% under a 1-point margin, 63% at 1–2.5, 76% at 2.5–5, 90% beyond).
const LINEUP_WIN_CURVE = 0.32;

function lineupGameWinChance(margin) {
  if (margin == null) return 0.5;
  return 1 / (1 + Math.exp(-LINEUP_WIN_CURVE * margin));
}

// Chance of winning the match from each game's win chance, assuming games are
// independent: the probability of taking more than half of them. Exactly half
// goes to total points in the regular season, called a coin flip here; in a
// playoff it goes to the tiebreak round — the games `tiebreak` flags (one
// boolean per game) — and that round's own chance of a majority. Returns
// { chance, expected }: expected games won, the standings tiebreak (game win
// ratio), counts a tiebreak game only as often as the round gets played.
function lineupMatchWinChance(chances, tiebreak = []) {
  const regular = chances.filter((_, index) => !tiebreak[index]);
  const extra = chances.filter((_, index) => tiebreak[index]);
  let dist = [1];
  for (const p of regular) {
    const next = new Array(dist.length + 1).fill(0);
    for (let won = 0; won < dist.length; won++) {
      next[won] += dist[won] * (1 - p);
      next[won + 1] += dist[won] * p;
    }
    dist = next;
  }
  const n = regular.length;
  const decider = extra.length ? lineupMatchWinChance(extra).chance : 0.5;
  let chance = 0;
  let level = 0;
  for (let won = 0; won <= n; won++) {
    if (won * 2 > n) chance += dist[won];
    else if (won * 2 === n) level = dist[won];
  }
  const sum = (list) => list.reduce((total, p) => total + p, 0);
  return { chance: chance + level * decider, expected: sum(regular) + level * sum(extra) };
}

const LINEUP_PAIR_LIMIT = 2;

// A small seeded PRNG (mulberry32), so the same inputs always produce the same
// lineup: a captain toggling between modes shouldn't see a different answer
// every time they come back to one.
function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6D2B79F5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(text) {
  let hash = 2166136261;
  for (let index = 0; index < text.length; index++) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

// The per-player games band for each pool of players. A pool is a gender when
// every slot names one (a woman's slot can only take a woman, so women share
// the women's slots between them), or 'any' when some slot doesn't. flex 0 is
// an even split — floor/ceil of slots ÷ players — and each step widens the band
// by one game on both ends, until at maxFlex it spans 0..rounds: no limit.
function lineupPlayTimeBands(slotGenders, players, flex) {
  const rounds = Math.ceil(slotGenders.length / LINEUP_ROUND_SIZE);
  const anySlots = slotGenders.some((genders) => genders.some((gender) => !gender));
  const poolOf = (player) => (anySlots ? 'any' : player.gender);
  const slots = {};
  for (const genders of slotGenders) {
    for (const gender of genders) {
      const pool = anySlots ? 'any' : gender;
      slots[pool] = (slots[pool] || 0) + 1;
    }
  }
  const sizes = {};
  for (const player of players) sizes[poolOf(player)] = (sizes[poolOf(player)] || 0) + 1;
  const bands = {};
  let maxFlex = 0;
  for (const [pool, count] of Object.entries(slots)) {
    const size = sizes[pool] || 0;
    const evenLow = size ? Math.floor(count / size) : 0;
    const evenHigh = size ? Math.ceil(count / size) : 0;
    maxFlex = Math.max(maxFlex, evenLow, rounds - evenHigh);
    bands[pool] = {
      slots: count,
      players: size,
      lo: Math.max(0, evenLow - flex),
      hi: Math.min(rounds, evenHigh + flex),
    };
  }
  return { bands, poolOf, rounds, maxFlex };
}

// Fills every slot of one side of a match from `players`, against fixed
// opponents. Pure — everything it needs comes in on `spec` — so tests can drive
// it directly:
//   slotGenders  per game, [gender of slot 0, gender of slot 1] ('' = anyone)
//   oppStrength  per game, the opponent pair's rating sum plus chemistry
//   oppRated     per game, false when an opponent has no rating at all
//   players      [{ name, gender, rating, rated }]
//   synergy(i,j) chemistry for players i and j as a pair (0 when unknown)
//   bands, poolOf  from lineupPlayTimeBands (on the regular games alone)
//   tiebreak     optional: per game, true for a playoff tiebreak game — left
//                out of the pair limit and the bands, and scored as the
//                decider of an even split (see lineupMatchWinChance)
//   oppSamples   optional: [{ strength, rated }] per simulated opponent lineup,
//                each like oppStrength / oppRated. When given, a game's win
//                chance is its average across them instead (see
//                lineupOpponentSamples) — independent games, so the match
//                chance this maximizes is an approximation of the average
//                match chance lineupLineupChance reports.
// Returns { pairs } (one [name, name] per game, in slot order) or { error }.
//
// Simulated annealing over a few seeded restarts, maximizing the chance of
// winning the match (lineupMatchWinChance), with expected games won as a small
// tiebreak: once a match is all but won or all but lost, the chance barely
// moves and the game record — the standings tiebreak — is what's left to play
// for.
function optimizeLineup(spec) {
  const {
    slotGenders, oppStrength, oppRated, oppSamples, players, synergy, bands, poolOf,
    roundSize = LINEUP_ROUND_SIZE, pairLimit = LINEUP_PAIR_LIMIT, seed = 1,
    restarts = 3, iterations = 4000, tiebreak = [],
  } = spec;
  const gameCount = slotGenders.length;
  const playerCount = players.length;
  if (!gameCount) return { error: 'This matchup has no games to fill.' };
  const isTiebreak = (game) => Boolean(tiebreak[game]);
  const tiebreakFlags = slotGenders.map((_, game) => isTiebreak(game));
  const tiebreakGames = tiebreakFlags.flatMap((flag, game) => (flag ? [game] : []));
  // The games-won distribution covers the regular games only; the tiebreak
  // round is scored on top of it (valueOfDist).
  const regularCount = gameCount - tiebreakGames.length;
  const roundOfGame = Array.from({ length: gameCount }, (_, game) => Math.floor(game / roundSize));
  const roundOf = (game) => roundOfGame[game];
  const roundCount = roundOf(gameCount - 1) + 1;

  const eligible = (player, game, slot) => {
    const gender = slotGenders[game][slot];
    return !gender || players[player].gender === gender;
  };

  // Every round needs enough of each gender on the court at once.
  for (let round = 0; round < roundCount; round++) {
    const need = {};
    for (let game = round * roundSize; game < Math.min(gameCount, (round + 1) * roundSize); game++) {
      for (const gender of slotGenders[game]) need[gender || 'any'] = (need[gender || 'any'] || 0) + 1;
    }
    let gendered = 0;
    for (const [gender, count] of Object.entries(need)) {
      if (gender === 'any') continue;
      gendered += count;
      const have = players.filter((player) => player.gender === gender).length;
      if (have < count) {
        const word = gender === 'Female' ? pluralize(count, 'woman', 'women') : pluralize(count, 'man', 'men');
        return { error: `Each round needs ${count} ${word} available; only ${have} ${have === 1 ? 'is' : 'are'}.` };
      }
    }
    if (playerCount < gendered + (need.any || 0)) {
      return { error: `Each round needs ${gendered + (need.any || 0)} players available; only ${playerCount} are.` };
    }
  }

  const band = (player) => bands[poolOf(players[player])] || { lo: 0, hi: roundCount };
  // Pair strength (both ratings plus their chemistry), precomputed: the inner
  // loop asks for it on every move.
  const strength = Array.from({ length: playerCount }, (_, i) => (
    Array.from({ length: playerCount }, (__, j) => players[i].rating + players[j].rating + (i === j ? 0 : synergy(i, j)))
  ));
  // A game with anyone unrated in it is a coin flip, the same as
  // lineupLineupChance scores it: there's no margin to project.
  const chanceAgainst = (pair, game, strengthOf, ratedOf) => (
    players[pair[0]].rated === false || players[pair[1]].rated === false || ratedOf?.[game] === false
      ? 0.5
      : lineupGameWinChance(Math.round((strength[pair[0]][pair[1]] - strengthOf[game]) * 10) / 10)
  );
  let chanceOf = (pair, game) => chanceAgainst(pair, game, oppStrength, oppRated);
  if (oppSamples?.length) {
    // Averaged over every sample, memoized: the inner loop asks for the same
    // pair in the same game over and over.
    const memo = new Float64Array(playerCount * playerCount * gameCount).fill(-1);
    chanceOf = (pair, game) => {
      const slot = (pair[0] * playerCount + pair[1]) * gameCount + game;
      if (memo[slot] < 0) {
        let sum = 0;
        for (const sample of oppSamples) sum += chanceAgainst(pair, game, sample.strength, sample.rated);
        memo[slot] = sum / oppSamples.length;
      }
      return memo[slot];
    };
  }
  const PAIR_PENALTY = 4;
  const EXPECTED_WEIGHT = 0.002;
  const pairKey = (a, b) => (a < b ? a * playerCount + b : b * playerCount + a);
  // The distribution of games won is kept up to date move by move rather than
  // rebuilt: adding one game is a single pass, and so is taking one out — in
  // whichever direction keeps it numerically stable (dividing by the larger of
  // p and 1 − p). Rebuilt from scratch every so often anyway, so rounding can't
  // pile up over thousands of moves.
  const addGame = (dist, p) => {
    for (let won = regularCount; won > 0; won--) dist[won] = dist[won] * (1 - p) + dist[won - 1] * p;
    dist[0] *= 1 - p;
  };
  const removeGame = (dist, p) => {
    if (p <= 0.5) {
      dist[0] /= 1 - p;
      for (let won = 1; won <= regularCount; won++) dist[won] = (dist[won] - dist[won - 1] * p) / (1 - p);
    } else {
      let above = 0;
      for (let won = regularCount; won >= 1; won--) {
        const value = (dist[won] - above * (1 - p)) / p;
        dist[won] = above;
        above = value;
      }
      dist[0] = above;
    }
  };
  // Two scales for the same objective. The match chance itself is flat near 0
  // and 1 — an underdog at 3% or a favourite at 97% barely moves it with any one
  // change — so the search wanders there. Its log-odds stretch exactly those
  // ends, but squeeze the middle. Neither wins everywhere, so restarts take
  // turns, and the lineups they find are compared on the chance itself.
  // `tiebreakChances` are the current win chances of the tiebreak games, if
  // any: an even split of the regular games goes to them rather than a coin
  // flip, and they add to the expected games won only as often as that happens.
  const valueOfDist = (dist, expected, logOdds, tiebreakChances) => {
    let chance = 0;
    for (let won = 0; won <= regularCount; won++) {
      if (won * 2 > regularCount) chance += dist[won];
      else if (won * 2 === regularCount) {
        const decider = tiebreakChances.length ? lineupMatchWinChance(tiebreakChances).chance : 0.5;
        chance += dist[won] * decider;
        expected += dist[won] * tiebreakChances.reduce((sum, p) => sum + p, 0);
      }
    }
    if (logOdds) {
      const clamped = Math.min(1 - 1e-12, Math.max(1e-12, chance));
      return Math.log(clamped / (1 - clamped)) + 10 * EXPECTED_WEIGHT * expected;
    }
    return chance + EXPECTED_WEIGHT * expected;
  };

  const random = seededRandom(seed);
  const randomInt = (n) => Math.floor(random() * n);
  const roundGames = Array.from({ length: roundCount }, (_, round) => {
    const games = [];
    for (let game = round * roundSize; game < Math.min(gameCount, (round + 1) * roundSize); game++) games.push(game);
    return games;
  });
  const gamesInRound = (round) => roundGames[round];

  let bestAssign = null;
  let bestScore = null;

  for (let restart = 0; restart < restarts; restart++) {
    // Start: rotate through the roster round by round, always seating whoever
    // has played least so far (random among ties). That alone lands every
    // player within one game of an even split, i.e. inside any band.
    const assign = Array.from({ length: gameCount }, () => [0, 0]);
    const counts = new Array(playerCount).fill(0);
    const inRound = Array.from({ length: roundCount }, () => new Array(playerCount).fill(false));
    for (let round = 0; round < roundCount; round++) {
      const slots = [];
      for (const game of gamesInRound(round)) slots.push([game, 0], [game, 1]);
      // Gendered slots first, so an 'any' slot can't take the last woman.
      slots.sort((x, y) => Number(!slotGenders[x[0]][x[1]]) - Number(!slotGenders[y[0]][y[1]]) || random() - 0.5);
      for (const [game, slot] of slots) {
        let pick = -1;
        let pickCount = Infinity;
        let ties = 0;
        for (let player = 0; player < playerCount; player++) {
          if (inRound[round][player] || !eligible(player, game, slot)) continue;
          if (counts[player] < pickCount) {
            pick = player; pickCount = counts[player]; ties = 1;
          } else if (counts[player] === pickCount && random() < 1 / ++ties) {
            pick = player;
          }
        }
        assign[game][slot] = pick;
        if (!isTiebreak(game)) counts[pick]++;
        inRound[round][pick] = true;
      }
    }

    const pairCounts = new Map();
    let excess = 0;
    const addPair = (game) => {
      if (isTiebreak(game)) return;
      const key = pairKey(assign[game][0], assign[game][1]);
      const count = (pairCounts.get(key) || 0) + 1;
      pairCounts.set(key, count);
      if (count > pairLimit) excess++;
    };
    const removePair = (game) => {
      if (isTiebreak(game)) return;
      const key = pairKey(assign[game][0], assign[game][1]);
      const count = pairCounts.get(key);
      if (count > pairLimit) excess--;
      pairCounts.set(key, count - 1);
    };
    const chances = assign.map((pair, game) => chanceOf(pair, game));
    assign.forEach((_, game) => addPair(game));
    let dist;
    let expected;
    const rebuild = () => {
      dist = new Array(regularCount + 1).fill(0);
      dist[0] = 1;
      expected = 0;
      chances.forEach((p, game) => {
        if (isTiebreak(game)) return;
        addGame(dist, p);
        expected += p;
      });
    };
    const tiebreakChances = () => tiebreakGames.map((game) => chances[game]);
    const value = () => valueOfDist(dist, expected, logOdds, tiebreakChances());
    rebuild();
    const logOdds = restart % 2 === 0;
    // Temperatures on each scale's own terms: a single move typically shifts
    // the chance by a point or a few, its log-odds by a tenth or so.
    const startTemp = logOdds ? 0.3 : 0.03;
    const endTemp = startTemp / 100;
    const penalty = (logOdds ? 50 : 1) * PAIR_PENALTY;
    let current = value() - penalty * excess;

    // changes: [[game, slot, player]]. Returns the reverse change list.
    const apply = (changes) => {
      const games = [...new Set(changes.map(([game]) => game))];
      for (const game of games) removePair(game);
      const undo = changes.map(([game, slot]) => [game, slot, assign[game][slot]]);
      for (const [game, slot] of changes) {
        const player = assign[game][slot];
        if (!isTiebreak(game)) counts[player]--;
        inRound[roundOf(game)][player] = false;
      }
      for (const [game, slot, player] of changes) {
        assign[game][slot] = player;
        if (!isTiebreak(game)) counts[player]++;
        inRound[roundOf(game)][player] = true;
      }
      for (const game of games) {
        addPair(game);
        const p = chanceOf(assign[game], game);
        if (!isTiebreak(game)) {
          removeGame(dist, chances[game]);
          addGame(dist, p);
          expected += p - chances[game];
        }
        chances[game] = p;
      }
      current = value() - penalty * excess;
      return undo;
    };

    const propose = () => {
      const game = randomInt(gameCount);
      const slot = randomInt(2);
      const round = roundOf(game);
      const player = assign[game][slot];
      const kind = random();
      if (kind < 0.3) {
        // Swap two players between games in the same round.
        const others = gamesInRound(round);
        const other = others[randomInt(others.length)];
        const otherSlot = randomInt(2);
        if (other === game) return null;
        const swap = assign[other][otherSlot];
        if (!eligible(player, other, otherSlot) || !eligible(swap, game, slot)) return null;
        return [[game, slot, swap], [other, otherSlot, player]];
      }
      if (kind < 0.5) {
        // Swap two whole pairs between games of the same shape in a round —
        // the move that reassigns which of our pairs faces which of theirs.
        const others = gamesInRound(round);
        const other = others[randomInt(others.length)];
        if (other === game || slotGenders[other][0] !== slotGenders[game][0] || slotGenders[other][1] !== slotGenders[game][1]) return null;
        const [a0, a1] = assign[game];
        const [b0, b1] = assign[other];
        return [[game, 0, b0], [game, 1, b1], [other, 0, a0], [other, 1, a1]];
      }
      // A player sitting this round comes in.
      const bench = [];
      for (let candidate = 0; candidate < playerCount; candidate++) {
        if (!inRound[round][candidate] && eligible(candidate, game, slot)) bench.push(candidate);
      }
      if (!bench.length) return null;
      const sub = bench[randomInt(bench.length)];
      // A tiebreak game counts toward nobody's band, so anyone may come in.
      if (isTiebreak(game)) return [[game, slot, sub]];
      if (kind < 0.75 && counts[player] - 1 >= band(player).lo && counts[sub] + 1 <= band(sub).hi) {
        return [[game, slot, sub]];
      }
      // Or, keeping everyone's game count unchanged: they trade places across
      // two rounds — the only way to move anyone when the band is tight. Never
      // with a tiebreak game, which would move a game in or out of the count.
      const trades = [];
      for (let other = 0; other < gameCount; other++) {
        const otherRound = roundOfGame[other];
        if (otherRound === round || inRound[otherRound][player] || isTiebreak(other)) continue;
        for (let otherSlot = 0; otherSlot < 2; otherSlot++) {
          if (assign[other][otherSlot] === sub && eligible(player, other, otherSlot)) trades.push([other, otherSlot]);
        }
      }
      if (!trades.length) return null;
      const [other, otherSlot] = trades[randomInt(trades.length)];
      return [[game, slot, sub], [other, otherSlot, player]];
    };

    let restartBest = null;
    let restartBestValue = -Infinity;
    for (let step = 0; step < iterations; step++) {
      const temp = startTemp * (endTemp / startTemp) ** (step / iterations);
      if (step % 500 === 499) {
        rebuild();
        current = value() - penalty * excess;
      }
      const changes = propose();
      if (!changes) continue;
      const before = current;
      const undo = apply(changes);
      const delta = current - before;
      if (delta >= 0 || random() < Math.exp(delta / temp)) {
        if (!excess && current > restartBestValue + 1e-12) {
          restartBestValue = current;
          restartBest = assign.map((pair) => pair.slice());
        }
      } else {
        apply(undo);
      }
    }
    if (!restartBest && !excess) restartBest = assign.map((pair) => pair.slice());
    if (restartBest) {
      const finalChances = restartBest.map((pair, game) => chanceOf(pair, game));
      const { chance, expected: finalExpected } = lineupMatchWinChance(finalChances, tiebreakFlags);
      const score = chance + EXPECTED_WEIGHT * finalExpected;
      if (bestScore == null || score > bestScore + 1e-12) {
        bestScore = score;
        bestAssign = restartBest;
      }
    }
  }
  if (!bestAssign) return { error: 'No lineup fits the pair limit with these players available.' };

  return { pairs: bestAssign.map((pair) => pair.map((player) => players[player].name)) };
}

// ── Opponent simulation ──
// For the captain setting first, or anyone before either side has posted:
// fill the opponent's side with a lineup they might field, so there's
// something to plan against. Two readings of "might":
const LINEUP_OPP_MODES = [
  {
    id: 'likely',
    title: 'Likely',
    blurb: "Who usually plays for them, in pairs they've used before, strongest pairs on the lower courts.",
  },
  {
    id: 'strongest',
    title: 'Strongest',
    blurb: 'Their best on-paper lineup: the top-rated available players in every round.',
  },
];

// How many likely lineups "Best chance to win" plans against. The opponent
// sets second when we set first, so whichever one lineup the grid shows is
// not the one they'll field; planning against many keeps our lineup from
// leaning on slot placements that won't happen.
const LINEUP_OPP_SAMPLES = 24;
// Weight of each older posted lineup relative to the next one, so this
// month's habits count for more than week one's.
const LINEUP_OPP_RECENCY = 0.85;
// The weight a pair they've never played together gets, against each pair's
// recency-weighted count of games together (see lineupOpponentHistory).
const LINEUP_OPP_FRESH_PAIR = 0.25;

// What a team's posted lineups this season say about its habits: how often
// (recency-weighted) each player appeared and how many games they played when
// they did, and how often each pair played together. Only lineups the team
// posted in full count, and only their regular games: a playoff tiebreak round
// is extra, and says nothing about a usual night. Data never changes under a
// loaded page, so it's cached per team.
const lineupOpponentHistoryCache = new Map();
function lineupOpponentHistory(teamName) {
  if (lineupOpponentHistoryCache.has(teamName)) return lineupOpponentHistoryCache.get(teamName);
  const posted = lineupSeasonMatchesForTeam(teamName).filter((match) => (
    match.games?.length && match.games.every((game, index) => (
      isTiebreakGame(game) || isPairPosted(lineupPairFromMatch(match, teamName, index))
    ))
  ));
  const players = new Map();
  const pairs = new Map();
  let total = 0;
  posted.forEach((match, order) => {
    const weight = LINEUP_OPP_RECENCY ** (posted.length - 1 - order);
    total += weight;
    const games = new Map();
    match.games.forEach((game, index) => {
      if (isTiebreakGame(game)) return;
      const pair = lineupPairFromMatch(match, teamName, index);
      for (const name of pair) games.set(name, (games.get(name) || 0) + 1);
      const key = lineupPairKey(pair);
      if (key) pairs.set(key, (pairs.get(key) || 0) + weight);
    });
    for (const [name, count] of games) {
      const entry = players.get(name) || { attend: 0, games: 0, matches: 0 };
      entry.attend += weight;
      entry.games += count;
      entry.matches++;
      players.set(name, entry);
    }
  });
  const history = { matches: posted.length, total, players, pairs };
  lineupOpponentHistoryCache.set(teamName, history);
  return history;
}

// Builds one simulated lineup for a side. Pure, like optimizeLineup — spec:
//   slotGenders  per game, [gender of slot 0, gender of slot 1] ('' = anyone)
//   players      [{ name, gender, strength, attend, share }]: strength is the
//                rating a pair is ranked on, attend the chance they turn up
//                (likely only), share their usual games per match played
//   pairWeight(i,j)  how often i and j have played together (likely only)
//   synergy(i,j)     their chemistry
//   mode         'likely' or 'strongest'
// and `random`, a seeded source (see seededRandom). Returns { pairs } (names,
// one pair per game in slot order) or { error }.
//
// Round by round, as a captain fills a lineup card. 'likely' first decides who
// turns up (each player by their attendance, topped up from the most regular
// if a round couldn't be filled), then each round seats whoever is furthest
// behind their usual share of games, with some noise, and pairs them up by
// sampling — pairs they've used before far more often than new ones (Gumbel-max
// over every pairing, proportional to the product of each pair's weight).
// 'strongest' seats the top-rated available players every round and pairs them
// for the most chemistry. Either way the league's rules hold (gendered slots,
// one game per round each, a pair at most twice a week — `tiebreak`, per game,
// marks a playoff tiebreak game, which the pair limit doesn't count), and within a round
// the strongest pair of each game type takes the lowest court — archived
// lineups put stronger pairs on lower courts far more often than not.
function simulateOpponentLineup(spec, random) {
  const {
    slotGenders, players, pairWeight = () => 0, synergy = () => 0, mode = 'likely',
    roundSize = LINEUP_ROUND_SIZE, pairLimit = LINEUP_PAIR_LIMIT, tiebreak = [],
  } = spec;
  const gameCount = slotGenders.length;
  if (!gameCount) return { error: 'This matchup has no games to fill.' };
  const likely = mode === 'likely';
  const gumbel = () => -Math.log(-Math.log(Math.min(1 - 1e-12, Math.max(1e-12, random()))));
  const rounds = [];
  for (let start = 0; start < gameCount; start += roundSize) {
    rounds.push(Array.from({ length: Math.min(roundSize, gameCount - start) }, (_, offset) => start + offset));
  }
  const needs = rounds.map((games) => {
    const need = {};
    for (const game of games) for (const gender of slotGenders[game]) need[gender || 'any'] = (need[gender || 'any'] || 0) + 1;
    return need;
  });

  // Who turns up.
  const present = new Set();
  players.forEach((player, index) => {
    if (!likely || random() < player.attend) present.add(index);
  });
  const byTurnout = players.map((_, index) => index)
    .sort((x, y) => players[y].attend - players[x].attend || x - y);
  const presentCount = (fits) => [...present].filter((index) => fits(players[index])).length;
  const topUp = (fits, count) => {
    for (const index of byTurnout) {
      if (presentCount(fits) >= count) return;
      if (fits(players[index])) present.add(index);
    }
  };
  for (const gender of ['Female', 'Male']) {
    const most = Math.max(0, ...needs.map((need) => need[gender] || 0));
    const fits = (player) => player.gender === gender;
    topUp(fits, most);
    const have = presentCount(fits);
    if (have < most) {
      const word = gender === 'Female' ? pluralize(most, 'woman', 'women') : pluralize(most, 'man', 'men');
      return { error: `Each round needs ${most} ${word} available on their side; only ${have} ${have === 1 ? 'is' : 'are'}.` };
    }
  }
  const mostPlayers = Math.max(...needs.map((need) => Object.values(need).reduce((sum, count) => sum + count, 0)));
  topUp(() => true, mostPlayers);
  if (present.size < mostPlayers) {
    return { error: `Each round needs ${mostPlayers} players available on their side; only ${present.size} are.` };
  }
  const presentList = [...present].sort((x, y) => x - y);

  // Each present player's share of their pool's slots, by their usual games
  // per match (see lineupPlayTimeBands for pools).
  const anySlots = slotGenders.some((genders) => genders.some((gender) => !gender));
  const poolOf = (player) => (anySlots ? 'any' : player.gender);
  const poolSlots = {};
  for (const genders of slotGenders) {
    for (const gender of genders) poolSlots[anySlots ? 'any' : gender] = (poolSlots[anySlots ? 'any' : gender] || 0) + 1;
  }
  const poolShare = {};
  for (const index of presentList) {
    const pool = poolOf(players[index]);
    poolShare[pool] = (poolShare[pool] || 0) + players[index].share;
  }
  const target = players.map((player, index) => (present.has(index) && poolShare[poolOf(player)]
    ? Math.min(rounds.length, ((poolSlots[poolOf(player)] || 0) * player.share) / poolShare[poolOf(player)])
    : 0));

  const pairStrength = (x, y) => players[x].strength + players[y].strength + synergy(x, y);
  const pairKey = (x, y) => (x < y ? `${x},${y}` : `${y},${x}`);
  const pairCounts = new Map();
  const played = new Array(players.length).fill(0);
  const assign = new Array(gameCount);
  const fitsSlot = (index, gender) => !gender || players[index].gender === gender;
  const typeOf = (game) => slotGenders[game].join('|');

  for (const [round, games] of rounds.entries()) {
    const need = needs[round];
    const priority = new Map(presentList.map((index) => [index, likely
      ? (target[index] * (round + 1)) / rounds.length - played[index] + 0.35 * gumbel()
      : players[index].strength]));
    const seated = [];
    const seat = (fits, count) => {
      const picks = presentList
        .filter((index) => !seated.includes(index) && fits(players[index]))
        .sort((x, y) => priority.get(y) - priority.get(x) || x - y)
        .slice(0, count);
      seated.push(...picks);
    };
    for (const gender of ['Female', 'Male']) seat((player) => player.gender === gender, need[gender] || 0);
    seat(() => true, need.any || 0);

    // Every way to pair the seated players into this round's games. Games of
    // the same type are interchangeable here (courts are ordered afterwards),
    // so each is enumerated once: their first players in increasing order.
    const previousSame = games.map((game, k) => {
      for (let earlier = k - 1; earlier >= 0; earlier--) if (typeOf(games[earlier]) === typeOf(game)) return earlier;
      return -1;
    });
    const limited = !games.some((game) => tiebreak[game]);
    const scorePair = (x, y) => {
      const over = limited && (pairCounts.get(pairKey(x, y)) || 0) >= pairLimit ? -50 : 0;
      return over + (likely ? Math.log(LINEUP_OPP_FRESH_PAIR + pairWeight(x, y)) : synergy(x, y));
    };
    const used = new Set();
    const current = [];
    let best = null;
    let bestScore = -Infinity;
    const search = (k, score) => {
      if (k === games.length) {
        const total = score + (likely ? gumbel() : 0);
        if (total > bestScore) {
          bestScore = total;
          best = current.map((pair) => pair.slice());
        }
        return;
      }
      const [first, second] = slotGenders[games[k]];
      const floor = previousSame[k] === -1 ? -1 : current[previousSame[k]][0];
      for (const x of seated) {
        if (used.has(x) || x <= floor || !fitsSlot(x, first)) continue;
        used.add(x);
        for (const y of seated) {
          if (used.has(y) || !fitsSlot(y, second) || (first === second && y < x)) continue;
          used.add(y);
          current.push([x, y]);
          search(k + 1, score + scorePair(x, y));
          current.pop();
          used.delete(y);
        }
        used.delete(x);
      }
    };
    search(0, 0);
    if (!best) return { error: 'No lineup fits the rules with these players available.' };

    // Strongest pair of each type on the lowest court.
    const byType = new Map();
    games.forEach((game, k) => {
      const list = byType.get(typeOf(game)) || [];
      list.push({ game, pair: best[k] });
      byType.set(typeOf(game), list);
    });
    for (const list of byType.values()) {
      const pairs = list.map(({ pair }) => pair)
        .sort((p, q) => pairStrength(q[0], q[1]) - pairStrength(p[0], p[1]) || p[0] - q[0]);
      list.forEach(({ game }, k) => { assign[game] = pairs[k]; });
    }
    for (const game of games) {
      const [x, y] = assign[game];
      played[x]++;
      played[y]++;
      if (!tiebreak[game]) pairCounts.set(pairKey(x, y), (pairCounts.get(pairKey(x, y)) || 0) + 1);
    }
  }
  return { pairs: assign.map((pair) => pair.map((index) => players[index].name)) };
}

// simulateOpponentLineup's spec for Team B in the selected matchup, from its
// available players and its posted history.
function lineupOpponentSpec(mode) {
  const { games, teamB } = lineupLabState;
  const history = lineupOpponentHistory(teamB);
  const unavailable = lineupOppUnavailable();
  const pool = lineupRoster(teamB).filter((player) => !unavailable.has(player.name));
  const shares = pool.map((player) => history.players.get(player.name))
    .filter(Boolean).map((entry) => entry.games / entry.matches);
  const usualShare = shares.length ? shares.reduce((sum, share) => sum + share, 0) / shares.length : 1;
  const players = pool.map((player) => {
    const entry = history.players.get(player.name);
    return {
      name: player.name,
      gender: player.gender,
      strength: resolvePlayerRating(player.name)?.rating ?? 0,
      // Smoothed, so nobody is certain to show up or certain not to; with no
      // posted lineups yet, everyone available turns up.
      attend: history.matches ? ((entry?.attend || 0) + 0.25) / (history.total + 0.5) : 1,
      share: entry ? entry.games / entry.matches : usualShare,
    };
  });
  return {
    slotGenders: games.map((game) => [0, 1].map((slot) => lineupExpectedGender(game.type, slot))),
    tiebreak: games.map(isTiebreakGame),
    players,
    pairWeight: (x, y) => history.pairs.get(lineupPairKey([players[x].name, players[y].name])) || 0,
    synergy: (x, y) => pairSynergyFor(players[x].name, players[y].name)?.synergy || 0,
    mode,
  };
}

// The simulated lineups for the selected opponent mode — LINEUP_OPP_SAMPLES of
// them for 'likely', one for 'strongest' (it has no randomness worth
// sampling) — or null in manual. { samples, key } or { error, key }; `key`
// names everything they depend on, for lineupAutoResultAt's cache.
const lineupOppCache = new Map();
function lineupOpponentSamples(mode = lineupLabState.oppMode) {
  if (mode === 'manual' || !lineupOpponentSimulatable()) return null;
  return lineupOpponentSimulations(mode);
}

function lineupOpponentSimulations(mode) {
  const spec = lineupOpponentSpec(mode);
  const key = JSON.stringify([
    lineupLabState.teamA, lineupLabState.matchupIndex, mode,
    spec.players.map((player) => player.name), spec.slotGenders,
  ]);
  let value = lineupOppCache.get(key);
  if (!value) {
    value = { key, samples: [] };
    const count = mode === 'likely' ? LINEUP_OPP_SAMPLES : 1;
    for (let sample = 0; sample < count; sample++) {
      const result = simulateOpponentLineup(spec, seededRandom(hashString(`${key}|${sample}`)));
      if (result.error) {
        value = { key, error: result.error };
        break;
      }
      value.samples.push(result.pairs);
    }
    if (lineupOppCache.size > 40) lineupOppCache.clear();
    lineupOppCache.set(key, value);
  }
  return value;
}

// Entering a playoff tiebreak round before the match is optional, so an
// opponent whose regular games are all in but whose tiebreak pairs aren't
// doesn't hold up "Best chance to win". While their side is as entered, its
// open tiebreak games are planned against the tiebreak round of their likely
// lineups (LINEUP_OPP_SAMPLES of them, as when simulating the whole side),
// every entered game as it is. { samples, key, tiebreak: true }, or null when
// no tiebreak game is open, a regular game still is, or no likely lineup fits
// their roster — then an open tiebreak game is a coin flip.
function lineupOpponentTiebreakFill() {
  if (lineupLabState.oppMode !== 'manual') return null;
  const { games } = lineupLabState;
  const open = games.map((game) => !isPairPosted(game.b));
  if (!open.some(Boolean) || games.some((game, index) => open[index] && !isTiebreakGame(game))) return null;
  const likely = lineupOpponentSimulations('likely');
  if (likely.error) return null;
  const entered = games.map((game) => game.b);
  return {
    key: JSON.stringify([likely.key, entered]),
    samples: likely.samples.map((pairs) => pairs.map((pair, index) => (open[index] ? pair : entered[index]))),
    tiebreak: true,
  };
}

// The opponent lineups Team A plans against: the simulated ones while the
// opponent is simulated, the entered side with its open tiebreak round filled
// (lineupOpponentTiebreakFill), or null — plan against the grid as it is.
function lineupOpponentPlan() {
  return lineupOpponentSamples() || lineupOpponentTiebreakFill();
}

// Keeps Team B's side in step with the selected opponent mode, the way
// syncLineupAutoMode does Team A's — called at the top of every render,
// before Team A's auto mode, which plans against it. Drops back to manual once
// the opponent's real lineup is posted. On an error the grid is left as it was.
function syncLineupOppMode() {
  if (lineupLabState.oppMode === 'manual') return null;
  if (!lineupOpponentSimulatable()) {
    resetLineupOppMode();
    return null;
  }
  const opp = lineupOpponentSamples();
  if (opp.error) return opp;
  const pairs = opp.samples[lineupLabState.oppRoll % opp.samples.length];
  lineupLabState.games.forEach((game, index) => {
    game.b = pairs[index].slice();
  });
  return opp;
}

function selectLineupOppMode(mode) {
  if (mode === lineupLabState.oppMode) return;
  if (mode === 'manual') {
    if (lineupLabState.manualB) {
      lineupLabState.games.forEach((game, index) => {
        game.b = (lineupLabState.manualB[index] || ['', '']).slice();
      });
    }
    lineupLabState.manualB = null;
  } else if (lineupLabState.oppMode === 'manual') {
    lineupLabState.manualB = lineupLabState.games.map((game) => game.b.slice());
  }
  lineupLabState.oppMode = mode;
  lineupLabState.oppRoll = 0;
}

function resetLineupOppMode() {
  lineupLabState.oppMode = 'manual';
  lineupLabState.manualB = null;
  lineupLabState.oppRoll = 0;
}

// Everything optimizeLineup needs for the current matchup, or { error } saying
// why the auto modes can't run yet.
function lineupAutoSpec(flex = lineupLabState.flex) {
  const { games, teamA, teamB } = lineupLabState;
  if (!games.length) return { error: 'This matchup has no games to fill.' };
  const opp = lineupOpponentPlan();
  if (opp?.error) return { error: `Can't simulate ${teamB}'s lineup: ${opp.error}` };
  // Only the regular games: an open tiebreak round is planned against their
  // likely one (lineupOpponentTiebreakFill).
  const regular = games.filter((game) => !isTiebreakGame(game));
  const missing = regular.filter((game) => !isPairPosted(game.b)).length;
  if (missing) {
    const simulate = lineupOpponentSimulatable() ? ` — or simulate ${teamB || 'the opponent'}'s lineup above` : '';
    return {
      error: `Waiting on ${teamB || 'the opponent'}'s full lineup (${missing} of ${regular.length} ${pluralize(regular.length, 'game', 'games')} still open). Auto modes are for the team setting its lineup second${simulate}.`,
      waiting: true,
    };
  }
  const players = lineupAvailableRoster(teamA).map((player) => ({
    name: player.name,
    gender: player.gender,
    // An unrated player (no league games, no DUPR): any game they're in is a
    // coin flip (see optimizeLineup's chanceOf).
    rating: resolvePlayerRating(player.name)?.rating ?? 0,
    rated: Boolean(resolvePlayerRating(player.name)),
  }));
  const slotGenders = games.map((game) => [0, 1].map((slot) => lineupExpectedGender(game.type, slot)));
  const tiebreak = games.map(isTiebreakGame);
  const pairStrength = (pair) => pair.reduce((sum, name) => sum + (resolvePlayerRating(name)?.rating ?? 0), 0)
    + (pairSynergyFor(pair[0], pair[1])?.synergy || 0);
  // Playing time is shared out over the regular games: a tiebreak game may
  // never be played, so it can't be anyone's share of the night.
  const play = lineupPlayTimeBands(slotGenders.filter((_, game) => !tiebreak[game]), players, flex);
  return {
    play,
    spec: {
      slotGenders,
      tiebreak,
      oppStrength: games.map((game) => pairStrength(game.b)),
      oppRated: games.map((game) => game.b.every((name) => resolvePlayerRating(name))),
      oppSamples: opp?.samples.map((pairs) => ({
        strength: pairs.map(pairStrength),
        rated: pairs.map((pair) => pair.every((name) => resolvePlayerRating(name))),
      })),
      players,
      synergy: (i, j) => pairSynergyFor(players[i].name, players[j].name)?.synergy || 0,
      bands: play.bands,
      poolOf: play.poolOf,
      seed: hashString(`${teamA}|${lineupLabState.matchupIndex}|${players.map((player) => player.name).join(',')}`),
    },
  };
}

// Optimizing takes tens of milliseconds and the lab re-renders on every
// change, most of which (a Team A slot, a duo sort) don't touch its inputs.
const lineupAutoCache = new Map();

// The optimizer's lineup at one slider setting, cached by everything it
// depends on.
function lineupAutoResultAt(spec, flex) {
  const key = JSON.stringify([
    lineupLabState.teamA, lineupLabState.matchupIndex, flex,
    spec.players.map((player) => player.name),
    // A simulated opponent: the samples, not whichever one the grid shows.
    lineupOpponentPlan()?.key || lineupLabState.games.map((game) => [game.type, game.b]),
  ]);
  let result = lineupAutoCache.get(key);
  if (!result) {
    result = optimizeLineup(spec);
    if (!result.error) result.chance = lineupLineupChance(result.pairs);
    if (lineupAutoCache.size > 80) lineupAutoCache.clear();
    lineupAutoCache.set(key, result);
  }
  return result;
}

function lineupAutoResultsAt(flex) {
  const auto = lineupAutoSpec(flex);
  if (auto.error) return { error: auto.error, waiting: auto.waiting, play: auto.play };
  const { spec, play } = auto;
  return { results: { best: lineupAutoResultAt(spec, flex) }, play };
}

function lineupResultTally(result) {
  return lineupTally(lineupLabState.games.map((game, index) => (
    lineupGameProjection({ a: result.pairs[index], b: game.b })
  )));
}

// Chance Team A wins the match with `pairs` (one per game) against the
// opponent's side of the grid, on the same expected margins the projection
// column shows (ratings, DUPR stand-ins and chemistry). A game with a rating
// missing counts as a coin flip, and so does a tiebreak game with a slot open:
// entering that round ahead of the match is optional. Null while any regular
// slot on either side is open, or a pair repeats a player — there's no match
// to call yet. While the opponent is simulated, or its open tiebreak round is
// filled in, it's the average over every such lineup, not only the one on
// screen (see lineupOpponentPlan).
function lineupLineupChance(pairs) {
  const opp = lineupOpponentPlan();
  if (opp?.samples) {
    const chances = opp.samples.map((sample) => lineupChanceAgainst(pairs, sample));
    if (chances.some((chance) => chance == null)) return null;
    return chances.reduce((sum, chance) => sum + chance, 0) / chances.length;
  }
  return lineupChanceAgainst(pairs, lineupLabState.games.map((game) => game.b));
}

function lineupChanceAgainst(pairs, opponentPairs) {
  const chances = [];
  for (let index = 0; index < lineupLabState.games.length; index++) {
    const ours = pairs[index] || [];
    const theirs = opponentPairs[index] || [];
    if (isTiebreakGame(lineupLabState.games[index]) && (!isPairPosted(ours) || !isPairPosted(theirs))) {
      chances.push(0.5);
      continue;
    }
    if (!isPairPosted(ours) || !isPairPosted(theirs) || ours[0] === ours[1] || theirs[0] === theirs[1]) return null;
    chances.push(lineupGameWinChance(
      computeExpectedOutcome(ours[0], ours[1], theirs[0], theirs[1], { useSynergy: true }).margin,
    ));
  }
  return chances.length ? lineupMatchWinChance(chances, lineupLabState.games.map(isTiebreakGame)).chance : null;
}

// The chance of winning the match the slider's default settles for. Captains
// care about even playing time as well as the result, and the chance keeps
// creeping up as minutes concentrate on the best players — 78% at ±1 can be
// 97% at no limit, with a very different lineup. Past a comfortable chance,
// those extra points aren't worth the reshuffle; below it, they are.
const LINEUP_TARGET_CHANCE = 0.75;
// When no setting reaches the target: how close to the best chance any
// setting reaches the default has to get.
const LINEUP_FLEX_TOLERANCE = 0.02;

// The slider's default, and why it was chosen:
//   'even'    an even split already reaches LINEUP_TARGET_CHANCE;
//   'target'  the least flexibility that reaches it;
//   'best'    nothing reaches it, so the least flexibility within
//             LINEUP_FLEX_TOLERANCE of the best chance any setting gets —
//             an underdog has more to gain from concentrating minutes.
// Settings are tried lowest first, so it stops as soon as one qualifies; only
// a matchup where no setting reaches the target tries them all. Stepping up
// from the bottom, rather than bisecting, means a noisy setting in the middle
// can't push the default past one that already qualified.
// Returns the auto results at the setting chosen.
function lineupAutoFlex() {
  const base = lineupAutoSpec(0);
  const chosen = (flex, reason) => ({ flex, reason, auto: lineupAutoResultsAt(flex) });
  if (base.error) return chosen(0, 'even');
  const chanceAt = (flex) => {
    const { spec } = flex ? lineupAutoSpec(flex) : base;
    const result = lineupAutoResultAt(spec, flex);
    return result.error ? -1 : (result.chance ?? -1);
  };
  const { maxFlex } = base.play;
  const chances = [];
  for (let flex = 0; flex <= maxFlex; flex++) {
    chances.push(chanceAt(flex));
    if (chances[flex] >= LINEUP_TARGET_CHANCE) return chosen(flex, flex ? 'target' : 'even');
  }
  const bar = Math.max(...chances) - LINEUP_FLEX_TOLERANCE;
  return chosen(chances.findIndex((chance) => chance >= bar), 'best');
}

function lineupAutoResults() {
  if (lineupLabState.flexTouched) return lineupAutoResultsAt(lineupLabState.flex);
  const { flex, reason, auto } = lineupAutoFlex();
  lineupLabState.flex = flex;
  lineupLabState.flexReason = reason;
  return auto;
}

// `projections` line up with the lab's games, one per game; the tiebreak round
// is left out, as it is from every match record (see lineupTiebreakTally).
function lineupTally(projections, { tiebreak = false } = {}) {
  projections = projections.filter((_, index) => isTiebreakGame(lineupLabState.games[index]) === tiebreak);
  return {
    wins: projections.filter((projection) => projection.outcome === 'win').length,
    losses: projections.filter((projection) => projection.outcome === 'loss').length,
    ties: projections.filter((projection) => projection.outcome === 'tie').length,
  };
}

// The tiebreak round's own projected record, for the score card: it decides
// the match only from an even split, so it's shown beside the regular games'
// score rather than added into it.
function lineupTiebreakTally(projections) {
  return lineupTally(projections, { tiebreak: true });
}

// "65% to win", coloured by which way it leans. Rounded to a whole percent,
// and never shown as a flat 0% or 100%: the model isn't that sure of anything.
function lineupChanceText(chance) {
  if (chance == null) return null;
  const percent = Math.round(chance * 100);
  const label = percent >= 100 ? '>99%' : percent <= 0 ? '<1%' : `${percent}%`;
  const className = chance >= 0.6 ? 'res-W' : chance <= 0.4 ? 'res-L' : 'mut';
  return { label, className };
}

// While the opponent is simulated, the chance is an average over their
// simulated lineups (lineupLineupChance), and says so.
function renderLineupChance(chance) {
  const text = lineupChanceText(chance);
  if (!text) return '';
  const opp = lineupOpponentPlan();
  const count = opp?.samples?.length || 0;
  let over = count > 1 ? ` vs ${count} ${lineupLabState.oppMode} lineups` : count ? ` vs their ${lineupLabState.oppMode} lineup` : '';
  let title = count > 1
    ? "Average chance of winning the match across every simulated opponent lineup, from each game's projected margin"
    : "Chance of winning the match, from each game's projected margin";
  if (opp?.tiebreak) {
    over = ` (tiebreak vs ${count} likely ${pluralize(count, 'round', 'rounds')})`;
    title = "Chance of winning the match, from each game's projected margin; the opponent's tiebreak pairs aren't entered, so that round is averaged over their likely ones";
  }
  return `<span class="lineup-mode-lean ${text.className}" title="${title}">${text.label} to win the match${escapeHtml(over)}</span>`;
}

function renderLineupTallyText(tally, chance) {
  return `<span class="lineup-mode-score"><b class="res-W">${tally.wins}</b>–<b class="res-L">${tally.losses}</b>${tally.ties ? ` <span class="lineup-ties">${tally.ties} even</span>` : ''}</span>
    ${renderLineupChance(chance)}`;
}

// Keeps Team A's side in step with the selected auto mode — called at the top
// of every render, so any input change re-optimizes. An auto mode that can no
// longer run (the opponent's lineup went incomplete) drops back to manual and
// leaves Team A's side as it was.
function syncLineupAutoMode(auto) {
  if (lineupLabState.mode === 'manual') return;
  const result = auto.results?.[lineupLabState.mode];
  if (!result || result.error) {
    lineupLabState.mode = 'manual';
    lineupLabState.manualA = null;
    return;
  }
  lineupLabState.games.forEach((game, index) => {
    game.a = result.pairs[index].slice();
  });
}

function selectLineupMode(mode) {
  if (mode === lineupLabState.mode) return;
  if (mode === 'manual') {
    if (lineupLabState.manualA) {
      lineupLabState.games.forEach((game, index) => {
        game.a = (lineupLabState.manualA[index] || ['', '']).slice();
      });
    }
    lineupLabState.manualA = null;
  } else if (lineupLabState.mode === 'manual') {
    lineupLabState.manualA = lineupLabState.games.map((game) => game.a.slice());
  }
  lineupLabState.mode = mode;
}

// Called whenever the lab moves to a new matchup or team (and by Reload / Clear),
// so the slider goes back to choosing itself as well.
function resetLineupMode({ keepFlex = false } = {}) {
  lineupLabState.mode = 'manual';
  lineupLabState.manualA = null;
  if (!keepFlex) lineupLabState.flexTouched = false;
}

function lineupPlayTimeLabel(play) {
  const { flex } = lineupLabState;
  const name = flex === 0 ? 'Even split' : flex >= play.maxFlex ? 'No limit' : `Even split ±${flex}`;
  const poolName = { Female: 'Women', Male: 'Men', any: 'Each player' };
  const ranges = Object.entries(play.bands)
    .filter(([, band]) => band.players)
    .map(([pool, band]) => `${poolName[pool] || pool} ${band.lo === band.hi ? band.lo : `${band.lo}–${band.hi}`} games`);
  const target = Math.round(LINEUP_TARGET_CHANCE * 100);
  const reasons = {
    even: `an even split already gives a ${target}%+ chance to win`,
    target: `the least flexibility that reaches a ${target}% chance to win`,
    best: `no setting reaches ${target}%, so the least flexibility within ${Math.round(LINEUP_FLEX_TOLERANCE * 100)} points of the best chance`,
  };
  const why = lineupLabState.flexTouched || !reasons[lineupLabState.flexReason]
    ? ''
    : ` <span class="mut">(auto: ${reasons[lineupLabState.flexReason]})</span>`;
  return `<b>${name}</b>${ranges.length ? ` · ${escapeHtml(ranges.join(', '))}` : ''}${why}`;
}

function renderLineupStrategy(auto, manualTally, manualChance) {
  const { teamA, teamB, mode } = lineupLabState;
  const disabled = Boolean(auto.error);
  const card = (id, title, blurb, scoreHtml, isDisabled) => `
    <button type="button" class="lineup-mode${mode === id ? ' selected' : ''}" role="radio" aria-checked="${mode === id}" data-lineup-mode="${id}"${isDisabled ? ' disabled' : ''}>
      <span class="lineup-mode-title">${title}</span>
      <span class="lineup-mode-blurb">${blurb}</span>
      <span class="lineup-mode-result">${scoreHtml}</span>
    </button>`;
  const manualScore = manualTally.wins + manualTally.losses + manualTally.ties
    ? renderLineupTallyText(manualTally, manualChance)
    : '<span class="mut">No games projected yet</span>';
  const autoCards = LINEUP_AUTO_MODES.map((autoMode) => {
    const result = auto.results?.[autoMode.id];
    let scoreHtml;
    if (!result) scoreHtml = '<span class="mut">Needs the full opponent lineup</span>';
    else if (result.error) scoreHtml = `<span class="neg-diff">${escapeHtml(result.error)}</span>`;
    else scoreHtml = renderLineupTallyText(lineupResultTally(result), result.chance);
    return card(autoMode.id, autoMode.title, autoMode.blurb, scoreHtml, disabled || Boolean(result?.error));
  }).join('');
  const playTime = auto.play && auto.play.maxFlex > 0
    ? `<label class="lineup-playtime">
        <span>Playing time</span>
        <input type="range" id="lineup-flex" min="0" max="${auto.play.maxFlex}" step="1" value="${Math.min(lineupLabState.flex, auto.play.maxFlex)}"${disabled ? ' disabled' : ''}>
        <output for="lineup-flex">${lineupPlayTimeLabel(auto.play)}</output>
      </label>`
    : '';
  return `<section class="lineup-strategy panel">
    <div class="lineup-strategy-head">
      <h3>Set ${escapeHtml(teamA)}'s lineup</h3>
      <p>${lineupLabState.oppMode === 'manual'
        ? `Setting second? The lab can fill ${escapeHtml(teamA)}'s side from your available players to give you the best chance of beating ${escapeHtml(teamB || 'the opponent')}'s posted lineup.`
        : `The lab can fill ${escapeHtml(teamA)}'s side from your available players to give you the best chance against ${escapeHtml(teamB || 'the opponent')}'s simulated ${lineupLabState.oppMode} ${(lineupOpponentSamples()?.samples?.length || 0) > 1 ? 'lineups — all of them, not just the one shown, since they may still move pairs around' : 'lineup'}.`} Edit any slot afterwards to fine-tune by hand.</p>
    </div>
    <div class="lineup-modes" role="radiogroup" aria-label="Lineup strategy">
      ${card('manual', 'Manual', 'Pick every slot yourself.', manualScore, false)}
      ${autoCards}
    </div>
    ${playTime}
    ${disabled ? `<p class="lineup-strategy-note">${escapeHtml(auto.error)}</p>` : renderLineupTiebreakNote()}
  </section>`;
}

// Says how an opponent tiebreak round that isn't entered yet is planned for
// (see lineupOpponentTiebreakFill), so the suggestion doesn't look as though
// it knows their pairs.
function renderLineupTiebreakNote() {
  const { games, teamB, oppMode } = lineupLabState;
  if (oppMode !== 'manual' || !games.some((game) => isTiebreakGame(game) && !isPairPosted(game.b))) return '';
  const fill = lineupOpponentTiebreakFill();
  const how = fill
    ? `"Best chance to win" plans that round against ${fill.samples.length} ${pluralize(fill.samples.length, 'lineup', 'lineups')} they might field.`
    : 'Until they do, each of its games counts as a coin flip.';
  return `<p class="lineup-strategy-note">${escapeHtml(teamB || 'The opponent')} hasn't entered its tiebreak pairs yet (that's optional before the match). ${how}</p>`;
}

// The opponent's half of the strategy picker, shown only while their side is
// open: leave it as entered, or fill it with a simulated lineup.
function renderLineupOpponent(opp) {
  if (!lineupOpponentSimulatable()) return '';
  const { teamB, oppMode, oppRoll } = lineupLabState;
  const card = (id, title, blurb) => `
    <button type="button" class="lineup-mode${oppMode === id ? ' selected' : ''}" role="radio" aria-checked="${oppMode === id}" data-lineup-opp-mode="${id}">
      <span class="lineup-mode-title">${title}</span>
      <span class="lineup-mode-blurb">${blurb}</span>
    </button>`;
  const count = opp?.samples?.length || 0;
  const reroll = count > 1
    ? `<div class="lineup-opp-reroll">
        <button type="button" class="lineup-action secondary" data-lineup-action="opp-reroll">Show another</button>
        <span>Showing ${(oppRoll % count) + 1} of ${count} likely lineups. "Best chance to win" plans against all ${count}.</span>
      </div>`
    : '';
  return `<section class="lineup-strategy lineup-opponent panel">
    <div class="lineup-strategy-head">
      <h3>Simulate ${escapeHtml(teamB)}'s lineup</h3>
      <p>Setting first, or nobody's posted yet? Fill ${escapeHtml(teamB)}'s side with a lineup they might field, then build yours against it. Outside subs are left out; untick anyone in their roster you know is out.</p>
    </div>
    <div class="lineup-modes" role="radiogroup" aria-label="Opponent lineup">
      ${card('manual', 'As entered', 'Leave their side as it is, or pick their slots yourself.')}
      ${LINEUP_OPP_MODES.map((mode) => card(mode.id, mode.title, mode.blurb)).join('')}
    </div>
    ${reroll}
    ${opp?.error ? `<p class="lineup-strategy-note neg-diff">${escapeHtml(opp.error)}</p>` : ''}
  </section>`;
}

function lineupMatchupDescription() {
  const { teamA, teamB, matchupIndex } = lineupLabState;
  const match = matchupIndex == null ? null : lineupSeasonMatchesForTeam(teamA)[matchupIndex];
  if (!match) return `${teamA}: no matchup found.`;
  const status = match.complete ? 'final' : match.games?.length ? 'posted, not yet played' : 'not yet posted';
  const assumed = !match.games?.length && lineupAssumedFormat();
  const format = assumed
    ? ` No lineup has been posted in this division yet, so the games follow ${assumed.from?.label || 'last season'}'s format: `
      + `${describeLineupFormat(assumed.games)}. They switch to the league's own once the first lineup is posted.`
    : '';
  return `${lineupMatchLabel(match)}: ${teamA} vs ${teamB} (${status}).${format}`;
}

function renderLineupLab({ scroll = true } = {}) {
  ensureLineupLabState();
  const opp = syncLineupOppMode();
  const auto = lineupAutoResults();
  syncLineupAutoMode(auto);
  const projections = lineupLabState.games.map(lineupGameProjection);
  const manualPairs = lineupLabState.mode === 'manual' || !lineupLabState.manualA
    ? lineupLabState.games.map((game) => game.a)
    : lineupLabState.games.map((_, index) => lineupLabState.manualA[index] || ['', '']);
  const manualProjections = lineupLabState.games.map((game, index) => lineupGameProjection({ a: manualPairs[index], b: game.b }));
  const chance = lineupLineupChance(lineupLabState.games.map((game) => game.a));
  const unavailableInLineup = [...new Set(lineupLabState.games
    .flatMap((game) => [...game.a.map((name) => ['a', name]), ...game.b.map((name) => ['b', name])])
    .filter(([side, name]) => name && !isLineupSideAvailable(side, name))
    .map(([, name]) => name))];
  const knownPairRanks = lineupKnownPairRanks(lineupLabState.games);
  const pairCountsA = lineupPairCounts('a');
  const pairCountsB = lineupPairCounts('b');
  const pairViolations = [
    ...lineupPairViolations('a', lineupLabState.teamA, pairCountsA),
    ...lineupPairViolations('b', lineupLabState.teamB, pairCountsB),
  ];
  const roundConflictsA = lineupRoundConflicts('a', lineupLabState.teamA);
  const roundConflictsB = lineupRoundConflicts('b', lineupLabState.teamB);
  const roundViolations = [...roundConflictsA.violations, ...roundConflictsB.violations];
  // The score is the regular games' (lineupTally); a tiebreak round gets a
  // line of its own below it.
  const regularProjections = projections.filter((_, index) => !isTiebreakGame(lineupLabState.games[index]));
  const regularCount = regularProjections.length;
  const tiebreakCount = projections.length - regularCount;
  const tally = summarizeProjections(regularProjections);
  const { wins, losses, ties } = lineupTally(projections);
  const tiebreakTally = lineupTiebreakTally(projections);
  const invalid = projections.filter((projection) => projection.invalid).length;
  const projected = wins + losses + ties;
  const tiebreakProjected = tiebreakTally.wins + tiebreakTally.losses + tiebreakTally.ties;
  const caveats = [...tally.caveats];
  if (invalid) caveats.push(`${invalid} ${pluralize(invalid, 'game has', 'games have')} a duplicate player`);
  const tiebreakLine = tiebreakCount
    ? `<span title="Played only if the match is tied ${regularCount / 2}–${regularCount / 2}">Tiebreak ${tiebreakProjected
      ? `<b class="res-W">${tiebreakTally.wins}</b>–<b class="res-L">${tiebreakTally.losses}</b>${tiebreakTally.ties ? ` (${tiebreakTally.ties} even)` : ''}${tiebreakProjected < tiebreakCount ? ` from ${tiebreakProjected} of ${tiebreakCount}` : ''}`
      : 'not projected yet'} — played only if tied ${regularCount / 2}–${regularCount / 2}</span>`
    : '';
  const scoreLine = projected
    ? `<div class="lineup-scoreline">
        <div><span>${escapeHtml(lineupLabState.teamA)}</span><b class="res-W">${wins}</b></div>
        <span class="lineup-score-dash">–</span>
        <div><b class="res-L">${losses}</b><span>${escapeHtml(lineupLabState.teamB)}</span></div>
        ${ties ? `<span class="lineup-ties">${ties} even</span>` : ''}
        ${renderLineupChance(chance)}
      </div>`
    : '<div class="lineup-score-empty">Choose players to see a projection</div>';
  const unavailableRuleHtml = unavailableInLineup.length
    ? `<div class="lineup-rule-check violation" role="alert">
        <b>Unavailable player in lineup</b>
        <span>${escapeHtml(unavailableInLineup.join(', '))} ${unavailableInLineup.length === 1 ? 'is' : 'are'} marked unavailable but still in a game.</span>
      </div>`
    : '';
  const pairRuleHtml = pairViolations.length
    ? `<div class="lineup-rule-check violation" role="alert">
        <b>Pair limit broken</b>
        <span>A pair may play together no more than twice in a week${lineupLabState.games.some(isTiebreakGame) ? ' (the tiebreak round doesn\'t count)' : ''}.</span>
        <ul>${pairViolations.map((violation) => (
          `<li><b>${escapeHtml(violation.teamName)}</b>: ${escapeHtml(violation.pair.join(' / '))} is used ${violation.count} times</li>`
        )).join('')}</ul>
      </div>`
    : `<div class="lineup-rule-check valid"><b>Pair limit clear</b><span>No pair is used more than twice${lineupLabState.games.some(isTiebreakGame) ? ' outside the tiebreak round, which the limit doesn\'t count' : ''}.</span></div>`;
  const roundRuleHtml = roundViolations.length
    ? `<div class="lineup-rule-check violation" role="alert">
        <b>Round conflict</b>
        <span>A player can't be in two games in the same round (1–4, 5–8, …) — they'd need to be on two courts at once.</span>
        <ul>${roundViolations.map((violation) => (
          `<li><b>${escapeHtml(violation.teamName)}</b>: ${escapeHtml(violation.name)} is in ${violation.count} games in ${violation.tiebreak ? 'the tiebreak round' : `round ${violation.round + 1}`}</li>`
        )).join('')}</ul>
      </div>`
    : `<div class="lineup-rule-check valid"><b>Round conflict clear</b><span>No player is in two games in the same round.</span></div>`;

  const rows = lineupLabState.games.map((game, index) => {
    const projection = projections[index];
    const duplicate = projection.invalid;
    let projectionText;
    if (duplicate) {
      projectionText = '<span class="neg-diff">Choose two different players</span>';
    } else if (projection.outcome === 'incomplete') {
      // No real opponent to project against (one or both sides aren't fully
      // posted), but a set pair facing a still-blank side is still real
      // information: show its raw combined rating and where that ranks
      // among this matchup's other games with the same signal, rather than
      // a bare dash.
      const known = lineupKnownPairRating(game);
      const rank = known && knownPairRanks.get(index);
      const rankTag = rank && rank.total > 1
        ? ` <span class="exp-tag exp-rank" title="Ranked ${rank.rank} of ${rank.total} games this matchup with one side's pair fully set and the other untouched, highest combined rating first">${rank.rank} of ${rank.total}</span>`
        : '';
      const chemistryTag = known ? renderPairChemistryTag([['this pair', known.synergy]]) : '';
      projectionText = known
        ? `<span class="rating ${known.rating >= 0 ? 'pos-diff' : 'neg-diff'}">${formatSignedValue(known.rating, 1)}</span>${renderEstimateTag(known.estimated)}${chemistryTag}${rankTag}`
        : `<span class="${projection.resultClass}">${projection.displayLabel}</span>`;
    } else {
      projectionText = `<span class="${projection.resultClass}">${projection.displayLabel}</span>${tally.rowTag(projection)}`;
    }
    const tiebreak = isTiebreakGame(game);
    return `${renderTiebreakDivider(lineupLabState.games, index, 5)}<tr${duplicate ? ' class="lineup-invalid"' : ''}>
      <td class="lineup-game-number">${index + 1}</td>
      <td>${lineupTypeBadge(game.type)}</td>
      <td>${renderLineupPair(lineupLabState.teamA, game.a, game.type, index, 'a', pairCountsA, roundConflictsA.conflictKeys, { tiebreak })}</td>
      <td class="lineup-projection">${projectionText}</td>
      <td>${renderLineupPair(lineupLabState.teamB, game.b, game.type, index, 'b', pairCountsB, roundConflictsB.conflictKeys, { tiebreak })}</td>
    </tr>`;
  }).join('');

  elements.lineupView.innerHTML = `
    <a class="backlink" href="${escapeHtml(standingsHref())}">← All standings</a>
    <div class="lineup-lab-hero">
      <div>
        <span class="lineup-eyebrow">Captain's sandbox</span>
        <h2>Lineup Lab</h2>
        <p>Test a hypothetical matchup. Nothing here is saved or submitted.</p>
      </div>
      <div class="lineup-lab-status">Live projection</div>
    </div>

    <section class="lineup-setup panel">
      <div class="lineup-team-picker">
        <label><span>Team</span><select id="lineup-team-a">${lineupTeamOptions(lineupLabState.teamA)}</select></label>
      </div>
      <div class="lineup-template-row">
        <label><span>Matchup</span><select id="lineup-matchup">${lineupMatchupOptions()}</select></label>
        <button type="button" class="lineup-action" data-lineup-action="reset">Reload this lineup</button>
        <button type="button" class="lineup-action secondary" data-lineup-action="clear">Clear all</button>
      </div>
      <p class="lineup-source-note">${escapeHtml(lineupMatchupDescription())}</p>
    </section>

    <div class="lineup-rosters">
      ${renderLineupRoster(lineupLabState.teamA, 'a')}
      ${renderLineupRoster(lineupLabState.teamB, 'b')}
    </div>

    ${renderLineupOpponent(opp)}

    ${renderLineupStrategy(auto, lineupTally(manualProjections), lineupLineupChance(manualPairs))}

    ${pairRuleHtml}
    ${roundRuleHtml}
    ${unavailableRuleHtml}

    <section class="lineup-score-card panel">
      <div>
        <span class="lineup-score-label">Projected game score${lineupLabState.mode === 'manual' ? '' : ` — ${escapeHtml(LINEUP_AUTO_MODES.find((mode) => mode.id === lineupLabState.mode)?.title || '')}`}</span>
        ${scoreLine}
      </div>
      <div class="lineup-score-notes">
        <span>${projected} of ${regularCount} games projected</span>
        ${tiebreakLine}
        ${caveats.map((note) => `<span>${note}</span>`).join('')}
      </div>
    </section>

    ${renderLineupDuos(lineupLabState.teamA, lineupLabState.teamB)}

    <section class="lineup-games-section">
      <div class="lineup-games-heading">
        <div><h3>Game lineup</h3><p>Change any player below; the score and every row update immediately.</p></div>
        <div class="lineup-legend"><span class="pill t-mixed">MIX</span> Woman + man <span class="pill t-female">W</span> Women <span class="pill t-male">M</span> Men</div>
      </div>
      <div class="panel scroll lineup-table-wrap">
        <table class="lineup-table">
          <thead><tr><th>#</th><th>Type</th><th class="l">${escapeHtml(lineupLabState.teamA)}</th><th>Projection</th><th class="l">${escapeHtml(lineupLabState.teamB)}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </section>`;

  elements.mainView.hidden = true;
  elements.teamView.hidden = true;
  elements.lineupView.hidden = false;
  elements.lineupLink.classList.add('active');
  elements.divisionFavorite.hidden = false;
  elements.subhead.textContent = 'Lineup Lab — hypothetical matchup planner';
  const titleSubject = divisionTitleSubject();
  document.title = titleSubject ? `Lineup Lab - ${titleSubject}` : 'Lineup Lab';
  refreshStickyLayout();
  if (scroll) window.scrollTo(0, 0);
}

function handleLineupLabChange(event) {
  if (event.target.id === 'lineup-team-a') {
    lineupLabState.teamA = event.target.value;
    // A new Team A means a whole new season list, so the previous matchup
    // index almost certainly points at something unrelated — default fresh
    // rather than keep it, same as opening the lab from a team's own page.
    lineupLabState.matchupIndex = lineupDefaultMatchupIndex(lineupLabState.teamA);
    lineupLabState.games = [];
    resetLineupMode();
    resetLineupOppMode();
    // Keeps ?team= in sync with the dropdown, the same way opening the lab
    // from a team's own page seeds it — so a refresh, or sharing the link,
    // lands back on the team just picked instead of whichever one the lab
    // first opened with. render:false skips handleRoute()'s own render (it
    // would scroll to top); this function's own renderLineupLab below does
    // the actual update, the same as every other change here.
    routeSetByApp = true;
    setRouteInUrl({ team: slugify(lineupLabState.teamA), player: '', lineup: true }, { render: false });
    renderLineupLab({ scroll: false });
    return;
  }
  if (event.target.id === 'lineup-matchup') {
    lineupLabState.matchupIndex = Number(event.target.value);
    lineupLabState.games = rebuildLineupLabGames();
    resetLineupMode();
    resetLineupOppMode();
    renderLineupLab({ scroll: false });
    return;
  }
  if (event.target.id === 'lineup-flex') {
    lineupLabState.flex = Number(event.target.value) || 0;
    lineupLabState.flexTouched = true;
    renderLineupLab({ scroll: false });
    return;
  }
  if (event.target.classList?.contains('lineup-available')) {
    const unavailable = lineupSideUnavailable(event.target.dataset.side === 'b' ? 'b' : 'a');
    const name = event.target.dataset.playerName;
    if (event.target.checked) unavailable.delete(name);
    else unavailable.add(name);
    renderLineupLab({ scroll: false });
    return;
  }
  const slot = event.target.closest('.lineup-slot');
  if (!slot) return;
  const game = lineupLabState.games[Number(slot.dataset.game)];
  if (!game) return;
  // A hand edit to our own side takes the lineup over from an auto mode, edit
  // included; an edit to the opponent's side just re-runs it. Likewise a hand
  // edit to a simulated opponent takes their side over, keeping the rest.
  if (slot.dataset.side === 'a') resetLineupMode({ keepFlex: true });
  if (slot.dataset.side === 'b') resetLineupOppMode();
  game[slot.dataset.side][Number(slot.dataset.slot)] = slot.value;
  renderLineupLab({ scroll: false });
}

function handleLineupLabClick(event) {
  if (!isPlainClick(event)) return;
  if (event.target.closest('.backlink')) {
    event.preventDefault();
    routeSetByApp = true;
    setRouteInUrl({ team: '', player: '', lineup: false });
    return;
  }
  const mode = event.target.closest('[data-lineup-mode]');
  if (mode && !mode.disabled) {
    selectLineupMode(mode.dataset.lineupMode);
    renderLineupLab({ scroll: false });
    return;
  }
  const oppMode = event.target.closest('[data-lineup-opp-mode]');
  if (oppMode) {
    selectLineupOppMode(oppMode.dataset.lineupOppMode);
    renderLineupLab({ scroll: false });
    return;
  }
  const actionElement = event.target.closest('[data-lineup-action]');
  const action = actionElement?.dataset.lineupAction;
  if (!action) return;
  if (action === 'available-all' || action === 'available-none' || action === 'available-no-subs') {
    const side = actionElement.dataset.side === 'b' ? 'b' : 'a';
    const teamName = side === 'b' ? lineupLabState.teamB : lineupLabState.teamA;
    const unavailable = lineupSideUnavailable(side);
    unavailable.clear();
    if (action === 'available-none') {
      for (const player of lineupRoster(teamName)) unavailable.add(player.name);
    }
    if (action === 'available-no-subs') {
      for (const name of lineupOutsideSubNames(teamName)) unavailable.add(name);
    }
    renderLineupLab({ scroll: false });
    return;
  }
  if (action === 'opp-reroll') {
    lineupLabState.oppRoll++;
    renderLineupLab({ scroll: false });
    return;
  }
  if (action === 'reset' || action === 'clear') {
    resetLineupMode();
    resetLineupOppMode();
  }
  if (action === 'reset') lineupLabState.games = rebuildLineupLabGames();
  // Clearing keeps the selected matchup — only the two sides' player picks
  // reset to blank — since the matchup itself is no longer an independent,
  // clearable choice the way a standalone Team B pairing used to be.
  if (action === 'clear') {
    lineupLabState.games = lineupLabState.games.map((game) => ({ ...game, a: ['', ''], b: ['', ''] }));
  }
  renderLineupLab({ scroll: false });
}

function getProjectedPlayerGames(player) {
  const projectedGames = [];
  for (const match of DATA.matches || []) {
    if (match.complete || !(match.games || []).length) continue;
    for (const game of match.games || []) {
      const playerOnHomeSide = game.h?.includes(player.name);
      const playerOnAwaySide = game.a?.includes(player.name);
      if (!playerOnHomeSide && !playerOnAwaySide) continue;
      const usPlayers = playerOnHomeSide ? game.h : game.a;
      const themPlayers = playerOnHomeSide ? game.a : game.h;
      const partner = usPlayers[0] === player.name ? usPlayers[1] : usPlayers[0];
      projectedGames.push({
        wk: match.week,
        opp: playerOnHomeSide ? match.away : match.home,
        t: game.t,
        with: partner || '',
        vs: [themPlayers[0] || '', themPlayers[1] || ''],
        projection: projectPendingGame(usPlayers, themPlayers),
      });
    }
  }
  projectedGames.sort((a, b) => a.wk - b.wk);

  const playoffProjected = [];
  for (const match of DATA.playoffs || []) {
    if (match.complete || !(match.games || []).length) continue;
    for (const game of match.games || []) {
      const playerOnHomeSide = game.h?.includes(player.name);
      const playerOnAwaySide = game.a?.includes(player.name);
      if (!playerOnHomeSide && !playerOnAwaySide) continue;
      const usPlayers = playerOnHomeSide ? game.h : game.a;
      const themPlayers = playerOnHomeSide ? game.a : game.h;
      const partner = usPlayers[0] === player.name ? usPlayers[1] : usPlayers[0];
      playoffProjected.push({
        wk: match.round || 1,
        opp: playerOnHomeSide ? match.away : match.home,
        t: game.t,
        with: partner || '',
        vs: [themPlayers[0] || '', themPlayers[1] || ''],
        projection: projectPendingGame(usPlayers, themPlayers),
        isPlayoff: true,
        ...(isTiebreakGame(game) ? { tb: 1 } : {}),
      });
    }
  }
  playoffProjected.sort((a, b) => a.wk - b.wk);

  return [...projectedGames, ...playoffProjected];
}

// The game-by-game log: the regular season's games, then the playoffs' in the
// same format under the round's name, then any projected games still to come.
// A playoff game's `wk` is its round.
function renderGameLogRows(player, projectedGames = []) {
  let gameLog = '';
  let lastWeek = null;
  let lastOpp = null;
  let lastIsPlayoff = false;
  const completedGames = [
    ...(player.games || []),
    ...(player.playoffGames || []).map((game) => ({ ...game, isPlayoff: true })),
  ];

  for (const game of completedGames) {
    if (game.wk !== lastWeek || game.opp !== lastOpp || Boolean(game.isPlayoff) !== lastIsPlayoff) {
      lastWeek = game.wk;
      lastOpp = game.opp;
      lastIsPlayoff = Boolean(game.isPlayoff);
      const subNote = game.sub && game.subFor
        ? ` <span class="mut">(sub for ${escapeHtml(game.subFor)})</span>`
        : '';
      const weekLabel = game.isPlayoff ? escapeHtml(playoffRoundLabel(game.wk)) : `Week ${game.wk}`;
      gameLog += `
        <tr class="wkrow"><td colspan="${GAME_LOG_COLSPAN}" class="l">${weekLabel} • vs ${escapeHtml(game.opp)}${subNote}</td></tr>
      `;
    }

    const resultClass = getWinLossClass(game.w);
    const forfeitTag = game.ff ? ' <span class="ff-tag">F</span>' : '';
    const partnerCell = game.ff
      ? '<span class="ff-tag" title="Forfeit / walkover — not counted in the rating">forfeit</span>'
      : nameWithSubTag(game.with, game.withSub);
    const opponentCell = game.ff ? '' : [0, 1]
      .map((i) => nameWithSubTag(game.vs[i], game.vsSub && game.vsSub[i]))
      .join(' / ');
    const expectation = game.ff
      ? NO_EXPECTATION
      : computeExpectedOutcome(player.name, game.with, game.vs[0], game.vs[1]);
    const expectTag = renderExpectationTag(expectation.margin, game.w === 1);
    const projection = describeProjectedOutcome(expectation);
    const tiebreakTag = isTiebreakGame(game)
      ? ' <span class="mut" title="Tiebreak round — played because the regular games split evenly">TB</span>'
      : '';
    gameLog += `
      <tr${game.ff ? ' class="ffrow"' : (game.sub ? ' class="subrow"' : '')}>
        ${renderGameTypeCell(game.t)}
        <td class="l">${partnerCell}</td>
        <td class="l">${opponentCell}</td>
        <td class="${resultClass}">${game.f}–${game.a}</td>
        <td class="${resultClass} l">${game.w ? 'W' : 'L'}${forfeitTag}${tiebreakTag}${expectTag}</td>
        <td class="${projection.resultClass}">${projection.displayLabel}${projection.estimateTag}</td>
      </tr>
    `;
  }

  let lastWasProjected = false;
  for (const game of projectedGames) {
    if (!lastWasProjected || game.wk !== lastWeek || game.opp !== lastOpp || Boolean(game.isPlayoff) !== lastIsPlayoff) {
      lastWasProjected = true;
      lastWeek = game.wk;
      lastOpp = game.opp;
      lastIsPlayoff = Boolean(game.isPlayoff);
      const weekLabel = game.isPlayoff ? escapeHtml(playoffRoundLabel(game.wk)) : `Week ${game.wk}`;
      gameLog += `
        <tr class="wkrow wkrow-projected">
          <td colspan="${GAME_LOG_COLSPAN}" class="l"><span class="mut">(projected)</span> ${weekLabel} • vs ${escapeHtml(game.opp)}</td>
        </tr>
      `;
    }

    const { projection } = game;
    gameLog += `
      <tr${projection.outcome === 'incomplete' ? ' class="tbdrow"' : ''}>
        ${renderGameTypeCell(game.t)}
        <td class="l">${game.with ? escapeHtml(game.with) : TBD_SLOT}</td>
        <td class="l">${renderPendingPair(game.vs)}</td>
        <td class="mut">${EMPTY_VALUE}</td>
        <td class="mut">${game.tb ? '<span title="Played only if the match is tied after the regular games">Tiebreak</span>' : 'Pending'}</td>
        <td class="${projection.resultClass}">${projection.displayLabel}${projection.estimateTag}</td>
      </tr>
    `;
  }

  return gameLog;
}

function renderOtherLeaguesSummary(player) {
  const index = getPlayerIndex();
  if (!Array.isArray(index) || !index.length) return '';

  const currentSlug = DATA.meta.divisionSlug || '';
  const currentLeague = DATA.meta.leagueType || '';

  // Match by playerId when available, fall back to exact name match.
  const others = index.filter((entry) => {
    const sameSlug = entry.slug === currentSlug && entry.league === currentLeague;
    if (sameSlug) return false;
    if (player.playerId && entry.playerId) {
      return entry.playerId === player.playerId;
    }
    return entry.name === player.name;
  });

  if (!others.length) return '';

  // Current seasons first, then archived ones newest-first — the same order
  // the home page's Player Finder uses (cpl/home.js), for the same reason: a
  // row for someone who has played four seasons is mostly history, and the one
  // that matters is the team they are on now.
  const sorted = others.slice().sort((a, b) => {
    if (!!a.archived !== !!b.archived) return a.archived ? 1 : -1;
    return String(b.season || '').localeCompare(String(a.season || ''));
  });

  // Two levels up to cpl/, then into the other league's redirect stub — see the
  // matching note on loadPlayerIndexScript's '../../compiled/player-index.js'.
  const rootPath = '../../';
  const rows = sorted.map((entry) => {
    const badgeClass = entry.league === 'travel' ? 'travel' : 'local';
    const badgeLabel = entry.league === 'travel' ? 'CPL' : 'Local';
    const locationParts = [];
    if (entry.club) locationParts.push(escapeHtml(entry.club));
    locationParts.push(escapeHtml(entry.division));
    const locationText = locationParts.join(' — ');
    const href = `${rootPath}${entry.league}/?d=${encodeURIComponent(entry.slug)}&team=${encodeURIComponent(slugify(entry.team))}&player=${encodeURIComponent(entry.playerId || slugify(player.name))}`;
    // Rating is per (player, division) — this entry's own division, not the
    // one open in this modal — so a player who is a 2.4 here and a -0.6 in a
    // tougher division both show their real number, not one borrowed from the
    // page they were found on.
    const ratingHtml = entry.rating == null
      ? ''
      : ` <span class="player-result-rating ${entry.rating >= 0 ? 'pos-diff' : 'neg-diff'}">${formatSignedValue(entry.rating, 1)}</span>`;
    // Named only on an archived row: on a current one it would repeat the same
    // label down every result for no information, the same reasoning the
    // Player Finder applies to this tag.
    const seasonHtml = entry.archived && entry.seasonLabel
      ? ` <span class="season-tag" title="Archived season">${escapeHtml(entry.seasonLabel)}</span>`
      : '';
    return `<a class="player-result-entry${entry.archived ? ' archived' : ''}" href="${escapeHtml(href)}">` +
      `<span class="league-badge ${badgeClass}">${badgeLabel}</span>` +
      `<span class="division-name">${locationText}</span>` +
      `<span class="team-name">· ${escapeHtml(entry.team)}</span>` +
      (entry.isCaptain ? ' <sup class="captain-tag" title="Team captain">C</sup>' : '') +
      (entry.isSub ? ' <span class="sub-tag" title="Sub — not a rostered team member">sub</span>' : '') +
      ratingHtml +
      seasonHtml +
      `</a>`;
  }).join('');

  return `<div class="other-leagues"><span class="other-leagues-label">Also plays in</span>` +
    `<div class="player-result-entries">${rows}</div></div>`;
}

// The player whose modal is on screen. Two things read it: the late-arriving
// finder index, which fills in one row without rebuilding the modal, and the
// detail shard, which must not paint into a modal the reader has since replaced
// by tapping a second name.
let openModalPlayer = null;

function refreshOtherLeaguesRow() {
  if (!openModalPlayer || elements.overlay.hidden) return;
  const host = elements.modalBody.querySelector('.other-leagues-host');
  if (host) host.innerHTML = renderOtherLeaguesSummary(openModalPlayer);
}

// Shown for the second or three a phone spends fetching the detail shard. The
// shapes match what replaces them, so the modal settles rather than jumps.
const MODAL_SKELETON = `
  <div class="mskel" aria-hidden="true">
    <div class="mskel-line" style="width:38%"></div>
    <div class="mskel-block"></div>
    <div class="mskel-line" style="width:60%"></div>
    <div class="mskel-line" style="width:52%"></div>
    <div class="mskel-line" style="width:56%"></div>
  </div>
  <p class="mskel-note">Loading match history…</p>
`;

// The match table's header row.
function matchLogHeadHtml() {
  return `
    <thead>
      <tr>
        <th class="l">Week</th>
        <th class="l">Opponent</th>
        <th>Ind. W–L</th>
        <th>Pts F–A</th>
        ${SINGLE_GENDER ? '' : '<th>Mixed</th><th>Same-gen</th>'}
        <th>Clutch</th>
        <th>Team result</th>
      </tr>
    </thead>
  `;
}

function renderModalBody(player) {
  const projectedGames = getProjectedPlayerGames(player);
  // Week by week, then the playoff rounds under their own names, as the
  // game-by-game log below does.
  const matchRows = renderMatchLogRows(player) + renderMatchLogRows(player, { playoff: true });
  const gameRows = renderGameLogRows(player, projectedGames);
  const gameCount = (player.games || []).length;
  const playoffGameCount = (player.playoffGames || []).length;
  const projectedCount = projectedGames.length;
  const ratingHistorySection = renderRatingHistorySection(player);

  let expectedWins = 0, expectedLosses = 0, upsetWins = 0, upsetLosses = 0;
  for (const game of [...(player.games || []), ...(player.playoffGames || [])]) {
    if (game.ff) continue;
    const em = computeExpectedOutcome(player.name, game.with, game.vs[0], game.vs[1]).margin;
    if (em === null || Math.abs(em) < 1.0) continue;
    if (em < 0 && game.w === 1) {
      upsetWins++;
    } else if (em > 0 && game.w === 0) {
      upsetLosses++;
    } else if (game.w === 1) {
      expectedWins++;
    } else {
      expectedLosses++;
    }
  }
  const upsetLine = renderUpsetSummary(expectedWins, expectedLosses, upsetWins, upsetLosses);
  const otherLeaguesSummary = renderOtherLeaguesSummary(player);

  return `
    <div class="other-leagues-host">${otherLeaguesSummary}</div>
    <table class="mlog">
      ${matchLogHeadHtml()}
      <tbody>${matchRows}</tbody>
    </table>
    ${ratingHistorySection}
    ${renderPartnerChemistrySection(player)}
    <div class="gtitle">Game-by-game log <span>${gameCount} games${playoffGameCount ? ` + ${playoffGameCount} playoff` : ''}${projectedCount ? ` + ${projectedCount} projected` : ''}${upsetLine}</span></div>
    <table class="mlog glog">
      <thead>
        <tr>
          ${GAME_TYPE_HEADER}
          <th class="l">Partner</th>
          <th class="l">Opponents</th>
          <th>Score</th>
          <th class="l">Result</th>
          <th>Projection</th>
        </tr>
      </thead>
      <tbody>${gameRows}</tbody>
    </table>
    <p class="mnote">The rating counts playoff matches like any other week, and the chart carries on through the playoff rounds a player played in, plus a last point after the final for everyone (every rating is solved together, so it moves a little after each round). The chart is cumulative through each week, so each point shows what the model would have said at that moment in the season; rank is the player&#39;s place among rated players in this division for that snapshot. Partner chemistry lists everyone they have partnered: <b>Chemistry</b> is how many points per game the pair beats (or trails) the margin their four ratings predict, shrunk toward 0 on small samples and shown only at 3+ rated games together; <b>Actual/g</b> and <b>Expected/g</b> are the pair&#39;s real and predicted average margins. Forfeits are left out. Match table = per-week match summary (league-recorded splits), then each playoff match under its round. Bottom = every individual game with partner, opponents and the actual final score, plus pending lineup projections when posted — a <b>TBD</b> slot is a lineup spot the team has not submitted yet, and a game with one still open cannot be projected.${SINGLE_GENDER ? '' : 'Type: <b>MIX</b> mixed • <b>W</b> women&#39;s • <b>M</b> men&#39;s. '}An <b>F</b> tag marks a forfeit/walkover (1–0) — it counts in the win/loss record but is excluded from the Rating. <b>sub</b> rows are intra-league sub appearances for another team and are not counted in the match total. Projection is rating-based and uses expected pair-rating margin (pts/game): <b>Proj W/L</b> = clear favorite/underdog (&gt;2.5 pt margin); <b>Slight W/L</b> = mild edge (1.0–2.5 pt margin); <b>Even</b> = too close to call (&lt;1.0 pt margin). For completed games the Result column shows: <b>exp</b> = result met expectations when there is a rating-based favorite; <b>↑</b> = upset win (overcame a pair-rating deficit of ≥1.0 pt); <b>↓</b> = upset loss (pair had a rating advantage of ≥1.0 pt). Tags appear only when all four players have a rating and the matchup is not rated Even.</p>
  `;
}

let lastFocusedElement = null;

function showModal() {
  lastFocusedElement = document.activeElement;
  elements.overlay.hidden = false;
  elements.modalClose.focus();
}

function hideModal() {
  if (elements.overlay.hidden) {
    return;
  }
  elements.overlay.hidden = true;
  openModalPlayer = null;
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
  lastFocusedElement = null;
}

// Keep Tab cycling inside the open modal.
function handleModalKeydown(event) {
  if (event.key !== 'Tab' || elements.overlay.hidden) {
    return;
  }
  const focusables = elements.overlay.querySelectorAll(
    'button, a[href], input, select, summary, [tabindex="0"]',
  );
  if (!focusables.length) {
    return;
  }
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function showPlayerModal(player) {
  if (!player) {
    return;
  }

  // Opens now rather than when the data lands. The detail shard is 55–101 KB
  // gzipped: on a phone that is one to three seconds in which a tapped name did
  // nothing visible at all, which reads as a dead link and gets tapped again.
  // The header is drawn from the summary the page already has — everything in it
  // but DIV RANK (from the rating history) is in DATA.players — so only the body
  // is a skeleton. Partner chemistry lives in the body for the same reason.
  openModalPlayer = player;
  elements.modalHead.innerHTML = renderModalHeader(player);
  elements.modalBody.innerHTML = MODAL_SKELETON;
  showModal();

  loadPlayerIndexScript();
  ensurePlayerDetails().then(() => {
    // A second name tapped while this was in flight owns the modal now.
    if (openModalPlayer !== player) return;
    elements.modalHead.innerHTML = renderModalHeader(player);
    elements.modalBody.innerHTML = renderModalBody(player);
  });
}

// `key` is a route key: playerId, a slugified name (legacy), or a display
// name coming from name-only contexts like duo rows.
function openPlayer(key) {
  routeSetByApp = true;
  const currentRoute = getRouteFromLocation();
  const player = findPlayerByRouteParam(key) ||
    DATA.players.find((candidate) => candidate.name === key);
  setRouteInUrl({
    team: currentRoute.team || '',
    player: player ? routeKeyForPlayer(player) : slugify(key),
    lineup: currentRoute.lineup,
    hash: currentFragment(),
  });
}

function closeModal() {
  const route = getRouteFromLocation();
  if (route.player) {
    if (routeSetByApp) {
      routeSetByApp = false;
      history.back();
      return;
    }
    setRouteInUrl({ team: route.team || '', player: '', lineup: route.lineup, hash: currentFragment() }, { replace: true });
    return;
  }

  hideModal();
}

function handleColumnSort(event) {
  const headerCell = event.target.closest('th');

  if (!headerCell) {
    return;
  }

  const nextSortKey = headerCell.dataset.k;

  if (!nextSortKey) {
    return;
  }

  if (nextSortKey === sortKey) {
    sortDirection *= -1;
  } else {
    sortKey = nextSortKey;
    sortDirection = nextSortKey === 'leagueRank' ? 1 : -1;
  }

  render();
}

function handlePlayerClick(event) {
  if (!isPlainClick(event)) return;
  const nameElement = event.target.closest('.pname');

  if (nameElement?.dataset.player) {
    event.preventDefault(); // real href for new-tab clicks; SPA routing for plain ones
    openPlayer(nameElement.dataset.player);
  }
}

function handleOverlayClick(event) {
  if (event.target === elements.overlay) {
    closeModal();
  }
}

function handleEscapeKey(event) {
  if (event.key === 'Escape') {
    closeModal();
  }
}

function getFilteredDuos() {
  const query = elements.search.value.trim().toLowerCase();
  const teamFilter = elements.team.value;

  return (DATA.duos || []).filter(
    (duo) =>
      (!teamFilter || duo.team === teamFilter) &&
      (!query ||
        duo.a.toLowerCase().includes(query) ||
        duo.b.toLowerCase().includes(query)),
  );
}

// Every Top Duos table — the division page's, the team page's, and the Lineup
// Lab's — so all three rank, color, sort, and link a pair the same way. # is
// each pair's position in the list as passed in (synergy order, after any
// filter), not a league-wide rank, and it stays with the pair when another
// column is sorted, so clicking # puts the table back the way it started.
// `limit` caps how many rows are drawn, after sorting — so a re-sort shows the
// top of the new order, not a reshuffle of the same rows.
function renderDuoTable(name, duos, { showTeam = true, emptyMessage, limit = Infinity }) {
  duoTableInputs[name] = { duos, showTeam, emptyMessage, limit };
  const { key: duoSortKey, direction } = duoTableSorts[name] || { key: 'rank', direction: 1 };
  const columns = showTeam ? DUO_COLUMNS : DUO_COLUMNS.filter(({ key }) => key !== 'team');
  const rankOf = new Map(duos.map((duo, index) => [duo, index + 1]));
  const getValue = DUO_SORT_VALUES[duoSortKey];
  const sorted = duos.slice().sort((a, b) => {
    const valueA = getValue(a, rankOf);
    const valueB = getValue(b, rankOf);
    const diff = typeof valueA === 'string' ? valueA.localeCompare(valueB) : valueA - valueB;
    return (diff * direction) || (rankOf.get(a) - rankOf.get(b));
  });

  const headerCells = columns.map(({ key, label, align }) => {
    const classes = [align === 'left' ? 'l' : '', key === duoSortKey ? 'sorted' : ''].filter(Boolean);
    const classAttr = classes.length ? ` class="${classes.join(' ')}"` : '';
    const ariaSort = key === duoSortKey ? (direction === -1 ? 'descending' : 'ascending') : 'none';
    return `<th scope="col" data-dk="${key}" tabindex="0" aria-sort="${ariaSort}"${classAttr}>${label}</th>`;
  }).join('');

  const rows = sorted
    .slice(0, limit)
    .map((duo) => {
      const rank = rankOf.get(duo);
      const synergyClass = duo.synergy >= 0 ? 'pos-diff' : 'neg-diff';
      const rankClass = rank <= 3 ? ` g${rank}` : '';
      const teamCell = showTeam
        ? `<td class="l"><span class="teamdot" style="background:${getTeamColor(duo.team)}"></span>${escapeHtml(duo.team ?? '')}</td>`
        : '';
      return `
        <tr class="duorow" data-player="${escapeHtml(duo.aId || duo.a)}" tabindex="0" role="button" aria-label="Open ${escapeHtml(duo.a)}'s player detail">
          <td class="l"><span class="pos${rankClass}">${rank}</span></td>
          <td class="l">${escapeHtml(duo.a)} <span class="amp">&amp;</span> ${escapeHtml(duo.b)}</td>
          ${teamCell}
          <td>${duo.n}</td>
          <td><b>${duo.w}</b>–${duo.l}</td>
          <td><span class="rating ${synergyClass}">${formatSignedValue(duo.synergy, 1)}</span></td>
          <td>${formatSignedValue(duo.avgActual, 1)}</td>
          <td class="mut">${formatSignedValue(duo.avgExpected, 1)}</td>
        </tr>
      `;
    })
    .join('')
    || `<tr><td colspan="${columns.length}" class="l mut" style="padding:16px">${emptyMessage}</td></tr>`;

  return `<table class="duo-table" data-duo-table="${name}"><thead><tr>${headerCells}</tr></thead><tbody>${rows}</tbody></table>`;
}

// Clicking the current column flips it; a new column starts at its natural
// direction — ascending for # and text, descending for numbers. Only the one
// table is replaced, then focus goes back to the header that was used.
// The button removes itself, so focus would otherwise drop to the document and
// leave a keyboard user back at the top of the page. It goes to the first row
// the button was hiding instead — where the reader was about to be anyway.
function handleShowAllClick(event) {
  const button = event.target.closest('button[data-show-all]');
  if (!button) return;
  const name = button.dataset.showAll;
  const shownBefore = name === 'players'
    ? elements.body.rows.length
    : elements.duoHost.querySelectorAll('.duorow').length;
  expandedTables.add(name);
  if (name === 'players') {
    render();
    elements.body.rows[shownBefore]?.querySelector('a, [tabindex]')?.focus();
  } else {
    renderDuos();
    elements.duoHost.querySelectorAll('.duorow')[shownBefore]?.focus();
  }
}

function handleDuoSort(event) {
  const th = event.target.closest('.duo-table th[data-dk]');
  if (!th) return;
  const table = th.closest('.duo-table');
  const name = table.dataset.duoTable;
  const key = th.dataset.dk;
  const current = duoTableSorts[name];
  duoTableSorts[name] = key === current?.key
    ? { key, direction: -current.direction }
    : { key, direction: DUO_ASCENDING.has(key) ? 1 : -1 };
  const host = table.parentElement;
  const { duos, ...options } = duoTableInputs[name];
  table.outerHTML = renderDuoTable(name, duos, options);
  host.querySelector(`.duo-table th[data-dk="${key}"]`)?.focus({ preventScroll: true });
  refreshStickyLayout();
}

function renderDuos() {
  const emptyMessage =
    elements.team.value || elements.search.value.trim()
      ? 'No duos with 3+ games together match the current filter.'
      : 'Not enough shared games yet — duos appear once a pair has played 3+ games together.';

  const duos = getFilteredDuos();
  const shown = elements.duoHostMore ? previewRowCount('duos', duos.length) : duos.length;
  elements.duoHost.innerHTML = renderDuoTable('division', duos, { emptyMessage, limit: shown });
  renderShowAll(elements.duoHostMore, 'duos', shown, duos.length, 'duos');
  refreshStickyLayout();
}

function formatMatchDate(iso) {
  if (!iso) {
    return '';
  }

  const date = new Date(iso);

  if (Number.isNaN(date.getTime())) {
    return iso;
  }

  const day = date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  const time = date.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  return `${day} · ${time}`;
}

// Compact date (e.g. "Jul 15") for the grid's next-matchup markers.
function formatShortDate(iso) {
  if (!iso) {
    return '';
  }

  const date = new Date(iso);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

// The id a match's block carries on either team's page. Built from the fixture
// rather than from whose page it is, so one fragment works from both sides — a
// head-to-head cell links to the opponent's page and needs the id to mean the
// same thing there. `kind` keeps a playoff round 2 apart from week 2.
function matchBlockId(match, kind = 'match') {
  return `${kind}-w${match.week}-${slugify(match.home)}-vs-${slugify(match.away)}`;
}

// A match block's heading: "Week 3", or for a playoff match the bracket's own
// round name — a team page hands playoff matches in with `week` set to their
// round number, which read as "Week 1" for the quarterfinals.
function teamMatchLabel(match, kind) {
  return kind === 'playoff' ? playoffRoundLabel(match.round ?? match.week) : `Week ${match.week}`;
}

function renderTeamMatchBlock(match, teamName, { kind = 'match' } = {}) {
  const homeSide = match.home === teamName;
  const usPoints = homeSide ? match.homePoints : match.awayPoints;
  const themPoints = homeSide ? match.awayPoints : match.homePoints;
  const usGames = homeSide ? match.homeGW : match.awayGW;
  const themGames = homeSide ? match.awayGW : match.homeGW;
  const opponent = homeSide ? match.away : match.home;
  const provisionalLabel = match.provisional ? ' <span class="mut">(provisional)</span>' : '';
  const won = homeSide === (match.result === 'home');

  let expectedWins = 0, expectedLosses = 0, upsetWins = 0, upsetLosses = 0;
  const matchSubs = new Set(match.subs || []);
  const formatSubAwarePlayers = (names, { sep = ' &amp; ', escape = false } = {}) => names
    .map((n) => (escape ? escapeHtml(n) : n) + (matchSubs.has(n) ? ' <span class="sub-tag" title="Intra-league sub">sub</span>' : ''))
    .join(sep);
  const gameRows = (match.games || [])
    .map((game, index, games) => {
      const divider = renderTiebreakDivider(games, index, GAME_TYPE_HEADER ? 6 : 5);
      const usPlayers = homeSide ? game.h : game.a;
      const themPlayers = homeSide ? game.a : game.h;
      const usScore = homeSide ? game.hs : game.as;
      const themScore = homeSide ? game.as : game.hs;
      const win = usScore > themScore;
      const resultClass = getWinLossClass(win);
      const expectation = game.ff
        ? NO_EXPECTATION
        : computeExpectedOutcome(usPlayers[0], usPlayers[1], themPlayers[0], themPlayers[1]);
      const expectedMargin = expectation.margin;
      const projection = describeProjectedOutcome(expectation);
      // A provisional match's game the league has no score for: shown with its
      // lineup and projection, but there's no result to compare against. So is
      // a playoff tiebreak game the match didn't need.
      if (game.ns) {
        return `${divider}
        <tr class="nsrow">
          ${renderGameTypeCell(game.t)}
          <td class="l">${formatSubAwarePlayers(usPlayers)}</td>
          <td class="l">${formatSubAwarePlayers(themPlayers, { sep: ' / ', escape: true })}</td>
          <td class="mut">—</td>
          <td class="l">${isTiebreakGame(game) ? TIEBREAK_NOT_PLAYED : '<span class="ns-tag" title="The league has no score for this game">No score</span>'}</td>
          <td class="${projection.resultClass}">${projection.displayLabel}${projection.estimateTag}</td>
        </tr>
      `;
      }
      if (expectedMargin !== null && Math.abs(expectedMargin) >= 1.0) {
        if (expectedMargin < 0 && win) {
          upsetWins++;
        } else if (expectedMargin > 0 && !win) {
          upsetLosses++;
        } else if (win) {
          expectedWins++;
        } else {
          expectedLosses++;
        }
      }
      const expectTag = renderExpectationTag(expectedMargin, win);
      return `${divider}
        <tr${game.ff ? ' class="ffrow"' : ''}>
          ${renderGameTypeCell(game.t)}
          <td class="l">${game.ff ? '<span class="ff-tag">forfeit</span>' : formatSubAwarePlayers(usPlayers)}</td>
          <td class="l">${game.ff ? '' : formatSubAwarePlayers(themPlayers, { sep: ' / ', escape: true })}</td>
          <td class="${resultClass}">${usScore}–${themScore}</td>
          <td class="${resultClass} l">${win ? 'W' : 'L'}${game.ff ? ' <span class="ff-tag">F</span>' : ''}${expectTag}</td>
          <td class="${projection.resultClass}">${projection.displayLabel}${projection.estimateTag}</td>
        </tr>
      `;
    })
    .join('');

  const upsetLine = renderUpsetSummary(expectedWins, expectedLosses, upsetWins, upsetLosses);
  const blockId = matchBlockId(match, kind);

  return `
    <div class="wk-block" id="${blockId}">
      <div class="wk-head">
        <span>${teamMatchLabel(match, kind)} • ${homeSide ? 'vs' : '@'} ${opponentLinkHtml(opponent, blockId)}${crossPodTag(teamName, opponent)}</span>
        <span class="${getWinLossClass(won)}">${won ? 'WON' : 'LOST'} ${usGames}–${themGames}${provisionalLabel}</span>
      </div>
      <div class="match-summary">Match points <b>${usPoints}–${themPoints}</b> • Games <b>${usGames}–${themGames}</b>${match.provisional ? ' • <span class="mut">Unverified</span>' : ''}${upsetLine}</div>
      <details>
        <summary>Game-by-game (${(match.games || []).length})</summary>
        <table class="mlog glog">
          <thead><tr>${GAME_TYPE_HEADER}<th class="l">Our pair</th><th class="l">Opponents</th><th>Score</th><th class="l">Result</th><th>Projection</th></tr></thead>
          <tbody>${gameRows}</tbody>
        </table>
      </details>
    </div>
  `;
}

function renderPendingTeamMatchBlock(match, teamName, { kind = 'match' } = {}) {
  const homeSide = match.home === teamName;
  const opponent = homeSide ? match.away : match.home;
  const scheduledTime = formatMatchDate(match.time);
  const gameCount = (match.games || []).length;
  const blockId = matchBlockId(match, kind);

  if (!gameCount) {
    return `
      <div class="wk-block pending-match" id="${blockId}">
        <div class="wk-head">
          <span>${teamMatchLabel(match, kind)} • ${homeSide ? 'vs' : '@'} ${opponentLinkHtml(opponent, blockId)}${crossPodTag(teamName, opponent)}</span>
          <span class="mut">${scheduledTime || 'TBD'}</span>
        </div>
        <div class="match-summary">Lineups have not been posted yet.</div>
      </div>
    `;
  }

  const projections = (match.games || []).map((game) => {
    const usPlayers = homeSide ? game.h : game.a;
    const themPlayers = homeSide ? game.a : game.h;
    return {
      game,
      usPlayers,
      themPlayers,
      projection: projectPendingGame(usPlayers, themPlayers),
    };
  });
  // The headline record is the regular games'; a tiebreak round still counts
  // toward what's posted, since captains are expected to set it.
  const tally = summarizeProjections(projections.filter(({ game }) => !isTiebreakGame(game)).map((entry) => entry.projection));
  const posting = summarizeLineupPosting(projections, teamName, opponent);

  const gameRows = projections.map(({ game, usPlayers, themPlayers, projection }, index) => {
    const resultClass = projection.outcome === 'win' || projection.outcome === 'loss' || projection.outcome === 'tie'
      ? projection.resultClass
      : '';
    const usSub = homeSide ? game.hSub : game.aSub;
    const themSub = homeSide ? game.aSub : game.hSub;
    return `${renderTiebreakDivider(match.games, index, GAME_TYPE_HEADER ? 5 : 4)}
      <tr${projection.outcome === 'incomplete' ? ' class="tbdrow"' : ''}>
        ${renderGameTypeCell(game.t)}
        <td class="l">${renderPendingPair(usPlayers, usSub)}</td>
        <td class="l">${renderPendingPair(themPlayers, themSub)}</td>
        <td class="${resultClass}">${projection.marginLabel}${projection.chemistryTag}</td>
        <td class="${resultClass}">${projection.resultLabel}${tally.rowTag(projection)}</td>
      </tr>
    `;
  }).join('');

  return `
    <div class="wk-block pending-match" id="${blockId}">
      <div class="wk-head">
        <span>${teamMatchLabel(match, kind)} • ${homeSide ? 'vs' : '@'} ${opponentLinkHtml(opponent, blockId)}</span>
        <span class="mut">${scheduledTime || 'TBD'}</span>
      </div>
      <div class="match-summary">${tally.summary}</div>
      ${renderPendingSubline(posting, tally)}
      <details>
        <summary>${posting.complete ? 'Projected game-by-game' : 'Lineup so far'} (${gameCount})</summary>
        <table class="mlog glog">
          <thead><tr>${GAME_TYPE_HEADER}<th class="l">Our pair</th><th class="l">Opponents</th><th>Exp margin</th><th>Projection</th></tr></thead>
          <tbody>${gameRows}</tbody>
        </table>
      </details>
    </div>
  `;
}

// A playoff round's name, from how many matches it holds: one is the
// Championship, two the Semifinals, four the Quarterfinals, then the Round of
// 16, 32, …. Counting from the round's own size rather than its place among
// the rounds drawn so far names it correctly before the later rounds exist —
// the bracket only shows up a round at a time, and a lone first round of four
// matches is the quarterfinals, not "the playoffs". A bye is listed as a match
// against no one, so a round with byes still counts out to its full size.
//
// The one exception is the medal round (see README "Working out who won"):
// two matches seeded 1v2 and 3v4 as the last round are the final and the
// bronze match, not a pair of semi-finals.
//
// Shared by the bracket and the Lineup Lab's matchup picker so the two name a
// round the same way.
function playoffRoundLabel(round = 1) {
  const playoffs = DATA.playoffs || [];
  const matches = playoffs.filter((match) => (match.round || 1) === (round || 1));
  const lastRound = Math.max(...playoffs.map((match) => match.round || 1));
  const seeds = (match) => [match.homeSeed, match.awaySeed].sort((a, b) => a - b).join('v');
  const isMedalRound = matches.length === 2 && (round || 1) === lastRound
    && matches.map(seeds).sort().join(',') === '1v2,3v4';
  if (matches.length <= 1 || isMedalRound) return 'Championship';
  if (matches.length === 2) return 'Semifinals';
  if (matches.length <= 4) return 'Quarterfinals';
  return `Round of ${2 ** Math.ceil(Math.log2(matches.length * 2))}`;
}

// The bracket's way into the Lineup Lab: one link per team in a match still to
// be played. A real href for new tabs (the lab defaults to the team's next
// unplayed match, which is this one once the regular season is over); a plain
// click opens this exact matchup — see handlePlayoffLabClick.
function playoffLabLinksHtml(match) {
  const link = (team) => {
    if (!ROSTERED_TEAMS.has(team)) return '';
    const url = new URL(window.location.href);
    url.searchParams.delete('player');
    url.searchParams.set('team', slugify(team));
    url.searchParams.set('lineup', '1');
    url.hash = '';
    return `<a href="${escapeHtml(`${url.pathname}${url.search}`)}" data-lineup-team="${escapeHtml(team)}" data-lineup-round="${match.round || 1}">${escapeHtml(team)}</a>`;
  };
  const links = [link(match.home), link(match.away)].filter(Boolean);
  return links.length ? `<div class="playoff-lab-links">Plan in Lineup Lab: ${links.join(' · ')}</div>` : '';
}

function handlePlayoffLabClick(event) {
  if (!isPlainClick(event)) return;
  const link = event.target.closest('[data-lineup-team]');
  if (!link) return;
  const teamName = link.dataset.lineupTeam;
  const round = Number(link.dataset.lineupRound) || 1;
  const index = lineupSeasonMatchesForTeam(teamName)
    .findIndex((match) => match.playoff && (match.round || 1) === round);
  if (index === -1) return;
  event.preventDefault();
  // Set before routing, so handleRoute sees no team change and keeps this
  // matchup rather than re-defaulting it.
  lineupLabState.teamA = teamName;
  lineupLabState.matchupIndex = index;
  lineupLabState.games = [];
  resetLineupMode();
  routeSetByApp = true;
  setRouteInUrl({ team: slugify(teamName), player: '', lineup: true });
}

function renderPlayoffs() {
  const playoffs = DATA.playoffs || [];
  const hasPlayoffs = DATA.meta && DATA.meta.hasPlayoffs;

  if (!hasPlayoffs || !playoffs.length) {
    // The whole section goes, heading and all, so it stays out of the table of
    // contents in the divisions that have no bracket.
    elements.playoffsSection.hidden = true;
    return;
  }

  // Group by round (weekNumber stored as 'round' in the compiled data).
  const byRound = new Map();
  for (const m of playoffs) {
    const r = m.round || 1;
    if (!byRound.has(r)) byRound.set(r, []);
    byRound.get(r).push(m);
  }
  const rounds = [...byRound.keys()].sort((a, b) => a - b);

  const renderPlayoffMatch = (m) => {
    const complete = m.complete;
    const homeSeedLabel = m.homeSeed != null ? `<span class="pseed">#${m.homeSeed}</span> ` : '';
    const awaySeedLabel = m.awaySeed != null ? `<span class="pseed">#${m.awaySeed}</span> ` : '';
    const scheduledTime = formatMatchDate(m.time);

    if (!complete) {
      const gameCount = (m.games || []).length;
      if (!gameCount) {
        return `
          <div class="wk-block pending-match">
            <div class="wk-head">
              <span>${homeSeedLabel}${escapeHtml(m.home)} vs ${awaySeedLabel}${escapeHtml(m.away)}</span>
              <span class="mut">${scheduledTime || 'TBD'}</span>
            </div>
            <div class="match-summary">Lineups have not been posted yet.</div>
            ${playoffLabLinksHtml(m)}
          </div>`;
      }
      const projections = (m.games || []).map((game) => ({
        game,
        usPlayers: game.h,
        themPlayers: game.a,
        projection: projectPendingGame(game.h, game.a),
      }));
      // As on a team's page: the record is the regular games', the posting
      // count includes the tiebreak round.
      const tally = summarizeProjections(projections.filter(({ game }) => !isTiebreakGame(game)).map((entry) => entry.projection));
      const posting = summarizeLineupPosting(projections, m.home, m.away);
      const gameRows = projections.map(({ game, projection }, index) => {
        const resultClass = projection.outcome === 'win' || projection.outcome === 'loss' || projection.outcome === 'tie'
          ? projection.resultClass
          : '';
        return `${renderTiebreakDivider(m.games, index, GAME_TYPE_HEADER ? 5 : 4)}
          <tr${projection.outcome === 'incomplete' ? ' class="tbdrow"' : ''}>
            ${renderGameTypeCell(game.t)}
            <td class="l">${renderPendingPair(game.h, game.hSub)}</td>
            <td class="l">${renderPendingPair(game.a, game.aSub)}</td>
            <td class="${resultClass}">${projection.marginLabel}${projection.chemistryTag}</td>
            <td class="${resultClass}">${projection.resultLabel}${tally.rowTag(projection)}</td>
          </tr>`;
      }).join('');
      return `
        <div class="wk-block pending-match">
          <div class="wk-head">
            <span>${homeSeedLabel}${escapeHtml(m.home)} vs ${awaySeedLabel}${escapeHtml(m.away)}</span>
            <span class="mut">${scheduledTime || 'TBD'}</span>
          </div>
          <div class="match-summary">${tally.summary}</div>
          ${renderPendingSubline(posting, tally)}
          ${playoffLabLinksHtml(m)}
          <details>
            <summary>${posting.complete ? 'Projected game-by-game' : 'Lineup so far'} (${gameCount})</summary>
            <table class="mlog glog">
              <thead><tr>${GAME_TYPE_HEADER}<th class="l">${escapeHtml(m.home)}</th><th class="l">${escapeHtml(m.away)}</th><th>Exp margin</th><th>Projection</th></tr></thead>
              <tbody>${gameRows}</tbody>
            </table>
          </details>
        </div>`;
    }

    const homeWon = m.result === 'home';
    const winnerClass = getWinLossClass(true);
    const loserClass = getWinLossClass(false);
    const gameRows = (m.games || []).map((game, index, games) => {
      const divider = renderTiebreakDivider(games, index, GAME_TYPE_HEADER ? 5 : 4);
      // A game the match didn't need (a playoff tiebreak) or the league left
      // without a score: its lineup, and no result.
      if (game.ns) {
        return `${divider}
        <tr class="nsrow">
          ${renderGameTypeCell(game.t)}
          <td class="l">${escapeHtml(game.h.join(' / '))}</td>
          <td class="l">${escapeHtml(game.a.join(' / '))}</td>
          <td class="mut">—</td>
          <td class="l">${isTiebreakGame(game) ? TIEBREAK_NOT_PLAYED : '<span class="ns-tag" title="The league has no score for this game">No score</span>'}</td>
        </tr>`;
      }
      const homeWin = game.hs > game.as;
      return `${divider}
        <tr${game.ff ? ' class="ffrow"' : ''}>
          ${renderGameTypeCell(game.t)}
          <td class="l">${game.ff ? '<span class="ff-tag">forfeit</span>' : escapeHtml(game.h.join(' / '))}</td>
          <td class="l">${game.ff ? '' : escapeHtml(game.a.join(' / '))}</td>
          <td class="${homeWin ? winnerClass : loserClass}">${game.hs}–${game.as}</td>
          <td class="${homeWin ? winnerClass : loserClass} l">${homeWin ? 'Home W' : 'Away W'}${game.ff ? ' <span class="ff-tag">F</span>' : ''}</td>
        </tr>`;
    }).join('');

    return `
      <div class="wk-block">
        <div class="wk-head">
          <span>${homeSeedLabel}<b class="${homeWon ? winnerClass : ''}">${escapeHtml(m.home)}</b> vs ${awaySeedLabel}<b class="${homeWon ? '' : winnerClass}">${escapeHtml(m.away)}</b></span>
          <span class="${homeWon ? winnerClass : loserClass}">${homeWon ? escapeHtml(m.home) : escapeHtml(m.away)} WON ${homeWon ? m.homeGW : m.awayGW}–${homeWon ? m.awayGW : m.homeGW}${m.provisional ? ' <span class="mut">(provisional)</span>' : ''}</span>
        </div>
        <div class="match-summary">Match points <b>${m.homePoints}–${m.awayPoints}</b> • Games <b>${m.homeGW}–${m.awayGW}</b>${m.provisional ? ' • <span class="mut">Unverified</span>' : ''}</div>
        <details>
          <summary>Game-by-game (${(m.games || []).length})</summary>
          <table class="mlog glog">
            <thead><tr>${GAME_TYPE_HEADER}<th class="l">${escapeHtml(m.home)}</th><th class="l">${escapeHtml(m.away)}</th><th>Score</th><th class="l">Result</th></tr></thead>
            <tbody>${gameRows}</tbody>
          </table>
        </details>
      </div>`;
  };

  const sectionsHtml = rounds.map((r) => {
    const matchesHtml = byRound.get(r).map(renderPlayoffMatch).join('');
    return `
      <div class="playoff-round">
        <h3 class="playoff-round-label">${playoffRoundLabel(r)}</h3>
        ${matchesHtml}
      </div>`;
  }).join('');

  // Every division's bracket on one page, opened on this dashboard's own
  // season — the overview holds finished seasons as well as live ones. Not for
  // an upcoming season, which the overview leaves out. Two levels up to cpl/,
  // like the other hand-written paths in this file (see loadPlayerIndexScript).
  const overviewSeason = DATA.meta.seasonStatus !== 'upcoming' && DATA.meta.seasonSlug;
  const overviewLink = overviewSeason
    ? `<p class="playoffs-overview-link"><a class="app-link" href="../../playoffs/?season=${encodeURIComponent(overviewSeason)}">Every division\u2019s playoffs →</a></p>`
    : '';

  // The heading lives in index.html with the other section headings, so it gets
  // the same collapse toggle and contents entry.
  elements.playoffsHost.innerHTML = `<div class="playoff-bracket">${sectionsHtml}</div>${overviewLink}`;
  elements.playoffsSection.hidden = false;
}

// One section of a team page, in the shape the section machinery reads: a
// `section.msec` with an id, a `.sec-name` inside a `.sec-toggle`, and a
// `.msec-body`. Being that shape is the whole qualification — it is what earns
// the section a chip in the strip and a collapse toggle on its heading, exactly
// as the dashboard's sections do from the page's own markup.
//
// The ids name the kind of section, not the team, so the reader's collapse
// choices survive walking from one team page to the next: put Match history away
// once and it stays away. They are prefixed `team-` because the stored list of
// collapsed sections spans both views and #playoffs already means the
// division's bracket.
function teamSection(id, name, tag, body) {
  return `
    <section class="msec team-section" id="${id}">
      <h3>
        <button type="button" class="sec-toggle" aria-expanded="true" aria-controls="${id}-body"><span class="sec-name">${escapeHtml(name)}</span></button>
        <span class="tag">${escapeHtml(tag)}</span>
      </h3>
      <div class="msec-body" id="${id}-body">${body}</div>
    </section>`;
}

function renderTeamPage(team, { scroll = true } = {}) {
  const color = getTeamColor(team.name);
  // The card you clicked to get here is seeded within its pod, so this page says
  // the same number: a rank that changed on the way through would read as a bug.
  const group = podGroupOf(team);
  const rankTeams = group.teams;
  const rank = rankTeams.findIndex((candidate) => candidate.name === team.name) + 1;
  const rankLabel = group.label
    ? `#${rank} in ${escapeHtml(group.label)}`
    : `#${rank} in standings`;
  // A pod rank alone leaves the division leader unstated: three teams can all be
  // "#1 in <pod>", and a team can top its pod while sitting mid-table overall. So
  // where there is a pod at all, the division-wide rank leads and the pod rank
  // follows. An undivided division's rank is already the overall one.
  const overallLabel = group.label
    ? `#${DATA.teams.findIndex((candidate) => candidate.name === team.name) + 1} overall`
    : '';
  // powerRank is compiled within this same group, over the teams that have a power
  // rating at all — a team with no rated games isn't in the ranking, so counting it
  // in the denominator would make the last-placed team "#5 of 6".
  const powerRanked = rankTeams.filter((candidate) => !isMissing(candidate.power)).length;
  // The rank label names the group, which is the league's pod wherever it publishes
  // one — so a separate "Pod Southwest" beside "#2 in Southwest" says it twice. It
  // still earns its place where the group is something else: a schedule section
  // spanning several pods, or an undivided division with no group at all.
  const podMeta = team.reportedPod && team.reportedPod !== group.label
    ? `<span>Pod <b>${escapeHtml(team.reportedPod)}</b></span>`
    : '';
  const roster = DATA.players
    .filter((player) => player.team === team.name);
  const duprValues = roster
    .map((player) => DUPR_RATINGS[player.playerId]?.rating)
    .filter((rating) => Number.isFinite(rating));
  const averageDupr = duprValues.length
    ? duprValues.reduce((sum, rating) => sum + rating, 0) / duprValues.length
    : null;
  const duos = DATA.duos.filter((duo) => duo.team === team.name);
  const history = DATA.matches
    .filter((match) => match.complete && (match.home === team.name || match.away === team.name))
    .sort((a, b) => a.week - b.week);
  const upcoming = DATA.matches
    .filter((match) => !match.complete && (match.home === team.name || match.away === team.name))
    .sort((a, b) => a.week - b.week);
  const playoffMatches = (DATA.playoffs || [])
    .filter((match) => match.home === team.name || match.away === team.name)
    .sort((a, b) => (a.round || 1) - (b.round || 1))
    .map((m) => ({ ...m, week: m.round }));
  const powerClass = isMissing(team.power) ? '' : (team.power >= 0 ? 'pos-diff' : 'neg-diff');

  const rosterColumns = [
    { key: 'name', label: 'Player', align: 'left' },
    { key: 'rating', label: 'Rating' },
    { key: 'dupr', label: 'DUPR' },
    { key: 'conf', label: 'Conf' },
    // <br> wraps a two-word label onto a second line, same trick the main
    // table's COLUMNS uses for these two — it keeps the column no wider than
    // its longest word instead of its full label, which matters more here now
    // that this table carries four more columns than it used to.
    { key: 'soo', label: 'Opp <br>Str' },
    { key: 'sop', label: 'Partner <br>Str' },
    { key: 'wl', label: 'W–L' },
    { key: 'winPct', label: 'Win%' },
    { key: 'diff', label: '+/–' },
    { key: 'mixed', label: 'Mixed' },
    { key: 'mixedWinPct', label: 'Mixed <br>Win%' },
    { key: 'gender', label: 'Gendr' },
    { key: 'genderWinPct', label: 'Gendr <br>Win%' },
    { key: 'gamesPlayed', label: 'GP' },
    // Mixed is always 0–0 in a single-gender division and Gender just repeats
    // the overall record/win%, same reasoning as the main table's COLUMNS filter.
  ].filter(({ key }) => !(SINGLE_GENDER && (key === 'mixed' || key === 'mixedWinPct' || key === 'gender' || key === 'genderWinPct')));

  const sortedRoster = roster.slice().sort((a, b) => comparePlayers(a, b, rosterSortKey, rosterSortDirection));

  const rosterHeaderCells = rosterColumns.map(({ key, label, align }) => {
    const classes = [];
    if (align === 'left') classes.push('l');
    if (key === rosterSortKey) classes.push('sorted');
    const classAttr = classes.length ? ` class="${classes.join(' ')}"` : '';
    const ariaSort = key === rosterSortKey ? (rosterSortDirection === -1 ? 'descending' : 'ascending') : 'none';
    return `<th scope="col" data-rk="${key}" tabindex="0" aria-sort="${ariaSort}"${classAttr}>${label}</th>`;
  }).join('');

  const genderSplitCells = (player) => SINGLE_GENDER ? '' : `
        <td>${renderCell(player, 'mixed')}</td>
        <td>${formatCategoryWinPct(player.mixedWins, player.mixedLosses)}</td>
        <td>${renderCell(player, 'gender')}</td>
        <td>${formatCategoryWinPct(player.genderWins, player.genderLosses)}</td>
  `;

  const rosterRows = sortedRoster
    .map((player) => `
      <tr>
        <td class="l">${renderCell(player, 'name')}</td>
        <td>${renderCell(player, 'rating')}</td>
        <td>${renderCell(player, 'dupr')}</td>
        <td>${renderCell(player, 'conf')}</td>
        <td>${renderCell(player, 'soo')}</td>
        <td>${renderCell(player, 'sop')}</td>
        <td>${renderCell(player, 'wl')}</td>
        <td>${player.winPct.toFixed(0)}%</td>
        <td>${renderCell(player, 'diff')}</td>
        ${genderSplitCells(player)}
        <td>${player.gamesPlayed}</td>
      </tr>
    `)
    .join('');

  const formatCard = (label, record) => {
    const [wins, losses] = record;
    return `<div class="fmt-card"><div class="l">${label}</div><div class="v">${formatRecordWithPct(wins, losses)}</div><div class="p">${formatWinPct(wins, losses)}% game wins</div></div>`;
  };

  const duosMarkup = `<div class="panel scroll">${renderDuoTable('team', duos, {
    showTeam: false,
    emptyMessage: 'No duos with 3+ games together yet.',
  })}</div>`;

  const upcomingMarkup = upcoming.length
    ? upcoming.map((match) => renderPendingTeamMatchBlock(match, team.name)).join('')
    : '<div class="mut" style="font-size:13px;padding:4px 0">No upcoming matches scheduled.</div>';

  const historyMarkup = history.length
    ? history.map((match) => renderTeamMatchBlock(match, team.name)).join('')
    : '<div class="mut" style="font-size:13px">No completed matches yet.</div>';

  const playoffMarkup = playoffMatches.length
    ? playoffMatches.map((match) =>
        match.complete
          ? renderTeamMatchBlock(match, team.name, { kind: 'playoff' })
          : renderPendingTeamMatchBlock(match, team.name, { kind: 'playoff' })
      ).join('')
    : null;

  elements.teamView.innerHTML = `
    <a class="backlink" href="${standingsHref()}">← All standings</a>
    <div class="team-hero" style="border-top:3px solid ${color};padding-top:12px">
      <h2><span class="teamdot" style="background:${color};width:12px;height:12px"></span> ${escapeHtml(team.name)} ${favoriteStarHtml('team', teamFavoriteId(team.name), team.name, teamFavoriteHref(team.name), divisionTitleSubject())}</h2>
      <div class="team-meta">
        ${overallLabel ? `<span><b>${overallLabel}</b></span>` : ''}
        <span><b>${rankLabel}</b></span>
        ${podMeta}
        <span>Record <b>${team.w}–${team.l}</b></span>
        <span>Games <b>${formatRecordWithPct(team.gw, team.gl)}</b></span>
        ${averageDupr == null ? '' : `<span title="Average of ${duprValues.length} rostered player${pluralize(duprValues.length, '', 's')} with a numeric DUPR rating">Avg DUPR <b>${averageDupr.toFixed(3)}</b></span>`}
        <span>PF <b>${team.pf}</b> · PA <b>${team.pa}</b> · ${formatDiffSpan(team.diff)}</span>
        <span>Power <b class="${powerClass}">${isMissing(team.power) ? EMPTY_VALUE : formatSignedValue(team.power)}</b> <span class="mut">(#${team.powerRank} of ${powerRanked})</span></span>
      </div>
    </div>
    <nav class="section-toc" id="team-section-toc" aria-label="Jump to a section"></nav>
    ${teamSection('team-splits', 'Game-type splits', 'team game record by format', `
      <div class="fmt-cards">${
        SINGLE_GENDER === 'Male' ? formatCard("Men's", team.fmt.male)
        : SINGLE_GENDER === 'Female' ? formatCard("Women's", team.fmt.female)
        : `${formatCard('Mixed', team.fmt.mixed)}${formatCard("Men's", team.fmt.male)}${formatCard("Women's", team.fmt.female)}`
      }</div>`)}
    ${teamSection('team-roster', 'Roster', roster.length ? `${roster.length} players • click a name for detail` : 'not published', roster.length
      ? `<div class="panel scroll"><table id="roster-table"><thead><tr>
        ${rosterHeaderCells}
      </tr></thead><tbody>${rosterRows}</tbody></table></div>`
      : '<div class="mut" style="font-size:13px">The league has not published a roster for this team.</div>')}
    ${teamSection('team-duos', 'Best duos', 'chemistry on this roster (3+ games)', duosMarkup)}
    ${teamSection('team-history', 'Match history', 'by week', historyMarkup)}
    ${teamSection('team-pending', 'Pending matchups', 'scheduled + projected game lines when available', upcomingMarkup)}
    ${playoffMarkup ? teamSection('team-playoffs', 'Playoffs', 'knockout bracket', playoffMarkup) : ''}
  `;
  elements.mainView.hidden = true;
  if (elements.lineupView) elements.lineupView.hidden = true;
  elements.teamView.hidden = false;
  elements.lineupLink?.classList.remove('active');
  // The division header stays on screen behind the team page (only #mainview
  // swaps out), so its star has to be hidden explicitly here — otherwise it
  // reads as "favorite the team page you're looking at" and stars the
  // division instead. showMainView un-hides it on the way back.
  elements.divisionFavorite.hidden = true;
  elements.subhead.textContent = `${team.name} — team page`;
  // Same fix as renderHeader's division-level title: the tab should say which
  // team's page is open, not just the division it belongs to. showMainView
  // restores the division-level title on the way back; the player modal never
  // touches document.title at all, so opening one over this page can't affect it.
  {
    const titleSubject = divisionTitleSubject();
    document.title = titleSubject ? `${team.name} - ${titleSubject}` : team.name;
  }
  // The strip is rebuilt with the rest of the page, so its collapse state has to
  // be re-applied before anything measures it — and the roster table needs
  // measuring for overflow now that it is visible.
  applyAllSectionStates();
  observeToc();

  const rosterHead = document.getElementById('roster-table')?.querySelector('thead');
  const handleRosterSort = (event) => {
    if (event.type === 'keydown' && !isActivationKey(event)) return;
    const th = event.target.closest('th[data-rk]');
    if (!th) return;
    if (event.type === 'keydown') event.preventDefault();
    const key = th.dataset.rk;
    if (key === rosterSortKey) {
      rosterSortDirection *= -1;
    } else {
      rosterSortKey = key;
      rosterSortDirection = key === 'name' ? 1 : -1;
    }
    renderTeamPage(team, { scroll: false });
  };
  rosterHead?.addEventListener('click', handleRosterSort);
  rosterHead?.addEventListener('keydown', handleRosterSort);

  if (scroll) {
    window.scrollTo(0, 0);
    // A head-to-head cell arrives with the match it was about in the fragment.
    // Only on a fresh navigation: a roster re-sort re-renders with scroll:false
    // and must leave the reader where they were.
    applyLocationFragment();
  }
}

function showMainView() {
  elements.teamView.hidden = true;
  if (elements.lineupView) elements.lineupView.hidden = true;
  elements.mainView.hidden = false;
  elements.lineupLink?.classList.remove('active');
  // Undo renderTeamPage's team-specific <title>; a player modal opened from
  // here never sets document.title, so there's nothing else to restore.
  applyDivisionTitle();
  // Undoes renderTeamPage hiding the division star — recomputed rather than
  // just un-hiding, so it still reflects whatever favoriting happened while
  // the team page (or a player modal opened from it) was on screen.
  renderDivisionFavoriteButton();
  renderSummary();
  // Back to the dashboard's own strip: its chips have to be re-marked against
  // where the page now sits, and the observer re-pointed off the team page's.
  renderSectionToc();
  observeToc();
  refreshStickyLayout();
  window.scrollTo(0, 0);
  // Back to the top by default, but not over a fragment: closing a player modal
  // that was opened from Top Duos returns here with #top-duos still in the URL,
  // and the reader's place is the whole reason it was carried across.
  applyLocationFragment();
}

function handleRoute() {
  const route = getRouteFromLocation();

  hideModal();

  if (route.lineup && elements.lineupView) {
    // ?team= alongside ?lineup=1 names Team A — set by the nav link's click
    // handler and left in the URL, so this same seeding runs identically on
    // a hard refresh or a shared link, not just the click that got here.
    const requestedTeam = route.team &&
      DATA.teams.find((candidate) => slugify(candidate.name) === route.team);
    const teamChanged = Boolean(requestedTeam && requestedTeam.name !== lineupLabState.teamA);
    if (teamChanged) {
      lineupLabState.teamA = requestedTeam.name;
      // Landing here from a team's own page, the natural matchup is whoever
      // they play next — exactly what lineupDefaultMatchupIndex picks, so
      // there's nothing team-B-specific left to seed here; Team B and the
      // games grid both follow from the matchup once ensureLineupLabState /
      // renderLineupLab run below.
      lineupLabState.matchupIndex = lineupDefaultMatchupIndex(requestedTeam.name);
      lineupLabState.games = [];
      resetLineupMode();
    }
    // Opening or closing a player modal over the lab only changes ?player=.
    // The lab's lineup lives in lineupLabState, not the URL, so a re-render
    // here would change nothing but would scroll to the top and drop focus
    // from wherever the reader was in the games grid. Render only when
    // arriving at the lab or switching Team A.
    if (elements.lineupView.hidden || teamChanged) renderLineupLab();
    const player = route.player ? findPlayerByRouteParam(route.player) : null;
    if (player) showPlayerModal(player);
    return;
  }

  if (route.team) {
    const teamSlug = route.team;
    const team = DATA.teams.find((candidate) => slugify(candidate.name) === teamSlug);
    const player = findPlayerByRouteParam(route.player);

    if (team) {
      rosterSortKey = 'rating';
      rosterSortDirection = -1;
      renderTeamPage(team);
      if (player) {
        showPlayerModal(player);
      }
      return;
    }
  }

  if (route.player) {
    const player = findPlayerByRouteParam(route.player);

    if (player) {
      showPlayerModal(player);
      return;
    }
  }

  showMainView();
}

function handleTeamCardClick(event) {
  // Cards, table rows, and a match block's opponent link all carry the slug, so
  // one handler routes any of them. Only the opponent link also carries a
  // fragment — it lands the opponent's page on this same matchup rather than
  // at its top (see opponentLinkHtml / matchBlockId).
  if (!isPlainClick(event)) return;
  const card = event.target.closest('[data-team]');

  if (card?.dataset.team) {
    event.preventDefault(); // real href for new-tab clicks; SPA routing for plain ones
    routeSetByApp = true;
    setRouteInUrl({ team: card.dataset.team, player: '', hash: card.dataset.fragment || '' });
  }
}

function handleDuoClick(event) {
  const row = event.target.closest('.duorow');

  if (row?.dataset.player) {
    openPlayer(row.dataset.player);
  }
}

function handlePartnerRowClick(event) {
  const row = event.target.closest('.partner-row');

  if (row?.dataset.player) {
    openPlayer(row.dataset.player);
  }
}

// Every grid rendered on this page, in the order the sections appear. One entry
// per schedule section, or a single entry for the whole division when it has no
// sections.
//
// These are the schedule sections, not the league's pods the cards group by (see
// cardPodGroups). A matrix has to contain every matchup it displays, and only the
// sections guarantee that: teams play across the league's pods, so a per-pod
// matrix would drop the cross-pod results with nowhere to put them. A section
// spanning several pods is headed by all of them — "Northeast / Southeast /
// Southwest" — which is honest about what the table covers.
//
// Only the matrix needs this. Its columns are the opponents, so a division-wide
// matrix would be mostly hatching for pairs that never meet — splitting it per
// section is what keeps it readable. The by-week grid's columns are the weeks, the
// same set for every section, so splitting it only repeats one header row and stops
// the reader comparing a week across the division; see renderResultsGrid.
function gridSections() {
  const podCount = DATA.meta && DATA.meta.podCount > 1 ? DATA.meta.podCount : 1;
  if (podCount <= 1) {
    return [{ heading: '', teams: DATA.teams.map((team) => team.name) }];
  }
  return Array.from({ length: podCount }, (_, index) => ({
    heading: podLabel(index + 1),
    teams: DATA.teams.filter((team) => team.pod === index + 1).map((team) => team.name),
  })).filter((section) => section.teams.length);
}

// The matrix is one column per opponent, so its width is the pod size and its
// area is the pod size squared — but a team meets only 7 or 8 opponents whatever
// the pod size, so past a certain point most of that area is the hatching for
// pairs that never meet. In the 21-team section of 3.5 (50+) it is 63% of the
// cells. The by-week grid is one column per week instead, which is a constant,
// and nearly every cell holds a match.
//
// By week is the default everywhere, not only where the matrix has outgrown the
// page. Sizing the default to the pod meant the same section changed shape when
// a team joined it, and one reading for the whole league is worth more than the
// couple of columns a small pod saves. The matrix stays a click away.
const DEFAULT_GRID_VIEW = 'weeks';
let gridView = prefs.gridView === 'matrix' ? 'matrix' : DEFAULT_GRID_VIEW;

function renderResultsGrid() {
  const allTeams = DATA.teams.map((team) => team.name);
  const results = {};
  allTeams.forEach((row) => { results[row] = {}; allTeams.forEach((col) => { results[row][col] = []; }); });
  (DATA.matches || []).filter((match) => match.complete).forEach((match) => {
    if (!results[match.home] || !results[match.away]) return;
    const homeWon = match.result === 'home';
    const matchId = matchBlockId(match);
    results[match.home][match.away].push({ gf: match.homeGW, ga: match.awayGW, win: homeWon, pd: match.homePoints - match.awayPoints, week: match.week, provisional: !!match.provisional, matchId });
    results[match.away][match.home].push({ gf: match.awayGW, ga: match.homeGW, win: !homeWon, pd: match.awayPoints - match.homePoints, week: match.week, provisional: !!match.provisional, matchId });
  });

  // All pairs that appear anywhere in the schedule (played or upcoming).
  const scheduledPairs = new Set();
  (DATA.matches || []).forEach((match) => {
    scheduledPairs.add(`${match.home}||${match.away}`);
    scheduledPairs.add(`${match.away}||${match.home}`);
  });

  // Each team's next scheduled opponent, marked in that team's row.
  const upcoming = {};
  (DATA.matches || []).filter((match) => !match.complete).forEach((match) => {
    [[match.home, match.away], [match.away, match.home]].forEach(([team, opponent]) => {
      if (!upcoming[team] || match.week < upcoming[team].week) {
        upcoming[team] = { opponent, week: match.week, time: match.time, matchId: matchBlockId(match) };
      }
    });
  });

  const entryHtml = (entry) => `
    <div class="entry ${entry.win ? 'win' : 'loss'}">
      <div class="wk">Wk ${entry.week}${entry.provisional ? ' · Provisional' : ''}</div>
      <div class="res">${entry.win ? 'W' : 'L'}</div>
      <div class="sc">${entry.gf}–${entry.ga}<span class="gword"> games</span></div>
      <div class="pd ${entry.pd >= 0 ? 'pos-diff' : 'neg-diff'}">${formatSignedValue(entry.pd)}</div>
    </div>`;

  const nextHtml = (info) => `
    <div class="entry next">
      <div class="wk">Wk ${info.week}</div>
      <div class="res">NEXT</div>
      <div class="sc">${escapeHtml(formatShortDate(info.time))}</div>
    </div>`;

  // Every match a team plays, keyed by team then week. A week can hold two: pods
  // that run a Saturday and a Sunday fixture both count as the same week.
  const byTeamWeek = {};
  allTeams.forEach((team) => { byTeamWeek[team] = {}; });
  (DATA.matches || []).forEach((match) => {
    [[match.home, match.away, true], [match.away, match.home, false]].forEach(([team, opponent, home]) => {
      if (!byTeamWeek[team]) return;
      if (!byTeamWeek[team][match.week]) byTeamWeek[team][match.week] = [];
      const played = !!match.complete;
      byTeamWeek[team][match.week].push({
        opponent,
        played,
        win: played ? (match.result === 'home') === home : null,
        gf: home ? match.homeGW : match.awayGW,
        ga: home ? match.awayGW : match.homeGW,
        pd: home ? match.homePoints - match.awayPoints : match.awayPoints - match.homePoints,
        time: match.time,
        provisional: !!match.provisional,
        matchId: matchBlockId(match),
      });
    });
  });

  // Only rostered teams have a page to open. Passing a match's block id has
  // the click land on the matchup itself — inside Match history or Pending
  // matchups — rather than at the top of a team page the reader then has to
  // scan for it.
  const teamLink = (name, fragment = '') => (ROSTERED_TEAMS.has(name)
    ? `data-team="${slugify(name)}"${fragment ? ` data-fragment="${escapeHtml(fragment)}"` : ''}`
      + ` tabindex="0" role="link" aria-label="Open ${escapeHtml(name)} team page${fragment ? ' at this matchup' : ''}"`
    : '');

  // Row headers carry the abbreviation, not the full name. The row-header column
  // is `white-space: nowrap`, so a full name set its width for the whole table —
  // "Pickleball Kingdom Tinton Falls" alone made 3.25 Womens scroll. The full
  // name stays in the title, and the key below the grid spells every one out.
  const rowHeader = (name) => (
    `<th class="row" ${teamLink(name)} title="${escapeHtml(name)}"><span class="gdot" style="background:${getTeamColor(name)}"></span><span class="abbr">${escapeHtml(teamLabel(name))}</span></th>`
  );

  // Every code the section actually shows, spelled out. Built from what was
  // rendered rather than from the team list, so an opponent with no row of its
  // own is still decodable.
  const keyHtml = (names) => {
    const items = [...new Set(names)]
      .sort((a, b) => teamCode(a).localeCompare(teamCode(b)))
      .map((name) => `<span class="gkey-item"><b>${escapeHtml(teamCode(name))}</b> ${escapeHtml(name)}</span>`)
      .join('');
    return `<div class="grid-key">${items}</div>`;
  };

  // The earliest unplayed match for each team, so NEXT marks the one match it
  // actually means. Every later fixture is dated but unlabelled — in this view
  // the week column already puts them in order.
  const nextUnplayed = {};
  allTeams.forEach((team) => {
    const pending = Object.keys(byTeamWeek[team] || {})
      .map(Number)
      .sort((a, b) => a - b)
      .flatMap((week) => byTeamWeek[team][week].filter((entry) => !entry.played));
    if (pending.length) nextUnplayed[team] = pending[0];
  });

  // Each entry carries its own link now: a week can hold two matches for the
  // same team, and each still points at its own match block. The <td> used to
  // hold the one link a single-match week needed, but that left a doubled
  // week with two cards and nowhere for either link to go.
  const weekEntryHtml = (entry, team) => {
    const opponent = escapeHtml(entry.opponent);
    const code = escapeHtml(teamCode(entry.opponent));
    const provisional = entry.provisional ? ' · P' : '';
    const link = teamLink(team, entry.matchId);
    if (!entry.played) {
      const imminent = nextUnplayed[team] === entry;
      return `
        <div class="entry next" ${link}>
          <div class="wk opp" title="${opponent}">${code}</div>
          ${imminent ? '<div class="res">NEXT</div>' : ''}
          <div class="sc">${escapeHtml(formatShortDate(entry.time))}</div>
        </div>`;
    }
    return `
      <div class="entry ${entry.win ? 'win' : 'loss'}" ${link}>
        <div class="wk opp" title="${opponent}${entry.provisional ? ' · provisional result' : ''}">${code}${provisional}</div>
        <div class="res">${entry.win ? 'W' : 'L'}</div>
        <div class="sc">${entry.gf}–${entry.ga}<span class="gword"> games</span></div>
        <div class="pd ${entry.pd >= 0 ? 'pos-diff' : 'neg-diff'}">${formatSignedValue(entry.pd)}</div>
      </div>`;
  };

  // Rows are teams and columns are weeks, so the width is the length of the
  // season however many teams share the grid. The opponent moves inside the
  // cell, which is what the four-character code is for.
  const renderWeeksForTeams = (teams) => {
    const weeks = Array.from(new Set(
      teams.flatMap((team) => Object.keys(byTeamWeek[team] || {}).map(Number)),
    )).sort((a, b) => a - b);

    if (!weeks.length) return '';

    const headRow = `<tr><th class="row"></th>${weeks
      .map((week) => `<th class="col" scope="col">Wk ${week}</th>`)
      .join('')}</tr>`;

    const bodyRows = teams
      .map((team) => {
        const cells = weeks
          .map((week) => {
            const entries = (byTeamWeek[team][week] || []).slice()
              .sort((a, b) => String(a.time || '').localeCompare(String(b.time || '')));
            if (!entries.length) return '<td class="bye"></td>';

            const played = entries.filter((entry) => entry.played);
            let className;
            if (!played.length) {
              className = 'upcoming';
            } else {
              const wins = played.filter((entry) => entry.win).length;
              const losses = played.length - wins;
              if (wins > losses) className = 'win';
              else if (losses > wins) className = 'loss';
              else className = 'split';
            }
            if (entries.length > 1) className += '-multi';

            // Each card opens this row's own team at its own match, not the
            // opponent: the reader is following one team across the season, and
            // wants that team's side of the fixture. The matrix does the same
            // with its row. A doubled week holds two cards and two links now —
            // `played` still marks the cell as clickable so long as the team has
            // a page to open at all, whether it holds one card or two.
            const cellClass = ROSTERED_TEAMS.has(team) ? `played ${className}` : className;
            const inner = entries.map((entry) => weekEntryHtml(entry, team)).join('');
            return `<td class="${cellClass}">${inner}</td>`;
          })
          .join('');
        return `<tr>${rowHeader(team)}${cells}</tr>`;
      })
      .join('');

    // Opponents as well as rows: a team can face someone with no row here, from
    // another section or dropped from the division mid-season.
    const shown = teams.concat(teams.flatMap((team) => weeks.flatMap(
      (week) => (byTeamWeek[team][week] || []).map((entry) => entry.opponent),
    )));

    // The wrapper holds the table and nothing else. The key has to sit outside
    // it: it is how you read the codes in the cells, and inside the scroller it
    // slid away exactly when you scrolled far enough to need it.
    return `<div class="grid-wrap"><table class="gweeks"><thead>${headRow}</thead><tbody>${bodyRows}</tbody></table></div>${keyHtml(shown)}`;
  };

  const renderMatrixForTeams = (teams) => {
    const headRow = `<tr><th class="row"></th>${teams
      .map((col) => `<th class="col" scope="col"><span class="gdot" style="background:${getTeamColor(col)}"></span>${escapeHtml(teamLabel(col))}</th>`)
      .join('')}</tr>`;

    const bodyRows = teams
      .map((row) => {
        const cells = teams
          .map((col) => {
            if (row === col) {
              return '<td class="self"></td>';
            }
            const list = results[row][col].sort((a, b) => a.week - b.week);
            const next = upcoming[row] && upcoming[row].opponent === col ? upcoming[row] : null;
            if (list.length === 0 && !next) {
              return scheduledPairs.has(`${row}||${col}`) ? '<td class="empty">—</td>' : '<td class="non-opp"></td>';
            }
            const total = list.length + (next ? 1 : 0);
            let className;
            if (list.length === 0) {
              className = 'upcoming';
            } else {
              const wins = list.filter((e) => e.win).length;
              const losses = list.length - wins;
              if (wins > losses) {
                className = 'win';
              } else if (losses > wins) {
                className = 'loss';
              } else {
                className = 'split';
              }
            }
            if (total > 1) {
              className += '-multi';
            }
            const inner = list.map(entryHtml).join('') + (next ? nextHtml(next) : '');
            // Home and away stacked in one cell are two fixtures with no single
            // block to point at; one meeting, played or upcoming, has one.
            let fragment = '';
            if (list.length === 1 && !next) {
              fragment = list[0].matchId;
            } else if (!list.length && next) {
              fragment = next.matchId;
            }
            return `<td class="played ${className}" ${teamLink(row, fragment)}>${inner}</td>`;
          })
          .join('');
        return `<tr>${rowHeader(row)}${cells}</tr>`;
      })
      .join('');

    // The matrix needs the key too now. Its column headers were decodable only
    // because the row headers spelled the same teams out in the same order, and
    // they no longer do.
    return `<div class="grid-wrap"><table class="gmatrix"><thead>${headRow}</thead><tbody>${bodyRows}</tbody></table></div>${keyHtml(teams)}`;
  };

  const matrixCap = `<div class="grid-cap">Read across a row: how that team fared against each opponent — <b>week</b>, <b>game wins–losses</b>, and <b>net point differential</b>. Green = won the match, red = lost; each entry is colored individually when teams split their two meetings. Matches are decided by games won, so a team can win the match yet be negative on points. A grey <b>NEXT</b> box marks that team's next scheduled matchup. Blank = not yet played; hatched = not scheduled to meet. Cells stack both meetings once teams play home and away.</div>`;

  const weeksCap = `<div class="grid-cap">Read across a row: that team's season week by week — <b>opponent</b>, <b>game wins–losses</b>, and <b>net point differential</b>. Green = won the match, red = lost. Matches are decided by games won, so a team can win the match yet be negative on points. A grey <b>NEXT</b> box marks a scheduled matchup. Blank = no match that week. Opponents are shown by the code in the key below the grid; a cell holds two entries where a pod plays twice in one week. Rows are in standings order, and reading down a column shows how the whole division fared that week. Click a cell for that opponent's page, or a team name for its own.</div>`;

  const renderForTeams = gridView === 'weeks' ? renderWeeksForTeams : renderMatrixForTeams;
  const cap = gridView === 'weeks' ? weeksCap : matrixCap;
  // By week is one table for the division: its columns are the weeks, which every
  // pod shares, so reading down a column across the whole division is something
  // the pod split took away for nothing. The matrix keeps the split — its columns
  // are the opponents, and division-wide that is mostly cells for pairs who never
  // meet. Row order is the standings order either way.
  const sections = gridView === 'weeks'
    ? [{ heading: '', teams: allTeams }]
    : gridSections();

  if (sections.length === 1 && !sections[0].heading) {
    elements.gridHost.innerHTML = `${renderForTeams(sections[0].teams)}${cap}`;
  } else {
    elements.gridHost.innerHTML = sections
      .map(({ heading, teams }) => (
        `<div class="grid-pod-section"><h3 class="pod-heading">${escapeHtml(heading)}</h3>${renderForTeams(teams)}</div>`
      ))
      .join('') + cap;
  }
  // By week is one column per week; the matrix is one per opponent. Which of
  // them overflows the page is the whole question here.
  refreshStickyLayout();
}

function renderGridViewToggle() {
  elements.gridViewToggle.querySelectorAll('button[data-gridview]').forEach((button) => {
    const on = button.dataset.gridview === gridView;
    button.classList.toggle('on', on);
    button.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
}

function handleGridViewClick(event) {
  const button = event.target.closest('button[data-gridview]');
  if (!button || button.dataset.gridview === gridView) return;
  gridView = button.dataset.gridview;
  writePrefs({ gridView });
  renderGridViewToggle();
  renderResultsGrid();
}

// Team clicked in the swarm legend, or null when no team is singled out. Set
// by handleSwarmLegendClick; renderBeeswarm reads it to dim every other
// team's dots so the selected team's ratings stand out.
let swarmHighlightTeam = null;

function computeSwarmLayout(players, geometry) {
  const { xScale, cy, top, bottom, radius } = geometry;
  const minDist = 2 * radius + 1; // required center-to-center distance between dots
  const nodes = players
    .slice()
    .sort((a, b) => a.rating - b.rating)
    .map((player) => ({ player, x: xScale(player.rating), y: cy }));
  const placed = [];
  // Nodes are placed in rating order, so `placed` is sorted by x and only its
  // tail can be within minDist of the node being placed. Walking back from the
  // end and stopping at the first dot out of horizontal reach gives the same
  // answer as checking every dot, without the quadratic scan — which, run once
  // per candidate slot, was the slowest part of rendering a large division.
  const overlaps = (x, y) => {
    for (let index = placed.length - 1; index >= 0; index -= 1) {
      const other = placed[index];
      const dx = other.x - x;
      if (dx <= -minDist) return false;
      const dy = other.y - y;
      if (dx * dx + dy * dy < minDist * minDist) return true;
    }
    return false;
  };
  nodes.forEach((node) => {
    // Scan outward from the centre line in 1px steps for the closest free slot.
    let best = cy;
    for (let offset = 0; offset <= (bottom - top) / 2; offset += 1) {
      const candidates = offset === 0 ? [cy] : [cy - offset, cy + offset];
      const slot = candidates.find((y) => y >= top + radius && y <= bottom - radius && !overlaps(node.x, y));
      if (slot !== undefined) {
        best = slot;
        break;
      }
    }
    node.y = best;
    placed.push(node);
  });
  return placed;
}

function renderBeeswarm() {
  const players = DATA.players.filter((player) => player.rating != null);
  const W = 720, H = 250, left = 34, right = 34, top = 14, bottom = 40;
  const cy = (top + (H - bottom)) / 2;
  const domainMin = -5, domainMax = 5;
  const xScale = (value) => left + ((value - domainMin) / (domainMax - domainMin)) * (W - left - right);
  const radius = 5.4;
  const placed = computeSwarmLayout(players, { xScale, cy, top, bottom: H - bottom, radius });

  let gridlines = '';
  for (let tick = -4; tick <= 4; tick += 1) {
    const x = xScale(tick);
    const zero = tick === 0;
    gridlines += `<line x1="${x}" y1="${top}" x2="${x}" y2="${H - bottom}" stroke="var(--line)" stroke-width="${zero ? 1.4 : 1}"${zero ? '' : ' stroke-dasharray="2 4"'} opacity="${zero ? 0.9 : 0.5}"/>`;
    gridlines += `<text x="${x}" y="${H - bottom + 18}" text-anchor="middle" font-size="11" fill="var(--mut)">${tick > 0 ? '+' : ''}${tick}</text>`;
  }
  const avgLabel = `<text x="${xScale(0)}" y="${H - bottom + 33}" text-anchor="middle" font-size="10.5" fill="var(--mut)">league average</text>`;
  const axisLabel = `<text x="${W - right}" y="${top - 3}" text-anchor="end" font-size="10.5" fill="var(--mut)">Rating (net points / game)</text>`;

  const dots = placed
    .map((node) => {
      const { player } = node;
      const opacity = (0.5 + 0.5 * (player.confidence / 100)).toFixed(2);
      const dimmed = swarmHighlightTeam && player.team !== swarmHighlightTeam;
      const highlighted = swarmHighlightTeam && player.team === swarmHighlightTeam;
      const cls = `swarm-dot${dimmed ? ' swarm-dot--dim' : ''}${highlighted ? ' swarm-dot--highlight' : ''}`;
      return `<circle class="${cls}" data-player="${escapeHtml(routeKeyForPlayer(player))}" data-team="${escapeHtml(player.team)}" tabindex="0" role="button" aria-label="Open ${escapeHtml(player.name)}'s player detail" cx="${node.x.toFixed(1)}" cy="${node.y.toFixed(1)}" r="${radius}" fill="${getTeamColor(player.team)}" stroke="rgb(0 0 0 / 25%)" stroke-width="0.5" opacity="${opacity}"/>`;
    })
    .join('');

  const legend = DATA.teams
    // DATA.teams is standings order (best team first) — fine for the standings
    // table, but a reader hunting for one team in this legend wants A-to-Z.
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((team) => {
      const active = swarmHighlightTeam === team.name;
      return `<button type="button" class="swarm-legend-item${active ? ' on' : ''}" data-team="${escapeHtml(team.name)}" aria-pressed="${active ? 'true' : 'false'}"><i style="background:${getTeamColor(team.name)}"></i>${escapeHtml(team.name)}</button>`;
    })
    .join('');

  elements.swarmHost.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Distribution of player ratings, one dot per player, colored by team">
      ${gridlines}${avgLabel}${axisLabel}${dots}
    </svg>
    <div class="swarm-legend">${legend}</div>
    <div class="swarm-tip" id="swarm-tip"></div>`;
}

function handleGridClick(event) {
  // Body cells in both views, plus the by-week row headers, which are the only
  // way to reach the team a row is about once its cells point at its opponents.
  // A by-week cell can hold two entries when a team plays twice in the same
  // week, so the link lives on the entry itself rather than the shared <td>.
  const cell = event.target.closest('.entry[data-team], td.played[data-team], th.row[data-team]');
  if (cell?.dataset.team) {
    routeSetByApp = true;
    setRouteInUrl({ team: cell.dataset.team, player: '', hash: cell.dataset.fragment || '' });
  }
}

function handleSwarmClick(event) {
  const dot = event.target.closest('.swarm-dot');
  if (dot?.dataset.player) {
    openPlayer(dot.dataset.player);
  }
}

function handleSwarmOver(event) {
  const dot = event.target.closest('.swarm-dot');
  const tip = document.getElementById('swarm-tip');
  if (!dot || !tip) {
    return;
  }
  const player = findPlayerByRouteParam(dot.dataset.player);
  if (!player) {
    return;
  }
  const ratingColor = player.rating >= 0 ? 'var(--win)' : 'var(--loss)';
  tip.innerHTML =
    `<b>${escapeHtml(player.name)}</b><br>` +
    `<span style="color:${ratingColor};font-weight:700">${formatSignedValue(player.rating, 1)}</span> pts/game · ${player.confidence}% conf<br>` +
    `<span style="color:var(--mut)">${escapeHtml(player.team)}</span>`;
  const host = elements.swarmHost.getBoundingClientRect();
  const rect = dot.getBoundingClientRect();
  tip.style.left = `${rect.left - host.left + rect.width / 2}px`;
  tip.style.top = `${rect.top - host.top - tip.offsetHeight - 8}px`;
  tip.style.opacity = '1';
}

function handleSwarmLegendClick(event) {
  const button = event.target.closest('.swarm-legend-item');
  if (!button?.dataset.team) return;
  // Click again to clear it — this is a toggle, not a one-way filter.
  swarmHighlightTeam = swarmHighlightTeam === button.dataset.team ? null : button.dataset.team;
  renderBeeswarm();
}

function handleSwarmOut(event) {
  if (event.target.closest('.swarm-dot')) {
    const tip = document.getElementById('swarm-tip');
    if (tip) {
      tip.style.opacity = '0';
    }
  }
}

function initialize() {
  stickyLayoutHeld = true;
  migrateLegacyHashRoute();
  renderHeader();
  renderDivisionSelector();
  renderSummary();
  renderStandingsViewToggle();
  renderTeams();
  renderPlayoffs();
  renderGridViewToggle();
  renderResultsGrid();
  renderTeamFilterOptions();
  renderPodFilterOptions();
  // One gender in the division means the filter can only ever be a no-op.
  elements.gender.hidden = Boolean(SINGLE_GENDER);
  renderTableHead();
  renderDuos();
  renderBeeswarm();
  // After renderPlayoffs, so the contents strip knows whether this division has
  // a bracket section to list.
  applyAllSectionStates();

  elements.head.addEventListener('click', handleColumnSort);
  elements.mainView.addEventListener('click', handleSectionToggleClick);
  elements.mainView.addEventListener('click', handleShowAllClick);
  elements.sectionToc.addEventListener('click', handleTocClick);
  // The team page's sections and strip are rebuilt on every render, so their
  // handlers are delegated from the view itself rather than attached to markup
  // that is replaced the next time the reader sorts the roster.
  elements.teamView.addEventListener('click', handleSectionToggleClick);
  elements.teamView.addEventListener('click', handleTocClick);
  elements.lineupView?.addEventListener('change', handleLineupLabChange);
  elements.lineupView?.addEventListener('click', handleLineupLabClick);
  elements.lineupView?.addEventListener('click', handleDuoClick);
  elements.lineupView?.addEventListener('click', handleDuoSort);
  elements.lineupView?.addEventListener('toggle', handleLineupDuosToggle, true);
  elements.playoffsHost.addEventListener('click', handlePlayoffLabClick);
  elements.lineupLink?.addEventListener('click', (event) => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    routeSetByApp = true;
    // A second click on the nav link while the lab is already open is read as
    // "leave it" rather than "reload it" — the same link doubles as the way
    // in and the way out, alongside the "← All standings" link inside the
    // lab itself.
    const isOpen = elements.lineupLink.classList.contains('active');
    // ?team=, if the current URL has one, is carried through either way:
    // opening from a team's own page takes it into the lab as Team A
    // (handleRoute seeds lineupLabState from it — done there, not here, so a
    // refresh or a shared link lands the same way a click does), and closing
    // takes the same slug back out, landing on that team's page again rather
    // than dropping to plain standings. Only genuinely blank — opened from
    // standings, with no team in the URL to begin with — closes to standings.
    const teamSlug = getRouteFromLocation().team;
    setRouteInUrl({ team: teamSlug, player: '', lineup: !isOpen });
  });
  document.addEventListener('click', handleFragmentLinkClick);
  document.addEventListener('click', handlePlayerClick);
  // One handler for every star on the page — the division header's, and any
  // team-page or player-modal one a render just created — see
  // handleFavoriteStarClick.
  document.addEventListener('click', handleFavoriteStarClick);
  elements.teams.addEventListener('click', handleTeamCardClick);
  // Match history / Pending matchups opponent links live in the team view, not
  // the teams list — same handler, different container.
  elements.teamView.addEventListener('click', handleTeamCardClick);
  elements.standingsView.addEventListener('click', handleStandingsViewClick);
  elements.teamView.addEventListener('click', (event) => {
    if (!isPlainClick(event)) return;
    if (event.target.closest('.backlink')) {
      event.preventDefault();
      routeSetByApp = true;
      setRouteInUrl({ team: '', player: '' });
    }
  });
  elements.gridHost.addEventListener('click', handleGridClick);
  elements.gridViewToggle.addEventListener('click', handleGridViewClick);
  elements.duoHost.addEventListener('click', handleDuoClick);
  elements.duoHost.addEventListener('click', handleDuoSort);
  elements.teamView.addEventListener('click', handleDuoClick);
  elements.teamView.addEventListener('click', handleDuoSort);
  elements.swarmHost.addEventListener('click', handleSwarmClick);
  elements.swarmHost.addEventListener('click', handleSwarmLegendClick);
  elements.swarmHost.addEventListener('mouseover', handleSwarmOver);
  elements.swarmHost.addEventListener('mouseout', handleSwarmOut);
  elements.modalBody.addEventListener('click', handlePartnerRowClick);
  elements.modalClose.addEventListener('click', closeModal);
  elements.overlay.addEventListener('click', handleOverlayClick);
  elements.overlay.addEventListener('keydown', handleModalKeydown);
  document.addEventListener('keydown', handleEscapeKey);

  // Keyboard activation for the click-driven interactive elements.
  const activateOnKeydown = (handler) => (event) => {
    if (!isActivationKey(event)) return;
    if (!event.target.closest('[tabindex]')) return;
    event.preventDefault();
    handler(event);
  };
  // "How the Rating works" needs no handler of its own any more: it is an
  // ordinary fragment link, and handleFragmentLinkClick opens the <details> and
  // the collapsed section around it on the way.

  elements.head.addEventListener('keydown', activateOnKeydown(handleColumnSort));
  elements.gridHost.addEventListener('keydown', activateOnKeydown(handleGridClick));
  elements.duoHost.addEventListener('keydown', activateOnKeydown(handleDuoClick));
  elements.duoHost.addEventListener('keydown', activateOnKeydown(handleDuoSort));
  elements.teamView.addEventListener('keydown', activateOnKeydown(handleDuoClick));
  elements.teamView.addEventListener('keydown', activateOnKeydown(handleDuoSort));
  elements.lineupView?.addEventListener('keydown', activateOnKeydown(handleDuoClick));
  elements.lineupView?.addEventListener('keydown', activateOnKeydown(handleDuoSort));
  elements.swarmHost.addEventListener('keydown', activateOnKeydown(handleSwarmClick));
  elements.modalBody.addEventListener('keydown', activateOnKeydown(handlePartnerRowClick));
  window.addEventListener('popstate', () => {
    routeSetByApp = false;
    handleRoute();
  });

  // The strip wraps at narrow widths, so its height is a function of the
  // viewport. ResizeObserver where it exists; the resize event is the fallback.
  observeToc();
  // A resize changes which tables overflow whether or not the strip rewraps, so
  // this listener is not a ResizeObserver fallback — it is needed either way.
  window.addEventListener('resize', refreshStickyLayout);
  // A mirrored header is fixed, so nothing moves it but this.
  window.addEventListener('scroll', onScrollFrame, { passive: true });

  // The Team filter and search box also drive the Top Duos table; gender and
  // min-games apply to the player table only (they don't affect pairs).
  getRequiredElement('team').addEventListener('input', renderDuos);
  getRequiredElement('search').addEventListener('input', renderDuos);
  ['search', 'team', 'pod', 'gender', 'captain', 'minq'].forEach((id) => {
    getRequiredElement(id).addEventListener('input', render);
  });

  render();
  stickyLayoutHeld = false;
  // Applies any fragment the page was opened with: handleRoute lands in either
  // showMainView or renderTeamPage, and both re-apply it once they have content.
  // Every view handleRoute can land in measures the sticky layers itself, which
  // is the one layout the held calls above were waiting for. A bare ?player=
  // opens its modal without passing through a view, so that one is paid here.
  handleRoute();
  if (stickyLayoutOwed) refreshStickyLayout();
}

// Nothing here used to have an error state at all: a throw anywhere in
// initialize left whichever sections had already rendered and stopped, and a
// throw in an async path after it left the page looking finished and quietly
// stale. Either way the reader saw half a dashboard and no reason for it.
//
// One banner covers both. It replaces #mainview rather than sitting above it,
// because the sections behind it are the half-built state that caused the
// confusion, and it offers the two things that actually help: reload, or go
// back to a division that works.
let loadErrorShown = false;

function showFatalError(error) {
  window.console.error('CPL dashboard failed:', error);
  // First one wins. A failed render usually throws again on the next event, and
  // redrawing the banner under a reader who is mid-click is its own bug.
  if (loadErrorShown) return;
  loadErrorShown = true;
  const host = document.getElementById('mainview');
  if (!host) return;
  host.innerHTML = loadErrorHtml(
    "Couldn't load these standings. Reload the page, or go back to all divisions.",
    'Go back to all divisions',
    '../',
  );
  const teamView = document.getElementById('teamview');
  if (teamView) teamView.hidden = true;
  const lineupView = document.getElementById('lineupview');
  if (lineupView) lineupView.hidden = true;
}

// A rejected promise never reaches the try/catch below, and neither does a throw
// inside a listener registered by it — so both are caught where they surface.
window.addEventListener('error', (event) => showFatalError(event.error || event.message));
window.addEventListener('unhandledrejection', (event) => showFatalError(event.reason));

try {
  initialize();
} catch (error) {
  showFatalError(error);
}
