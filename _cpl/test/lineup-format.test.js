// The Lineup Lab's match format before a division's first posted lineup
// (_cpl/modules/lineup-format.js, lineupGamesFromMatchup in cpl/app.js).
//
// Synthetic caches for the module; one archived dashboard, its lineups taken
// away, for the lab. Winter 2026 — the season this was written for — is live,
// so nothing here reads it.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const { previousLineupFormat, divisionKind } = require('../modules/lineup-format');
const { parseSeasonSlug } = require('../modules/seasons');
const { archivedDivisions } = require('./helpers/compiled');
const { loadApp } = require('./helpers/app-harness');

const GENDER_API = 'https://example.test/gender/api';
const MIXED_API = 'https://example.test/api';
const season = (slug, status) => ({ slug, label: slug, status, ...parseSeasonSlug(slug) });

// A cache laid out the way _cpl/data-travel/ is. `seasons` maps a season slug
// to its divisions: { slug, divisionName, apiBase, matches: [[type, …], …] }.
function cache(seasons) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cpl-lineup-format-'));
  for (const [slug, divisions] of Object.entries(seasons)) {
    fs.mkdirSync(path.join(dir, slug), { recursive: true });
    fs.writeFileSync(path.join(dir, slug, 'divisions.json'), JSON.stringify(divisions.map((d) => ({ slug: d.slug, divisionName: d.divisionName, apiBase: d.apiBase }))));
    for (const division of divisions) {
      fs.mkdirSync(path.join(dir, slug, division.slug));
      fs.writeFileSync(path.join(dir, slug, division.slug, 'matchupDetails.json'), JSON.stringify(division.matches.map((types, i) => ({
        matchupId: `${division.slug}-${i}`,
        details: { lineups: { lineups: { $values: types.map((matchType) => ({ matchType })) } } },
      }))));
    }
  }
  return dir;
}

const times = (n, type) => Array(n).fill(type);
const WOMENS = times(32, 'female');
const MIXED = [...times(4, 'mixed'), ...times(2, 'female'), ...times(2, 'male')];

test('a division takes the format its kind played last season', () => {
  const dir = cache({
    '2026-fall': [
      { slug: 'aaaa0001', divisionName: '3.25 Womens', apiBase: GENDER_API, matches: [WOMENS, WOMENS] },
      { slug: 'bbbb0002', divisionName: '3.5', apiBase: MIXED_API, matches: [MIXED] },
    ],
  });
  const seasons = [season('2026-winter', 'current'), season('2026-fall', 'archived')];
  const womens = previousLineupFormat('travel', '2026-winter', 'Female', seasons, { dataDir: dir });
  assert.deepEqual(womens, { from: { slug: '2026-fall', label: '2026-fall' }, games: WOMENS });
  assert.deepEqual(previousLineupFormat('travel', '2026-winter', null, seasons, { dataDir: dir }).games, MIXED);
});

test('the most common format wins, so one short match does not set it', () => {
  const dir = cache({
    '2026-fall': [{ slug: 'aaaa0001', divisionName: '3.25 Womens', apiBase: GENDER_API, matches: [WOMENS, times(24, 'female'), WOMENS] }],
  });
  const seasons = [season('2026-winter', 'current'), season('2026-fall', 'archived')];
  assert.equal(previousLineupFormat('travel', '2026-winter', 'Female', seasons, { dataDir: dir }).games.length, 32);
});

test('the newest archived season that played the kind decides, never a live one', () => {
  const dir = cache({
    '2026-fall': [{ slug: 'aaaa0001', divisionName: '3.5', apiBase: MIXED_API, matches: [MIXED] }],
    '2026-spring': [{ slug: 'bbbb0002', divisionName: '3.75 Mens', apiBase: GENDER_API, matches: [times(30, 'male')] }],
    '2025-fall': [{ slug: 'cccc0003', divisionName: '4.5 Mens', apiBase: GENDER_API, matches: [times(28, 'male')] }],
  });
  const seasons = [season('2026-winter', 'current'), season('2026-fall', 'archived'), season('2026-spring', 'archived'), season('2025-fall', 'archived')];
  // Fall had no men's division, so Spring's is the newest one.
  assert.equal(previousLineupFormat('travel', '2026-winter', 'Male', seasons, { dataDir: dir }).from.slug, '2026-spring');
  // While Fall is still pinned current, it is not "last season" yet.
  const pinned = seasons.map((s) => (s.slug === '2026-fall' ? { ...s, status: 'current' } : s));
  assert.equal(previousLineupFormat('travel', '2026-winter', null, pinned, { dataDir: dir }), null);
});

test('no format for the local leagues, or with nothing to go on', () => {
  const dir = cache({ '2026-fall': [{ slug: 'aaaa0001', divisionName: '3.5', apiBase: MIXED_API, matches: [MIXED] }] });
  const seasons = [season('2026-winter', 'current'), season('2026-fall', 'archived')];
  assert.equal(previousLineupFormat('local', '2026-winter', null, seasons, { dataDir: dir }), null);
  assert.equal(previousLineupFormat('travel', '2026-winter', 'Female', seasons, { dataDir: dir }), null);
});

test('a division\'s kind is read the way compileSeason reads it', () => {
  assert.equal(divisionKind({ divisionName: '3.0 Womens', apiBase: GENDER_API }), 'Female');
  assert.equal(divisionKind({ divisionName: '3.0 Mens', apiBase: GENDER_API }), 'Male');
  assert.equal(divisionKind({ divisionName: '3.0', apiBase: MIXED_API }), null);
});

// --- The lab ---------------------------------------------------------------------

// An archived travel dashboard as it would read before its first lineup:
// every posted game taken away, and last season's format in its place.
function preseasonLab(format) {
  const division = archivedDivisions().find((d) => d.league === 'travel' && /\/data-/.test(d.label));
  assert.ok(division, 'no archived travel division to render');
  const { context, document } = loadApp(division.file, {
    mutate(data) {
      for (const match of [...data.matches, ...(data.playoffs || [])]) {
        delete match.games;
        match.complete = false;
      }
      if (format) data.meta.lineupFormat = format;
    },
  });
  context.renderLineupLab({ scroll: false });
  const html = document.getElementById('lineupview').innerHTML;
  const body = /<table class="lineup-table">[^]*?<tbody>([^]*?)<\/tbody>/.exec(html);
  assert.ok(body, 'no game table');
  return { html, rows: (body[1].match(/<tr[ >]/g) || []).length };
}

test('before any lineup is posted, the lab lays a matchup out in last season\'s format and says so', () => {
  const games = [...times(16, 'mixed'), ...times(8, 'female'), ...times(8, 'male')];
  const { html, rows } = preseasonLab({ from: { slug: '2026-fall', label: 'Fall 2026' }, games });
  assert.equal(rows, 32);
  assert.match(html, /so the games follow Fall 2026&#39;s format: 16 mixed, 8 women&#39;s and 8 men&#39;s games\. They switch to the league&#39;s own once the first lineup is posted\./);
});

test('without a format, a division with no posted lineup still has no games to fill', () => {
  const { html, rows } = preseasonLab(null);
  assert.equal(rows, 0);
  assert.ok(!html.includes('format:'));
});

test('one posted lineup anywhere in the division wins over last season\'s format', () => {
  const division = archivedDivisions().find((d) => d.league === 'travel');
  let kept = 0;
  const { context, document } = loadApp(division.file, {
    mutate(data) {
      // Every match unposted but the division's last one, whose games the lab
      // copies for the rest.
      const all = [...data.matches, ...(data.playoffs || [])];
      const donor = data.matches[data.matches.length - 1];
      kept = donor.games.length;
      for (const match of all) {
        if (match === donor) continue;
        delete match.games;
        match.complete = false;
      }
      data.meta.lineupFormat = { from: { slug: 'x', label: 'Long Ago' }, games: times(4, 'male') };
    },
  });
  context.renderLineupLab({ scroll: false });
  const html = document.getElementById('lineupview').innerHTML;
  assert.match(html, /\(not yet posted\)\./, 'the lab opened on a posted match, so this checks nothing');
  assert.ok(!html.includes('Long Ago'), 'the assumed format is still mentioned');
  const body = /<tbody>([^]*?)<\/tbody>/.exec(html.slice(html.indexOf('<table class="lineup-table">')));
  assert.equal((body[1].match(/<tr[ >]/g) || []).length, kept, 'the lab used the stand-in over a posted lineup');
});
