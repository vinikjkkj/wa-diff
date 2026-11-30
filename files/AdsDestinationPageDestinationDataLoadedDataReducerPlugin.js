__d(
  "AdsDestinationPageDestinationDataLoadedDataReducerPlugin",
  ["LoadObject"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          var e = n.data,
            o = e.destinationData,
            a = e.pageID;
          return t.set(
            a,
            r("LoadObject").withValue(o, { creatorModuleID: i.id }),
          );
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
