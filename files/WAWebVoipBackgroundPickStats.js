__d(
  "WAWebVoipBackgroundPickStats",
  ["WAWebVoipBackgroundPickODS", "WAWebVoipVideoEffectsState"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 1,
      s = null;
    function u(t, n) {
      var r;
      (t === void 0 && (t = null),
        n === void 0 && (n = !1),
        !(!n && t != null && ((r = s) == null ? void 0 : r.id) === t) &&
          (g("superseded"),
          !(t == null || !n) &&
            ((s = {
              id: t,
              loaded: !1,
              sequence: e++,
              startedMs: self.performance.now(),
              unsubscribe: o(
                "WAWebVoipVideoEffectsState",
              ).subscribeToVideoEffectsStop(function () {
                return g("stopped");
              }),
            }),
            o("WAWebVoipBackgroundPickODS").logBackgroundPick("started"))));
    }
    function c() {
      var e;
      ((e = s) == null ? void 0 : e.loaded) === !1 && g("superseded");
    }
    function d() {
      g("unconfirmed");
    }
    function m(e) {
      if (!(s == null || s.loaded)) {
        if (!e) {
          g("load_failed");
          return;
        }
        s.loaded = !0;
        var t = s.id;
        o("WAWebVoipBackgroundPickODS").logBackgroundPick("loaded");
        var n = o("WAWebVoipVideoEffectsState").getVideoEffectsSnapshot();
        n.requested && n.image === t && g("unchanged");
      }
    }
    function p(e) {
      var t = s;
      return t != null && t.id === e && t.loaded ? t.sequence : void 0;
    }
    function _(e, t) {
      p(e) != null && g(t);
    }
    function f(e) {
      var t;
      e != null &&
        ((t = s) == null ? void 0 : t.sequence) === e.sequence &&
        g(e.applied ? "applied" : "compositor_failed");
    }
    function g(e) {
      var t = s;
      t != null &&
        ((s = null),
        t.unsubscribe(),
        e === "applied" &&
          o("WAWebVoipBackgroundPickODS").logBackgroundPickLatency(
            self.performance.now() - t.startedMs,
          ),
        o("WAWebVoipBackgroundPickODS").logBackgroundPick(e));
    }
    ((l.recordBackgroundChoice = u),
      (l.discardLoadingBackgroundPick = c),
      (l.endBackgroundPickObservation = d),
      (l.recordBackgroundPickLoad = m),
      (l.getBackgroundPickSequence = p),
      (l.failBackgroundPick = _),
      (l.recordBackgroundPickFrame = f));
  },
  98,
);
