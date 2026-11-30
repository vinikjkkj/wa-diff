__d(
  "AdsPageSignLeadgenTosSuccessDataReducerPlugin",
  ["AdsCFDestinationDataDispatcher", "LoadObject"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          return (
            o("AdsCFDestinationDataDispatcher").loadPage(n.pageID),
            t.set(
              n.pageID,
              r("LoadObject").empty({ creatorModuleID: i.id }).loading(),
            )
          );
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
