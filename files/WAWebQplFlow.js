__d(
  "WAWebQplFlow",
  [
    "QPLEvent",
    "WAWebEnvironment",
    "WAWebNoop",
    "WAWebQplAbsoluteTime",
    "WAWebQplFlowWrapper",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 0;
    function u(t, n) {
      var a,
        i,
        l = (a = n == null ? void 0 : n.instanceKey) != null ? a : s++,
        u = !0,
        c = o("WAWebQplFlowWrapper").QPL.markerStart(t, {
          annotations: n == null ? void 0 : n.annotations,
          cancelOnUnload: !0,
          instanceKey: l,
          timeoutInMs: n == null ? void 0 : n.timeoutInMs,
          timestamp: n == null ? void 0 : n.timestamp,
        }),
        d = n == null ? void 0 : n.timeoutInMs,
        m =
          d == null
            ? null
            : ((i = n == null ? void 0 : n.timestamp) != null
                ? i
                : o("WAWebQplAbsoluteTime").getQplAbsoluteTimestamp()) + d;
      c.annotate({
        string: {
          subplatform: r("WAWebEnvironment").isWindows ? "hybrid" : "web",
          environment: r("WAWebEnvironment").getEnvironment(),
        },
      });
      function p(e, t, n) {
        u &&
          ((u = !1),
          t != null && c.annotate(t),
          n == null ? c.end(e) : c.end(e, { timestamp: n }));
      }
      return {
        addAnnotations: function (t) {
          u && c.annotate(t);
        },
        addPoint: function (t, n, r) {
          u &&
            c.addPoint(t, {
              data: n,
              timestamp: r == null ? void 0 : r.timestamp,
            });
        },
        addPointLocal: function (t, n, r) {
          u &&
            c.addPointLocal(t, {
              data: n,
              timestamp: r == null ? void 0 : r.timestamp,
            });
        },
        endCancel: function (t, n, r) {
          p(t != null ? t : 4, n, r == null ? void 0 : r.timestamp);
        },
        endFail: function (t, n, r) {
          if (u) {
            var e = r == null ? void 0 : r.timestamp;
            (c.addPoint(t, { data: n, timestamp: e }), p(3, void 0, e));
          }
        },
        endFailWithError: function (t, n, r, o) {
          if (u) {
            var e = o == null ? void 0 : o.timestamp;
            (c.addPoint(t, { data: r, timestamp: e }),
              c.annotate({ string: { failReason: n } }),
              p(3, void 0, e));
          }
        },
        endSuccess: function (t, n) {
          p(2, t, n == null ? void 0 : n.timestamp);
        },
        endTimeout: function (t, n) {
          p(113, t, n == null ? void 0 : n.timestamp);
        },
        getQPLAttrs: function () {
          return {
            instanceKey: l,
            markerId: (e || (e = o("QPLEvent"))).getMarkerId(t),
          };
        },
        hasPassedTimeout: function (t) {
          var e;
          return (
            m != null &&
            o("WAWebQplAbsoluteTime").getQplAbsoluteTimestamp() >=
              m + ((e = t == null ? void 0 : t.graceInMs) != null ? e : 0)
          );
        },
        isActive: function () {
          return u;
        },
        start: r("WAWebNoop"),
      };
    }
    l.startQplFlow = u;
  },
  98,
);
