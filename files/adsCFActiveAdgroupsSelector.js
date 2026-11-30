__d(
  "adsCFActiveAdgroupsSelector",
  [
    "AdsCFAdgroupDataProvider",
    "adsCFActiveAdgroupIDsSelector",
    "adsCreateSelector",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
      [
        r("adsCFActiveAdgroupIDsSelector"),
        r("AdsCFAdgroupDataProvider").toFluxSelector(),
      ],
      function (t, n) {
        return t.map(function (e) {
          var t;
          return r("nullthrows")(
            (t = n.get(e)) == null ? void 0 : t.getValue(),
          );
        });
      },
      { name: i.id },
    );
    l.default = e;
  },
  98,
);
