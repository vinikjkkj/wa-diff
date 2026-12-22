__d(
  "WAWebGlobalSearchPeopleWam",
  [],
  function (t, n, r, o, a, i) {
    function e(e, t) {
      t != null &&
        ((e.searchUjPeopleRankingStrategy = t.strategy),
        (e.searchUjPeopleRankingEligible = t.eligible),
        (e.searchUjPeopleRankChanged = t.changed),
        (e.searchUjPeopleQueryLength = t.queryLength),
        t.fallback != null && (e.searchUjPeopleFallbackReason = t.fallback),
        t.selectedRank != null &&
          t.originalRank != null &&
          ((e.searchUjPeopleSelectedRank = t.selectedRank),
          (e.searchUjPeopleOriginalRank = t.originalRank)));
    }
    i.applyPeopleMetrics = e;
  },
  66,
);
