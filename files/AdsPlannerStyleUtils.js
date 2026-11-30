__d(
  "AdsPlannerStyleUtils",
  ["AdsPlannerConstants", "immutable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return r("AdsPlannerConstants").THEMES[
        e % r("AdsPlannerConstants").THEMES.length
      ];
    }
    function s(t) {
      var n = {};
      return (
        t.forEach(function (t) {
          n[t.versionID] = e(t.versionIndex).label;
        }),
        r("immutable").Map(n)
      );
    }
    ((l.getTheme = e), (l.getAutoColorsForVersions = s));
  },
  98,
);
