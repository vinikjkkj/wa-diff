__d(
  "estimateTargetingStats",
  ["AdsGraphAPI", "cachedGraphAPI"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n;
      return r("cachedGraphAPI")(
        o("AdsGraphAPI").get(i.id).adaccount(e).edge("reachestimate"),
      ).get(((n = {}), (n.targeting_spec = t), n));
    }
    l.default = e;
  },
  98,
);
