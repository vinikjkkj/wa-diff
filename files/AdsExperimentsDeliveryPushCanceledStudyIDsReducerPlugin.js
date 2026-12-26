__d(
  "AdsExperimentsDeliveryPushCanceledStudyIDsReducerPlugin",
  ["justknobx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          if (n.operation === "ADD") {
            if (!r("justknobx")._("3435") || t.get(n.adgroupID) === n.studyID)
              return t;
            var e = new Map(t);
            return (e.set(n.adgroupID, n.studyID), e);
          }
          if (!t.has(n.adgroupID)) return t;
          var o = new Map(t);
          return (o.delete(n.adgroupID), o);
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
