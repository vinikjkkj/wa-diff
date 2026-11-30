__d(
  "AdsCreationDestinationWebsiteDestinationLoadingFailedReducerPlugin",
  ["LoadObject"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          var e = n.data,
            o = e.error,
            a = e.key;
          return t.set(
            a,
            r("LoadObject").withError(o, { creatorModuleID: i.id }),
          );
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
