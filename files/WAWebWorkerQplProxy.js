__d(
  "WAWebWorkerQplProxy",
  ["nullthrows"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = null;
    function s(t) {
      e = t;
    }
    function u(t) {
      var n = r("nullthrows")(e, "WAWebWorkerQplProxy: bridge not initialized"),
        o = t.instanceKey,
        a = t.markerId,
        i = !1;
      return {
        addAnnotations: function (t) {
          i ||
            n.fireAndForget("qpl", "dispatch", {
              type: "addAnnotations",
              markerId: a,
              instanceKey: o,
              annotations: t,
            });
        },
        addPoint: function (t, r, l) {
          i ||
            n.fireAndForget("qpl", "dispatch", {
              type: "addPoint",
              markerId: a,
              instanceKey: o,
              pointName: t,
              annotations: r != null ? r : null,
              ageMs: c(l),
            });
        },
        addPointLocal: function (t, r, l) {
          i ||
            n.fireAndForget("qpl", "dispatch", {
              type: "addPointLocal",
              markerId: a,
              instanceKey: o,
              pointName: t,
              annotations: r != null ? r : null,
              ageMs: c(l),
            });
        },
        endSuccess: function (t, r) {
          i ||
            ((i = !0),
            n.fireAndForget("qpl", "dispatch", {
              type: "endSuccess",
              markerId: a,
              instanceKey: o,
              annotations: t != null ? t : null,
              ageMs: c(r),
            }));
        },
        endFail: function (t, r, l) {
          i ||
            ((i = !0),
            n.fireAndForget("qpl", "dispatch", {
              type: "endFail",
              markerId: a,
              instanceKey: o,
              errorName: t,
              annotations: r != null ? r : null,
              ageMs: c(l),
            }));
        },
        endFailWithError: function (t, r, l, s) {
          i ||
            ((i = !0),
            n.fireAndForget("qpl", "dispatch", {
              type: "endFailWithError",
              markerId: a,
              instanceKey: o,
              errorName: t,
              failReason: r != null ? r : null,
              annotations: l != null ? l : null,
              ageMs: c(s),
            }));
        },
        endTimeout: function (t, r) {
          i ||
            ((i = !0),
            n.fireAndForget("qpl", "dispatch", {
              type: "endTimeout",
              markerId: a,
              instanceKey: o,
              annotations: t != null ? t : null,
              ageMs: c(r),
            }));
        },
        endCancel: function (t, r, l) {
          i ||
            ((i = !0),
            n.fireAndForget("qpl", "dispatch", {
              type: "endCancel",
              markerId: a,
              instanceKey: o,
              cancelReason: t != null ? t : null,
              annotations: r != null ? r : null,
              ageMs: c(l),
            }));
        },
        start: function (t) {},
        isActive: function () {
          return !0;
        },
        hasPassedTimeout: function () {
          return !1;
        },
        getQPLAttrs: function () {
          return { instanceKey: o, markerId: a };
        },
      };
    }
    function c(e) {
      var t,
        n = self.performance.timeOrigin + self.performance.now();
      return Math.max(
        0,
        n - ((t = e == null ? void 0 : e.timestamp) != null ? t : n),
      );
    }
    ((l.initWorkerQplProxy = s), (l.createWorkerQplProxy = u));
  },
  98,
);
