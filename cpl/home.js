/* Landing page (cpl/index.html): division pickers + cross-league player finder. */
(function () {
  'use strict';

  // shared.js is a separate file with its own cache entry, so it can be the one
  // thing that fails to load. Reading these off it unguarded threw on the first
  // line, before either picker was built — and a throw in an IIFE is invisible,
  // so the page sat there with two panel headings and nothing under them,
  // looking like a division list that happened to be empty.
  var shared = window.CPLShared;
  if (!shared || !shared.escapeHtml) {
    ['now-select-host', 'player-results'].forEach(function (id) {
      var host = document.getElementById(id);
      if (!host) return;
      host.innerHTML = '<p class="panel-empty load-error-msg"></p>';
      host.firstChild.textContent = "Couldn't load this page's scripts. Reload to try again.";
    });
    return;
  }

  var escapeHtml = shared.escapeHtml;
  var slugify = shared.slugify;
  var formatSignedValue = shared.formatSignedValue;

  // The one picker in the Now playing box, grouped by season.
  //
  // Season is the grouping, not league. The two leagues run their own calendars
  // — Cross Club plays spring and fall, the local league ran a summer season —
  // so "which league" answers a question nobody asks first. Within a season the
  // option labels already separate them: a travel division is a bare bracket
  // ("3.5"), a local one is prefixed with its club, because five clubs run a
  // "3.25 - 3.99".
  //
  // Optgroups appear only when more than one season is listed. A single group
  // heading over the whole list repeats what the panel head already says, which
  // is the same rule the Division selector on every dashboard follows.
  //
  // An upcoming season (next season's shell, while this one is pinned current)
  // is listed after the live ones, always under its own "(upcoming)" heading,
  // and left out of the panel head's counts: those say what is being played.
  function buildNowBox() {
    var host = document.getElementById('now-select-host');
    var empty = document.getElementById('now-empty');
    var seasonLine = document.getElementById('now-season');
    if (!host) return;

    var live = shared.seasonsInPlay('current');
    var upcoming = shared.upcomingSeasonGroups ? shared.upcomingSeasonGroups() : [];
    var groups = live.concat(upcoming);
    var count = live.reduce(function (total, group) {
      return total + group.entries.reduce(function (n, e) { return n + e.season.divisions.length; }, 0);
    }, 0);

    // Both flags are set in both directions rather than relying on the markup's
    // starting state. The HTML ships the empty line hidden, so the empty case
    // only ever needed to unhide it — but that makes the page's correctness
    // depend on an attribute in a file nothing checks, and the two would drift.
    if (empty) empty.hidden = count > 0;
    // The playoffs page is offered once a live division has a bracket to
    // show — until then it would be a page of pod tables saying the draw is
    // not out — and it opens on that division's season, which with two
    // seasons live is not necessarily the one it would pick by itself. The
    // catalog marks a division whose bracket the league has posted.
    var playoffsLink = document.getElementById('now-playoffs');
    if (playoffsLink) {
      var bracketSeason = live.filter(function (group) {
        return group.entries.some(function (entry) {
          return entry.season.divisions.some(function (division) { return division.bracket; });
        });
      })[0];
      playoffsLink.hidden = !bracketSeason;
      playoffsLink.innerHTML = bracketSeason
        ? '<a href="' + escapeHtml(seasonPageHref(bracketSeason)) + '" class="app-link">Playoff overview →</a>'
        : '';
    }
    if (seasonLine) {
      // Every league between seasons at once reads as a lull rather than a
      // fault: no counts, and the empty line above says why.
      seasonLine.textContent = !count ? '' : live.length === 1
        ? live[0].label + ' · ' + count + (count === 1 ? ' division' : ' divisions')
        : live.length + ' seasons · ' + count + ' divisions';
    }
    if (!groups.length) return;

    var optionsFor = function (group) {
      return group.entries.map(function (entry) {
        return entry.season.divisions.map(function (division) {
          return shared.divisionOptionHtml(entry.key, entry.season.slug, division);
        }).join('');
      }).join('');
    };

    var body = groups.length === 1 && !upcoming.length
      ? optionsFor(groups[0])
      : groups.map(function (group) {
        return '<optgroup label="' + escapeHtml(group.label) + '">' + optionsFor(group) + '</optgroup>';
      }).join('');

    var wrap = document.createElement('div');
    wrap.className = 'select-wrap';
    var select = document.createElement('select');
    select.setAttribute('aria-label', 'Select a division to open');
    select.innerHTML = '<option value="" disabled selected>Select a division…</option>' + body;
    select.addEventListener('change', function () {
      if (select.value) window.location.href = select.value;
    });
    wrap.appendChild(select);
    host.appendChild(wrap);
  }

  // A season on the playoffs page, which holds the finished seasons as well as
  // the live ones, one at a time.
  function seasonPageHref(group) {
    return 'playoffs/?season=' + encodeURIComponent(group.slug);
  }

  // The box listing the finished seasons by name, each a link to that season
  // on the playoffs page. Hidden outright when nothing is archived, which is
  // what both leagues look like in their first season — an "Archive" heading
  // over nothing invites someone to wonder what is missing.
  function buildArchiveBox() {
    var panel = document.getElementById('archive-panel');
    var summary = document.getElementById('archive-summary');
    var list = document.getElementById('archive-list');
    var browse = document.getElementById('archive-link');
    if (!panel) return;

    var groups = shared.seasonsInPlay('archived');
    // Set either way, for the same reason as the Now box above.
    panel.hidden = !groups.length;
    if (!groups.length) return;
    // The newest finished season: the archive used to open on it, at the top.
    if (browse) browse.setAttribute('href', seasonPageHref(groups[0]));

    var divisions = groups.reduce(function (total, group) {
      return total + group.entries.reduce(function (n, e) { return n + e.season.divisions.length; }, 0);
    }, 0);
    if (summary) {
      summary.textContent = groups.length
        + (groups.length === 1 ? ' finished season · ' : ' finished seasons · ')
        + divisions + (divisions === 1 ? ' division' : ' divisions');
    }

    if (list) {
      list.innerHTML = '';
      groups.forEach(function (group) {
        var item = document.createElement('li');
        var name = document.createElement('a');
        name.className = 'archive-list-season';
        name.setAttribute('href', seasonPageHref(group));
        name.textContent = group.label;
        var leagues = document.createElement('span');
        leagues.className = 'archive-list-meta';
        leagues.textContent = group.entries.map(function (e) { return e.label; }).join(', ');
        item.appendChild(name);
        item.appendChild(leagues);
        list.appendChild(item);
      });
    }
  }

  // How fresh the data is, on the one page whose URL actually gets shared — it
  // said nothing at all before. The newest stamp across every division, read off
  // the catalog this page already loads: the alternative is a data shard, and
  // those run hundreds of kilobytes each with twenty-two to choose from. ISO
  // timestamps sort lexicographically, so the last one is the newest, and a
  // date-only stamp from an older shard still sorts into the right place.
  //
  // Current seasons only. An archived season's stamp is the moment it froze and
  // will never move again, so including it would either be ignored (it is older)
  // or, once every season is archived, report a months-old freeze as this
  // page's update time.
  function renderFreshness() {
    var host = document.getElementById('data-freshness');
    if (!host) return;
    var stamps = [];
    shared.catalogLeagues().forEach(function (league) {
      league.seasons.forEach(function (season) {
        if (season.status !== 'current') return;
        season.divisions.forEach(function (div) {
          if (div.asOf) stamps.push(div.asOf);
        });
      });
    });
    var newest = stamps.sort().pop();
    if (!newest) return;
    var age = shared.formatDataAge(newest);
    host.textContent = age.text;
    if (age.title) host.title = age.title;
  }

  // The Favorites box: whatever the reader starred on a dashboard (division
  // header, team page, or player modal — see the fav-star wiring in app.js),
  // newest first. Storage and the GDPR reasoning live in CPLShared
  // (cpl.favorites.v1); this box only reads it back and lets the reader
  // remove a row without having to go find the star again.
  var FAVORITE_TYPE_LABELS = { division: 'Division', team: 'Team', player: 'Player' };

  // The weekday a starred division or team plays on, looked up in the catalog
  // rather than captured at star time like the label: it is the division's
  // schedule, not what anything was called, so there is no starred-then version
  // to preserve — and a lookup lights it up for favorites starred before the
  // catalog carried it. Both ids name their division as
  // <type>:<league>:<season>:<slug>[:<team>] (teamFavoriteId and
  // renderDivisionFavoriteButton in app.js). A player has no one division —
  // the id is the person, starred from whichever roster — so gets no day.
  function favoriteDay(favorite) {
    if (favorite.type !== 'division' && favorite.type !== 'team') return '';
    var parts = String(favorite.id || '').split(':');
    if (parts.length < 4 || !shared.catalogDivision) return '';
    var division = shared.catalogDivision(parts[1], parts[2], parts[3]);
    return (division && division.typicalDay) || '';
  }
  var FAVORITES_SHOWN = 5;

  function renderFavoritesBox() {
    var panel = document.getElementById('favorites-panel');
    var summary = document.getElementById('favorites-summary');
    var list = document.getElementById('favorites-list');
    if (!panel || !list) return;

    var all = shared.listFavorites();
    var shown = all.slice(0, FAVORITES_SHOWN);
    panel.hidden = !shown.length;
    if (!shown.length) return;

    if (summary) {
      summary.textContent = all.length > shown.length
        ? 'Newest ' + shown.length + ' of ' + all.length
        : shown.length + (shown.length === 1 ? ' saved' : ' saved');
    }

    list.innerHTML = shown.map(function (favorite) {
      var typeLabel = FAVORITE_TYPE_LABELS[favorite.type] || favorite.type;
      // A division's own label already names its league (see
      // divisionTitleSubject in app.js), so it needs no second line. A team or
      // player's label is just its own name — "Bounce Philly" plays in more
      // than one division — so the context app.js captured at favorite-time
      // is what disambiguates it here, where there's no dataset loaded to look
      // it up fresh.
      //
      // The day gets its own span so a long context truncates without taking
      // the day with it.
      var day = favoriteDay(favorite);
      var metaHtml = favorite.context || day
        ? '<span class="favorites-list-meta">' +
          (favorite.context ? '<span class="favorites-list-context">' + escapeHtml(favorite.context) + '</span>' : '') +
          (day ? '<span class="favorites-list-day">' + escapeHtml(day) + '</span>' : '') +
          '</span>'
        : '';
      return '<li>' +
        '<a class="favorites-list-link" href="' + escapeHtml(favorite.href || '#') + '">' +
        '<span class="favorites-list-type favorites-list-type-' + escapeHtml(favorite.type) + '">' + escapeHtml(typeLabel) + '</span>' +
        '<span class="favorites-list-text">' +
        '<span class="favorites-list-label">' + escapeHtml(favorite.label || '') + '</span>' +
        metaHtml +
        '</span>' +
        '</a>' +
        '<button type="button" class="favorites-remove" data-fav-type="' + escapeHtml(favorite.type) + '" data-fav-id="' + escapeHtml(favorite.id) + '" aria-label="Remove ' + escapeHtml(favorite.label || '') + ' from favorites" title="Remove from favorites">×</button>' +
        '</li>';
    }).join('');
  }

  function buildFavoritesBox() {
    var panel = document.getElementById('favorites-panel');
    var list = document.getElementById('favorites-list');
    if (!panel || !list) return;

    // Delegated: the rows are rebuilt on every render, the list container isn't.
    // The per-row × is the only way to remove a favorite here — a "clear all"
    // control read as one click away from an accidental wipe, for a list this
    // short.
    list.addEventListener('click', function (event) {
      var button = event.target.closest('.favorites-remove');
      if (!button) return;
      shared.removeFavorite(button.dataset.favType, button.dataset.favId);
      renderFavoritesBox();
    });

    renderFavoritesBox();
  }

  buildNowBox();
  buildArchiveBox();
  buildFavoritesBox();
  renderFreshness();

  // ── Player Finder ──────────────────────────────────────────────────────────
  // The index (~250 KB of scripts) is only needed once someone actually
  // searches, so it lazy-loads on first focus/keystroke in the search box.

  var searchInput = document.getElementById('player-search');
  var resultsEl = document.getElementById('player-results');
  var hintEl = document.getElementById('finder-hint');
  var finderDataPromise = null;
  // Set when the index itself never arrived, which is a different fact from a
  // name that matched nothing. Reporting both as "No players found" told someone
  // on a flaky connection that a player they know is in the league does not
  // exist — the one answer this box must never give wrongly.
  var finderIndexFailed = false;

  function loadScript(src) {
    return new Promise(function (resolve) {
      var script = document.createElement('script');
      script.src = src;
      script.async = false;
      script.onload = function () { resolve(true); };
      script.onerror = function () { resolve(false); };
      document.body.appendChild(script);
    });
  }

  function ensureFinderData() {
    if (!finderDataPromise) {
      // The DUPR table only decorates a result with a rating, so its failure is
      // survivable and unremarked; the index is the search itself.
      finderDataPromise = Promise.all([
        loadScript('compiled/player-index.js'),
        loadScript('compiled/dupr-ratings.js'),
      ]).then(function (loaded) {
        finderIndexFailed = !loaded[0];
      });
    }
    return finderDataPromise;
  }

  function normalize(s) {
    return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
  }

  function divisionUrl(entry, playerName) {
    var params = { player: entry.playerId || slugify(playerName) };
    if (entry.team) params.team = slugify(entry.team);
    return shared.divisionPath(entry, params);
  }

  function renderResults(query) {
    var q = normalize(query);
    if (finderIndexFailed) {
      resultsEl.innerHTML = '<p class="panel-empty load-error-msg"></p>';
      resultsEl.firstChild.textContent = "Couldn't load the player list — check your connection.";
      hintEl.style.display = '';
      hintEl.textContent = 'Player list unavailable';
      return;
    }
    var playerIndex = shared.getPlayerIndex();
    if (!q) {
      resultsEl.innerHTML = '';
      hintEl.style.display = '';
      hintEl.textContent = 'Start typing to search across all leagues and divisions';
      return;
    }

    // Group entries by player identity, filtering by query. Grouping keys on
    // DUPR id first, not playerId: the source system mints a new playerId on
    // a re-registration or a corrected roster row, so the same real person can
    // hold several playerIds across seasons (e.g. one listing as "Joshin
    // Reddy" and another as "Joshin Darreddy") and would otherwise show up as
    // separate cards. The DUPR id travels with the person instead, so it is
    // the more reliable identity when present. playerId remains the fallback
    // for entries with no DUPR id on file, and name is the last resort for the
    // rare entry with neither.
    var byKey = Object.create(null);
    var keyOrder = [];
    for (var i = 0; i < playerIndex.length; i++) {
      var entry = playerIndex[i];
      var normalizedName = normalize(entry.name);
      if (normalizedName.indexOf(q) === -1) continue;
      var playerKey = entry.dupr ? 'dupr:' + entry.dupr
        : entry.playerId ? 'pid:' + entry.playerId
        : 'name:' + entry.name;
      if (!byKey[playerKey]) {
        byKey[playerKey] = [];
        keyOrder.push(playerKey);
      }
      byKey[playerKey].push(entry);
    }

    if (!keyOrder.length) {
      resultsEl.innerHTML = '<p class="panel-empty">No players found matching “' + escapeHtml(query) + '”.</p>';
      hintEl.textContent = 'No players found';
      return;
    }

    // The hint doubles as the screen-reader live region for result counts.
    hintEl.textContent = keyOrder.length + (keyOrder.length === 1 ? ' player found' : ' players found');

    var html = keyOrder.map(function (key) {
      var entries = byKey[key];
      // Current seasons first, then archived ones newest-first. A finder result
      // for someone who has played four seasons is mostly history, and the row
      // that matters is the team they are on now.
      var sortedEntries = entries.slice().sort(function (a, b) {
        if (!!a.archived !== !!b.archived) return a.archived ? 1 : -1;
        return String(b.season || '').localeCompare(String(a.season || ''));
      });
      // A group's entries can carry different names when they were pulled
      // together by DUPR id rather than an exact name match (a re-registration,
      // a corrected spelling). The most recent entry's name wins, same
      // reasoning as the row order above it: it is what the person is called
      // now, not what an old roster once had on file.
      var name = sortedEntries[0].name;
      var entriesHtml = sortedEntries.map(function (e) {
        var badgeClass = e.league === 'travel' ? 'travel' : 'local';
        var badgeLabel = e.league === 'travel' ? 'CPL' : 'Local';
        var locationParts = [];
        if (e.club) locationParts.push(escapeHtml(e.club));
        locationParts.push(escapeHtml(e.division));
        var locationText = locationParts.join(' — ');
        // The season is named on archived rows only. On a current row it would
        // repeat the same label down every result for no information; on an
        // archived one it is the whole reason the row reads differently from the
        // one above it.
        var seasonHtml = e.archived && e.seasonLabel
          ? ' <span class="season-tag" title="Archived season">' + escapeHtml(e.seasonLabel) + '</span>'
          : '';
        // This division's Rating for this player, not DUPR — DUPR is a person-
        // level fact shown once beside their name below; Rating is earned per
        // division, so a result naming four divisions can show four different
        // numbers for the same person.
        var ratingHtml = e.rating == null ? '' :
          ' <span class="player-result-rating ' + (e.rating >= 0 ? 'pos-diff' : 'neg-diff') + '">' +
          formatSignedValue(e.rating, 1) + '</span>';
        // No role="listitem" here. #player-results carried role="list", but
        // these anchors are its grandchildren (inside .player-result /
        // .player-result-entries), so the list contained no items at all and a
        // screen reader announced an empty list over every result. They are
        // links, and the roles bought nothing even when they lined up — so both
        // are gone rather than the DOM flattened around them.
        return '<a class="player-result-entry' + (e.archived ? ' archived' : '') + '" href="' +
          escapeHtml(divisionUrl(e, name)) + '">' +
          '<span class="league-badge ' + badgeClass + '">' + badgeLabel + '</span>' +
          '<span class="division-name">' + locationText + '</span>' +
          '<span class="team-name">· ' + escapeHtml(e.team || '') + '</span>' +
          (e.isCaptain ? ' <sup class="captain-tag" title="Team captain">C</sup>' : '') +
          (e.isSub ? ' <span class="sub-tag" title="Sub — not a rostered team member">sub</span>' : '') +
          ratingHtml +
          seasonHtml +
          '</a>';
      }).join('');
      // The most recent entry that has a playerId with DUPR data. Walking
      // sortedEntries rather than entries means a group spanning more than one
      // playerId prefers the current one's rating over a stale playerId's.
      var duprRatings = window.DUPR_RATINGS || {};
      var duprEntry = sortedEntries.find(function (e) { return e.playerId && duprRatings[e.playerId] != null; });
      var duprHtml = '';
      if (duprEntry) {
        var duprData = duprRatings[duprEntry.playerId];
        duprHtml = '<span class="player-result-dupr">DUPR ' +
          shared.formatDuprRating(duprData) +
          '</span>';
      }
      return '<div class="player-result">' +
        '<div class="player-result-name">' + escapeHtml(name) + duprHtml + '</div>' +
        '<div class="player-result-entries">' + entriesHtml + '</div>' +
        '</div>';
    }).join('');

    resultsEl.innerHTML = html;
  }

  var debounceTimer = null;
  searchInput.addEventListener('focus', function () { ensureFinderData(); });
  searchInput.addEventListener('input', function () {
    clearTimeout(debounceTimer);
    var val = searchInput.value;
    debounceTimer = setTimeout(function () {
      ensureFinderData().then(function () { renderResults(val); });
    }, 120);
  });
}());
