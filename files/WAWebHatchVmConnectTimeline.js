__d(
  "WAWebHatchVmConnectTimeline",
  ["WALogger"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = new WeakMap();
    function c(e, t) {
      u.set(e, t);
    }
    function d(e, t) {
      var n = (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "ok"
        )
          return "accepted";
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "failure" &&
          "cause" in e
        ) {
          var t = e.cause;
          return t;
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "not_found"
        )
          return "not_found";
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "unauthorized"
        )
          return "unauthorized";
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(t);
      e.settled = { atMs: m(), outcome: n };
    }
    function m() {
      return self.performance.now();
    }
    function p(e) {
      return Math.round(m() - e);
    }
    function _(t) {
      var n = t.credentials,
        r = t.cvmKeyRetry,
        a = r === void 0 ? !1 : r,
        i = t.timeline,
        l = t.wakeBeforeDial,
        s = l === "requested" ? u.get(n) : void 0,
        c = m(),
        d = h(s, l);
      return function (t) {
        var n, r, u;
        if (!(i == null || (t === "ready" && i.attempt === 1 && !a))) {
          var p = i.attempt,
            _ = i.cycleStartedAtMs,
            f = a ? "cvm_key_retry" : "normal",
            g =
              (n = (r = s == null ? void 0 : s.source) != null ? r : l) != null
                ? n
                : "unknown",
            C = b(s == null ? void 0 : s.timing.startedAtMs, _),
            v = b(
              s == null || (u = s.timing.settled) == null ? void 0 : u.atMs,
              _,
            ),
            S = Math.round(c - _),
            R = m(),
            L = Math.round(R - _),
            E = h(s, l);
          return (
            o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-vm: dial timeline attempt=",
                  " outcome=",
                  " wake_source=",
                  " wake_start_ms=",
                  " wake_finish_ms=",
                  " wake_at_dial=",
                  " wake_at_end=",
                  " dial_start_ms=",
                  " dial_end_ms=",
                  " dial_kind=",
                  "",
                ])),
              p,
              t,
              g,
              C,
              v,
              d,
              E,
              S,
              L,
              f,
            ),
            y({ durationMs: R - c, outcome: t, wakeAtDial: d, wakeAtEnd: E })
          );
        }
      };
    }
    function f(e) {
      var t = e.attempts,
        n = e.cycleStartedAtMs,
        r = e.isAbandoned,
        a = e.isStale,
        i = e.lastFailureCause,
        l = e.result,
        u = (function (e) {
          if (
            Array.isArray(e) &&
            e.length === 4 &&
            (e[0] === null || e[0] === void 0) &&
            e[1] === 0
          )
            return null;
          if (
            Array.isArray(e) &&
            e.length === 4 &&
            (e[0] === null || e[0] === void 0) &&
            e[3] === !0
          )
            return "stale";
          if (
            Array.isArray(e) &&
            e.length === 4 &&
            (e[0] === null || e[0] === void 0) &&
            e[2] === !0
          )
            return "abandoned";
          if (Array.isArray(e) && e.length === 4) {
            var t = e[0];
            return t;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              e,
          );
        })([l, t, r, a]);
      if (u != null) {
        var c = p(n);
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-vm: cycle timeline outcome=",
              " attempts=",
              " last_failure=",
              " elapsed_ms=",
              "",
            ])),
          u,
          t,
          i,
          c,
        );
      }
    }
    var g = {
      cached: "none",
      not_requested: "none",
      requested: "unknown",
      unknown: "unknown",
    };
    function h(e, t) {
      var n, r;
      return e == null
        ? g[t != null ? t : "unknown"]
        : (n = (r = e.timing.settled) == null ? void 0 : r.outcome) != null
          ? n
          : "pending";
    }
    function y(e) {
      var t = e.durationMs,
        n = e.outcome,
        r = e.wakeAtDial,
        o = e.wakeAtEnd;
      if (n === "unreachable")
        return { duration: C(t), wakeAtDial: r, wakeAtEnd: o };
    }
    function C(e) {
      return e < 250
        ? "lt_250ms"
        : e < 1e3
          ? "lt_1s"
          : e < 5e3
            ? "lt_5s"
            : "gte_5s";
    }
    function b(e, t) {
      return e == null ? null : Math.round(e - t);
    }
    ((l.noteHatchVmWakeTimeline = c),
      (l.settleHatchVmWakeTiming = d),
      (l.hatchVmTimelineNow = m),
      (l.startHatchVmDialLog = _),
      (l.logHatchVmCycleTimeline = f));
  },
  98,
);
