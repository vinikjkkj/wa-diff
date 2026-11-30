__d(
  "AdsUEditorPreflightRecommendationHubSelectorsUtils",
  ["AdsUEditorPreflightRecommendationHubCoreSelectors"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, r, a, i, l, s, u, c, d) {
      var m;
      (c === void 0 && (c = !1), d === void 0 && (d = !1));
      var p = o(
        "AdsUEditorPreflightRecommendationHubCoreSelectors",
      ).getPFRHubState(e, n, r, a, l, u, !1, c, d);
      return babelHelpers.extends({}, p, {
        currentLevel: s,
        isDraftSyncing: (m = i.isSyncing) != null ? m : t,
        requestID: i.requestID,
      });
    }
    l.AdsUEditorPreflightRecommendationHub = e;
  },
  98,
);
