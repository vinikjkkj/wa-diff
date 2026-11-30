__d(
  "ProductSetOldestProductSetLoadedDataReducerPlugin",
  ["LoadObject", "filterNulls"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          var e = r("filterNulls")(
              Array.from(n.productSets.values()).map(function (e) {
                return e.getValue();
              }),
            ),
            o = e
              .filter(function (e) {
                return !t.getData().has(e.id);
              })
              .map(function (e) {
                return [
                  e.id,
                  r("LoadObject").withValue(e, { creatorModuleID: i.id }),
                ];
              });
          return t.merge(o);
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
