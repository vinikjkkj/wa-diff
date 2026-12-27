__d(
  "SignalsS2SEngChecklistStateReducerPlugin",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          var e,
            r = n.dataSourceID,
            o = t.get(r),
            a = o.getValue(),
            i =
              (e = a == null ? void 0 : a.implementationStatus) != null
                ? e
                : "NOT_STARTED",
            l = i === "NOT_STARTED" ? "IN_PROGRESS" : i;
          return t.setSingleValueOrError(r, {
            appID: a == null ? void 0 : a.appID,
            implementationStatus: l,
            systemUserID: a == null ? void 0 : a.systemUserID,
          });
        },
      },
      l = e;
    i.default = l;
  },
  66,
);
