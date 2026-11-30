__d(
  "adsCFAdgroupIDsSelector",
  ["AdsCFAdgroupDataProvider", "AdsCFAdgroupStateUtils", "adsCreateSelector"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("AdsCFAdgroupDataProvider").toFluxSelector(),
      s = r("adsCreateSelector")(
        [e],
        function (t) {
          return o("AdsCFAdgroupStateUtils").getAdgroupIDs(t);
        },
        { name: i.id },
      ),
      u = s;
    l.default = u;
  },
  98,
);
