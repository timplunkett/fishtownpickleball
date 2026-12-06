// A player's playoff matches in their modal: one row per match in the match
// table after the regular weeks, the bracket's
// rounds on the rating chart after the regular weeks, and their playoff games
// below the regular season's in the game-by-game log. Checked on
// every archived division with a finished playoff match, and required to find
// some: a check that only ever ran on players without playoffs would pass on
// a modal that never shows them.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const { archivedDivisions, compiledData } = require('./helpers/compiled');
const { loadApp } = require('./helpers/app-harness');

function divisionsWithPlayoffs() {
  return archivedDivisions().filter((division) => (
    (compiledData(division).playoffs || []).some((match) => match.complete && (match.games || []).length)
  ));
}

function loadDivisionApp(division) {
  const { context } = loadApp(division.file);
  const detailFile = path.join(path.dirname(path.dirname(division.file)), context.DATA.meta.detailFile);
  vm.runInContext(fs.readFileSync(detailFile, 'utf8'), context, { filename: detailFile });
  context.mergePlayerDetails();
  return context;
}

test('a player who played in the playoffs sees them in their modal', () => {
  const divisions = divisionsWithPlayoffs();
  assert.ok(divisions.length, 'no archived division has a finished playoff match');
  let checked = 0;

  for (const division of divisions) {
    const context = loadDivisionApp(division);
    const players = context.DATA.players.filter((player) => (player.playoffLog || []).length);
    assert.ok(players.length, `${division.label}: no player has a playoff match log`);

    for (const player of players) {
      const where = `${division.label}: ${player.name}`;
      const body = context.renderModalBody(player);

      // The sections in order: other leagues, the match table, the rating
      // chart, partner chemistry, then the game log. Each must be there except
      // partner chemistry, which a player whose only games were forfeits lacks.
      // (Markers from the markup itself: the note at the bottom names them too.)
      const order = [
        ['other-leagues-host', true],
        ['<table class="mlog">', true],
        ['Rating by week', true],
        ['class="mchem"', false],
        ['Game-by-game log', true],
      ];
      const present = [];
      for (const [marker, required] of order) {
        const at = body.indexOf(marker);
        if (required) assert.ok(at >= 0, `${where}: no "${marker}"`);
        if (at >= 0) present.push([marker, at]);
      }
      present.slice(1).forEach(([marker, at], i) => assert.ok(
        present[i][1] < at,
        `${where}: "${present[i][0]}" is not above "${marker}"`,
      ));

      // No playoff section of its own: the playoffs live in the match table.
      assert.ok(!body.includes('mplayoffs'), `${where}: a separate playoff section`);

      // The match table: every regular week, then one row per playoff match,
      // each named by its round.
      const tableStart = body.indexOf('<table class="mlog">');
      assert.ok(tableStart >= 0, `${where}: no match table`);
      const tableHtml = body.slice(tableStart, body.indexOf('</table>', tableStart));
      const firstCells = [...tableHtml.matchAll(/<tr(?: class="subrow")?>\s*<td class="l">([^<]+)/g)].map((m) => m[1].trim());
      const regularRows = (player.log || []).length;
      assert.equal(firstCells.length, regularRows + player.playoffLog.length, `${where}: not one row per match`);
      assert.ok(
        firstCells.slice(0, regularRows).every((cell) => /^Wk \d+$/.test(cell)),
        `${where}: a playoff match is listed among the regular weeks`,
      );
      assert.deepEqual(
        firstCells.slice(regularRows),
        // Spread into this realm's array: playoffLog comes from the app's vm
        // context, and deepEqual tells the two realms' Arrays apart.
        [...player.playoffLog].map((entry) => context.playoffRoundLabel(entry.round)),
        `${where}: the playoff rows don't follow the regular weeks round by round`,
      );

      // The rating chart runs on into the playoff rounds the player played.
      const history = player.ratingHistory || [];
      assert.ok(history.some((entry) => entry.playoffRound != null), `${where}: no playoff round in the rating history`);
      assert.equal(history.at(-1).rating, player.rating, `${where}: the history doesn't end on the rating`);
      assert.ok(!body.includes('Wk P'), `${where}: a playoff round is labelled as a week`);

      // Playoff games, in the game log's format, after every regular-season one.
      const log = body.slice(body.indexOf('Game-by-game log'));
      const playoffGames = player.playoffGames || [];
      assert.ok(playoffGames.length, `${where}: has a playoff match but no playoff games`);
      const headings = [...log.matchAll(/class="wkrow"><td colspan="\d+" class="l">([^<•]+) • vs/g)].map((m) => m[1].trim());
      const playoffNames = new Set(playoffGames.map((game) => context.playoffRoundLabel(game.wk)));
      const firstPlayoff = headings.findIndex((heading) => playoffNames.has(heading));
      assert.ok(firstPlayoff >= 0, `${where}: no playoff round heading in the game log`);
      assert.ok(
        headings.slice(firstPlayoff).every((heading) => !/^Week \d+$/.test(heading)),
        `${where}: a regular-season game is listed after a playoff one`,
      );
      assert.ok(log.includes(`+ ${playoffGames.length} playoff`), `${where}: the game count leaves out the playoff games`);
      checked += 1;
    }
  }
  assert.ok(checked > 0, 'no player with a playoff match was checked');
});

test('a player with no playoff match gets no playoff rows', () => {
  const [division] = divisionsWithPlayoffs();
  const context = loadDivisionApp(division);
  const player = context.DATA.players.find((candidate) => (
    !(candidate.playoffLog || []).length && (candidate.games || []).length
  ));
  assert.ok(player, `${division.label}: everyone played in the playoffs`);
  const body = context.renderModalBody(player);
  assert.ok(!body.includes('mplayoffs'));
  assert.ok(!/\+ \d+ playoff/.test(body), 'the game log counts playoff games for a player with none');
});
