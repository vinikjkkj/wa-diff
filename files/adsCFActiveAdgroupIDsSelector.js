__d(
  "adsCFActiveAdgroupIDsSelector",
  ["AdsCFAdgroupDataProvider", "AdsCFAdgroupStateUtils", "adsCreateSelector"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [r("AdsCFAdgroupDataProvider").toFluxSelector()],
        function (t) {
          return o("AdsCFAdgroupStateUtils").getAdgroupIDs(t);
        },
        { name: i.id },
      ),
      s = e;
    l.default = s;
  },
  98,
);
