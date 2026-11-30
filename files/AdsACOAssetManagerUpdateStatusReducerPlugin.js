__d(
  "AdsACOAssetManagerUpdateStatusReducerPlugin",
  ["LoadObject"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          return t.set(
            n.key,
            r("LoadObject").withValue(n.data, { creatorModuleID: i.id }),
          );
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
