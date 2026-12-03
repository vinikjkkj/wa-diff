__d(
  "WAWebLabDataSource",
  ["WAWebLabDemoDataSource"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return r("WAWebLabDemoDataSource");
    }
    function s(e, t) {
      return e.isMember && !e.disabledFeatureIds.has(t);
    }
    ((l.getWebLabDataSource = e), (l.isWebLabFeatureOn = s));
  },
  98,
);
