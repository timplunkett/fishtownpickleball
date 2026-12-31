'use strict';

(() => {
  const PAGE = Object.freeze({
    league: "travel",
    season: "2027-spring",
    landingSlug: "774b9665",
  });
  if (typeof window.initCplBootstrap !== 'function') {
    throw new Error('bootstrap-runtime.js must load before bootstrap.js');
  }
  window.initCplBootstrap(PAGE);
})();
