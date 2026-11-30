__d(
  "AdsCFDestinationAppDestinationDataLoadedDataReducerPlugin",
  ["LoadObject"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          var e = t,
            o = n.data,
            a = o.appID,
            l = o.destinationData,
            s = o.object_store_url;
          return (
            a != null &&
              a !== "" &&
              (e = e.set(
                a,
                r("LoadObject").withValue(l, { creatorModuleID: i.id }),
              )),
            s != null &&
              s !== "" &&
              (e = e.set(
                s,
                r("LoadObject").withValue(l, { creatorModuleID: i.id }),
              )),
            e
          );
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
