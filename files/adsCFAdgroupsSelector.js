__d(
  "adsCFAdgroupsSelector",
  [
    "AdsCFAdgroupDataProvider",
    "AdsCFAdgroupStateUtils",
    "adsCreateStoreSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("AdsCFAdgroupDataProvider").toFluxStore(),
      s = r("adsCreateStoreSelector")(
        [e],
        function () {
          return o("AdsCFAdgroupStateUtils").getAdgroupRecords(e.getState());
        },
        { name: i.id + ".adsCFAdgroupsSelector" },
      ),
      u = s;
    l.default = u;
  },
  98,
);
