__d(
  "WAWebLearnedPnStateCache",
  ["WATimeUtils", "WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    var e = new Map();
    function s(t) {
      var n = e.get(t);
      return n != null && c(n) ? n : null;
    }
    function u(t, n) {
      e.set(t, { state: n, ts: o("WATimeUtils").unixTime() });
    }
    function c(e) {
      var t = e.ts;
      return (
        o("WATimeUtils").unixTime() - t <
        o("WAWebABProps").getABPropConfigValue(
          "username_pn_sharing_fetch_cooldown_sec",
        )
      );
    }
    ((l.getLearnedPnStateCacheEntry = s), (l.setLearnedPnStateCacheEntry = u));
  },
  98,
);
