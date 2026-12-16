__d(
  "CometTailLoadLogger",
  [
    "CometTailLoadLoggerConfig",
    "QuickLogActionType",
    "QuickPerformanceLogger",
    "SiteData",
    "VisibilityListener",
    "gkx",
    "performanceNavigationStart",
    "uuidv4",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("gkx")("6890"),
      u = 0,
      c = r("performanceNavigationStart")(),
      d = new Map(),
      m = new Map(),
      p = new Map(),
      _ = new Map(),
      f = new Set(),
      g = r("uuidv4")(),
      h = new Set();
    function y() {
      (d.clear(), m.clear(), p.clear(), _.clear(), f.clear());
    }
    function C(t, n, a) {
      (u++,
        s &&
          (e || (e = r("QuickPerformanceLogger"))).markerStart(
            o("CometTailLoadLoggerConfig").getQPLEvent(),
            u,
            a.current + c,
            { trackedForLoss: !0 },
          ));
      var i = t + "_" + n;
      _.set(i, u);
    }
    function b(e, t) {
      p.set(e, t.current);
    }
    function v(e, t, n) {
      var r = e + "_" + t;
      d.set(r, n);
    }
    function S(e, t) {
      var n,
        r = e + "_" + t;
      m.set(r, ((n = m.get(r)) != null ? n : 0) + 1);
    }
    function R(t, n, a, i, l) {
      var u,
        y = t + "_" + n;
      if (!(i === 113 && !_.has(y))) {
        var b = 0,
          v = p.get(t) || a,
          S = d.get(y);
        S != null && ((b = S), d.delete(y));
        var R = (u = m.get(y)) != null ? u : 0;
        m.delete(y);
        var L = _.get(y);
        L == null && (C(t, n, { current: v }), (L = _.get(y)));
        var E = o("VisibilityListener").getHiddenTime(
          v + r("performanceNavigationStart")(),
          a + r("performanceNavigationStart")(),
        );
        if (
          (s &&
            ((e || (e = r("QuickPerformanceLogger"))).markerAnnotate(
              o("CometTailLoadLoggerConfig").getQPLEvent(),
              {
                int: {
                  client_revision: r("SiteData").client_revision,
                  hidden: +(E != null && E > 0),
                  interruptedConsumption: b,
                  pagesWithoutNewRows: R,
                  position: n,
                  windowHeight: Math.floor(window.innerHeight / 100),
                },
                string: {
                  client_push_phase: r("SiteData").push_phase,
                  pageletName: t,
                  sessionId: g,
                  tracePolicy: l,
                },
              },
              { instanceKey: L },
            ),
            e.markerEnd(
              o("CometTailLoadLoggerConfig").getQPLEvent(),
              i,
              L,
              a + c,
            )),
          i !== 2)
        ) {
          var k =
            Object.keys(r("QuickLogActionType")).find(function (e) {
              return r("QuickLogActionType")[e] === i;
            }) || "UNKNOWN";
          h.add({ position: n, scrollingFNLType: k, tracePolicy: l });
        }
        (f.add(y), _.delete(y));
      }
    }
    function L(e, t, n, r, o) {
      var a = e + "_" + t,
        i = !f.has(a);
      (i && R(e, t, n, r, o), f.delete(a));
    }
    function E() {
      return h;
    }
    ((l.alreadyFinishedMarkerKeys = f),
      (l.reset = y),
      (l.startTailLoadTracing = C),
      (l.setTailLoadStartTime = b),
      (l.reportInterruptedConsumption = v),
      (l.reportPageWithoutNewRows = S),
      (l.endTailloadTracing = R),
      (l.logMarkerEnd = L),
      (l.dump = E));
  },
  98,
);
