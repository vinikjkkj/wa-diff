__d(
  "createMAIBAPromptPresentationReliability",
  ["MAIBAPromptReliabilityCounters"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 128,
      s = 256;
    function u(t) {
      if (!Array.isArray(t) || t.length > e) return null;
      var n = new Set();
      for (var r of t) {
        if (typeof r != "string" || r.length === 0 || r.length > s) return null;
        n.add(r);
      }
      return n;
    }
    function c(e, t, n) {
      var r = e.lbdCount,
        o = e.signalCount,
        a = e.staticCount,
        i = e.unknownCount,
        l = r + o,
        s = l + a + i;
      (n(s > 0 ? "presentations_rendered" : "presentations_empty_observed"),
        l > 0
          ? (n("presentations_support_rendered"),
            t && n("presentations_recovered_after_blocker"))
          : a > 0 && i === 0 && n("presentations_static_only_observed"),
        i > 0 && n("presentations_unknown_observed"));
    }
    function d(e, t, n) {
      return e ? (t ? "recovered" : n ? "correct" : "capped") : null;
    }
    function m(e, t, n) {
      return e ? "valid_empty" : t ? "failed" : n ? "mismatch" : "incomplete";
    }
    function p(e, t) {
      var n = u(e.renderedKeys),
        r = n == null ? "unobserved" : e.coverage,
        o = n != null ? n : new Set(),
        a = e.capped === !0,
        i = e.displayLimit,
        l = typeof i == "number" && Number.isSafeInteger(i) && i > 0 ? i : null;
      return {
        capped: a,
        currentBlocker: e.blockerResolved === !0 ? !1 : t,
        displayLimit: l,
        renderCoverage: r,
        rendered: o,
      };
    }
    function _(e, t, n) {
      var r = new Set(),
        a = o(
          "MAIBAPromptReliabilityCounters",
        ).getMAIBAPromptReliabilitySurface(e),
        i = !1,
        l = function (n) {
          a == null ||
            r.has(n) ||
            (r.add(n),
            o(
              "MAIBAPromptReliabilityCounters",
            ).bumpMAIBAPromptReliabilityCounter(a, t, n));
        },
        s = function () {
          try {
            l("presentations_started");
          } catch (e) {}
        },
        _ = !1,
        f = !1,
        g = 0,
        h = !1,
        y = !1,
        C = -1,
        b = -1,
        v = "pending",
        S = null,
        R = "pending",
        L = "not_committed",
        E = null,
        k = new Set(),
        I = !1,
        T = null,
        D = function () {
          ((h = !0), (y = !0), (C = ++g));
        },
        x = function (t) {
          try {
            b = ++g;
            var e = p(t, y);
            ((L = e.renderCoverage),
              (k = e.rendered),
              (I = e.capped),
              (T = e.displayLimit),
              (y = e.currentBlocker));
          } catch (e) {
            ((L = "unobserved"), (k = new Set()), (T = null));
          }
        },
        $ = function () {
          var e,
            t,
            n,
            r = (e = (t = E) == null ? void 0 : t.size) != null ? e : 0,
            o = v === "success" && R === "complete" && E != null,
            a = L === "complete" || L === "not_committed",
            i = Array.from(k).every(function (e) {
              var t;
              return ((t = E) == null ? void 0 : t.has(e)) === !0;
            }),
            l = I && T != null && L === "complete" && k.size === Math.min(r, T),
            s = Array.from(E != null ? E : []).every(function (e) {
              return k.has(e);
            }),
            u = o && a && i && (l || s),
            c = o && L === "complete" && r === 0 && k.size === 0 && !y,
            p = y || v === "failure" || (h && !u),
            _ = o && a && (r > 0 || k.size > 0);
          return (n = d(u && r > 0 && !y, h && b > C, s)) != null
            ? n
            : m(c, p, _);
        },
        P = function (r) {
          try {
            var e, i;
            if (_ || n == null || a == null) return null;
            _ = !0;
            var l = $(),
              s = L === "complete" || L === "not_committed",
              u = {
                authority: S,
                capped: I,
                closeReason: r,
                expectedCount:
                  R === "complete" &&
                  (e = (i = E) == null ? void 0 : i.size) != null
                    ? e
                    : null,
                hadBlocker: h,
                outcome: l,
                renderCoverage: L,
                renderedCount: s ? k.size : null,
                sourceCoverage: R,
                terminal: v,
              };
            return (
              (E = null),
              (k = new Set()),
              o("MAIBAPromptReliabilityCounters").bumpMAIBAPromptAttemptOutcome(
                a,
                t,
                l,
                {
                  arm: typeof n.arm == "function" ? n.arm() : n.arm,
                  entrypoint: n.entrypoint,
                },
              ),
              u
            );
          } catch (e) {
            return null;
          }
        },
        N = function () {
          try {
            if (_ || n == null) return;
            var e = $();
            (e === "correct" ||
              e === "capped" ||
              e === "valid_empty" ||
              e === "recovered") &&
              P("settled");
          } catch (e) {}
        };
      return {
        onStart: s,
        onRender: function (t, n) {
          if (!f) {
            try {
              (s(), c(t, i, l));
            } catch (e) {}
            n != null && !_ && (x(n), N());
          }
        },
        onBlocked: function (t) {
          if (!f) {
            ((i = !0), D());
            try {
              (s(),
                l(
                  t === "owner_error"
                    ? "presentations_owner_error"
                    : t === "source_error"
                      ? "presentations_source_error"
                      : t === "render_error"
                        ? "presentations_render_error"
                        : t === "timeout"
                          ? "presentations_timed_out"
                          : (function () {
                              throw Error(
                                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                  t,
                              );
                            })(),
                ));
            } catch (e) {}
          }
        },
        onResult: function (t) {
          try {
            if (_ || f || t.selectedAuthority !== !0) return;
            (g++, (v = t.terminal), (S = t.authority), v === "failure" && D());
            var e = u(t.expectedKeys);
            ((R = e == null ? "unobserved" : t.coverage), (E = e));
          } catch (e) {
            ((R = "unobserved"), (E = null));
          }
        },
        onEnd: function (t) {
          try {
            return f ||
              n == null ||
              a == null ||
              t.kind === "effect_cleanup" ||
              (t.kind === "visibility_hidden" && $() === "incomplete")
              ? null
              : (t.kind === "retire" && (f = !0), P(t.reason));
          } catch (e) {
            return null;
          }
        },
      };
    }
    l.createMAIBAPromptPresentationReliability = _;
  },
  98,
);
