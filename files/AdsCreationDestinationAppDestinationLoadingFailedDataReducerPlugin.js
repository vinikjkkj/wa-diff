__d(
  "AdsCreationDestinationAppDestinationLoadingFailedDataReducerPlugin",
  ["fbt", "LoadObject", "err"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          var e = n.data.appID,
            o = r("err")(s._(/*BTDS*/ "").toString());
          return t.set(
            e,
            r("LoadObject").withError(o, { creatorModuleID: i.id }),
          );
        },
      },
      u = e;
    l.default = u;
  },
  226,
);
