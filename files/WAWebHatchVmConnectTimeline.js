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
        d = g(s);
      return function (t) {
        var n, r, u;
        if (!(i == null || (t === "ready" && i.attempt === 1 && !a))) {
          var m = i.attempt,
            _ = i.cycleStartedAtMs,
            f = a ? "cvm_key_retry" : "normal",
            y =
              (n = (r = s == null ? void 0 : s.source) != null ? r : l) != null
                ? n
                : "unknown",
            C = h(s == null ? void 0 : s.timing.startedAtMs, _),
            b = h(
              s == null || (u = s.timing.settled) == null ? void 0 : u.atMs,
              _,
            ),
            v = Math.round(c - _),
            S = p(_),
            R = g(s);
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
            m,
            t,
            y,
            C,
            b,
            d,
            R,
            v,
            S,
            f,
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
    function g(e) {
      var t, n;
      return e == null
        ? "none"
        : (t = (n = e.timing.settled) == null ? void 0 : n.outcome) != null
          ? t
          : "pending";
    }
    function h(e, t) {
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
