__d(
  "WAWebPathfinderCrashLog",
  [
    "WALogger",
    "WAWebLogForCrash",
    "WAWebPathfinderLogger",
    "WAWebPathfinderTraceEnvelope",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d = "wa:pathfinderTrace",
      m = 20,
      p = 4e3,
      _ = 128,
      f = "dms,type,screen,target,dest,xN",
      g = "scope=account",
      h = "clip_reasons",
      y = "event_cap",
      C = "char_budget",
      b = 1e3,
      v = new Set(["SCREEN_CHANGED", "FOREGROUND", "BACKGROUND", null]),
      S = !1,
      R = 0,
      L = null,
      E = !1;
    function k() {
      try {
        if (!r("justknobx")._("4997")) return;
        o("WAWebLogForCrash").onLogForCrashReady(function () {
          try {
            ((S = !0),
              o("WAWebPathfinderLogger").registerPathfinderEmitObserver(T));
          } catch (t) {
            M(function () {
              return o("WALogger")
                .ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[pathfinder] crash-log observer registration failed",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("pathfinder-crashlog-init-error");
            });
          }
        });
      } catch (e) {
        M(function () {
          return o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[pathfinder] crash-log init failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("pathfinder-crashlog-init-error");
        });
      }
    }
    function I(e) {
      E = e;
    }
    function T(e) {
      try {
        if (!S) return;
        if (v.has(e)) {
          D();
          return;
        }
        var t = Date.now() - R;
        t >= b && !E
          ? D()
          : L == null && (L = self.setTimeout(D, Math.max(0, b - t)));
      } catch (e) {
        M(function () {
          return o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[pathfinder] crash-log emit handling failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("pathfinder-crashlog-emit-error");
        });
      }
    }
    function D() {
      try {
        var e;
        (L != null && (self.clearTimeout(L), (L = null)),
          o("WAWebLogForCrash").logForCrash(d, (e = x()) != null ? e : ""),
          (R = Date.now()));
      } catch (e) {
        M(function () {
          return o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[pathfinder] crash-log flush failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("pathfinder-crashlog-flush-error");
        });
      }
    }
    function x() {
      var e = o("WAWebPathfinderLogger").getPathfinderLogSnapshotWithMeta(),
        t = e.entries,
        n = e.headClipped;
      if (t.length === 0) return null;
      for (
        var r = t[t.length - 1].timestampMs,
          a = Math.max(0, t.length - m),
          i = a,
          l = [],
          s = a > 0 ? t[a - 1].timestampMs : null,
          u = a;
        u < t.length;
        u++
      )
        (l.push(P(t[u], s)), (s = t[u].timestampMs));
      var c = [];
      (n && c.push(o("WAWebPathfinderTraceEnvelope").CLIP_REASON_RING_CAPACITY),
        a > 0 && c.push(y));
      var d = $({ anchorMs: r, clipReasons: c, dropped: i, records: l });
      for (
        d.length > p &&
        l.length > 1 &&
        (c.push(C),
        (d = $({ anchorMs: r, clipReasons: c, dropped: i, records: l })));
        d.length > p && l.length > 1;
      )
        (l.shift(),
          i++,
          (d = $({ anchorMs: r, clipReasons: c, dropped: i, records: l })));
      return d;
    }
    function $(e) {
      var t = e.anchorMs,
        n = e.clipReasons,
        r = e.dropped,
        o = e.records,
        a = "#pathfinder end=" + t + " cols=" + f + " " + g;
      n.length > 0 && (a += " " + h + "=" + n.join(","));
      var i = [a];
      return (
        r > 0 && i.push("#" + r + " older events dropped"),
        i.concat(o).join("\n")
      );
    }
    function P(e, t) {
      var n = t != null ? e.timestampMs - t : 0,
        r = [
          String(n),
          e.eventType,
          N(e.screenName),
          N(e.trackingId),
          N(e.destinationName),
          e.debounceCount != null && e.debounceCount > 1
            ? String(e.debounceCount)
            : "",
        ];
      return r.join(",") + "|";
    }
    function N(e) {
      if (e == null) return "";
      var t = e.replace(/[,|\t\r\n]/g, " ");
      return t.length > _ ? t.slice(0, _ - 1) + "\u2026" : t;
    }
    function M(e) {
      try {
        e();
      } catch (e) {}
    }
    ((l.initPathfinderCrashLog = k), (l.deferCrashTraceFlush = I));
  },
  98,
);
