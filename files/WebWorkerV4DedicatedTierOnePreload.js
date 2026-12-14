__d(
  "WebWorkerV4DedicatedTierOnePreload",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e =
      'link[rel="preload"][as="script"][data-preloader^="adp_WebWorkerV4DedicatedHasteResponsePreloader_"]';
    function l() {
      var t = [];
      for (var n of document.querySelectorAll(e))
        n instanceof HTMLLinkElement && t.push(n.href);
      return t;
    }
    i.getTierOnePreloadSrcs = l;
  },
  66,
);
