__d(
  "WAWebCustomerManagerQplAttemptLifecycle",
  ["WAWebCustomerManagerQplAttemptGuards", "WAWebQplFlowWrapper"],
  function (t, n, r, o, a, i, l) {
    var e = {
      blocked: 467,
      cancelled: 4,
      failure: 3,
      no_change: 467,
      partial: 3,
      success: 2,
      timeout: 113,
      unknown: 467,
    };
    function s(e, t, n, r, a, i) {
      var l,
        s = r + a,
        m = new Map(),
        p = !0,
        _ = (l = n.wasBackgrounded) != null ? l : document.hidden,
        f = null;
      function g() {
        if (
          ((p = !1),
          o("WAWebCustomerManagerQplAttemptGuards").observeCustomerManagerQpl(
            function () {
              (document.removeEventListener("visibilitychange", h),
                window.removeEventListener("pagehide", y));
            },
          ),
          f != null)
        ) {
          var e = f;
          ((f = null),
            o("WAWebCustomerManagerQplAttemptGuards").observeCustomerManagerQpl(
              function () {
                return self.clearTimeout(e);
              },
            ));
        }
      }
      function h() {
        document.hidden && (_ = !0);
      }
      function y() {
        b("unknown");
      }
      function C() {
        return p
          ? o("WAWebCustomerManagerQplAttemptGuards").observeCustomerManagerQpl(
              function () {
                return o("WAWebQplFlowWrapper").QPL.isMarkerOn(e, {
                  instanceKey: t,
                });
              },
            ) !== !0
            ? (g(), !1)
            : !0
          : !1;
      }
      function b(n, a, i, l, p) {
        if (C()) {
          var f = i != null ? i : c();
          if (
            (g(),
            f == null ||
              !o("WAWebCustomerManagerQplAttemptGuards").validEnd(f, r, m))
          ) {
            d(e, t);
            return;
          }
          u(
            e,
            t,
            f >= s
              ? { outcome: "timeout", timestamp: s, wasBackgrounded: _ }
              : {
                  accessOutcome: l,
                  counts: n === "timeout" ? void 0 : p,
                  errorCategory: a,
                  outcome: n,
                  timestamp: f,
                  wasBackgrounded: _,
                },
          );
        }
      }
      function v(n) {
        if (C()) {
          var r = c();
          if (
            r == null ||
            !o("WAWebCustomerManagerQplAttemptGuards").validTime(r)
          ) {
            b("unknown", void 0, Number.NaN);
            return;
          }
          if (r >= s) {
            b("timeout", void 0, s);
            return;
          }
          o("WAWebCustomerManagerQplAttemptGuards").observeCustomerManagerQpl(
            function () {
              return o("WAWebQplFlowWrapper").QPL.markerAnnotate(
                e,
                o("WAWebCustomerManagerQplAttemptGuards").attemptAnnotations(n),
                { instanceKey: t },
              );
            },
          );
        }
      }
      function S(n) {
        C() &&
          o("WAWebCustomerManagerQplAttemptGuards").observeCustomerManagerQpl(
            function () {
              return o("WAWebQplFlowWrapper").QPL.markerAnnotate(
                e,
                { string: { onboarding_step: n } },
                { instanceKey: t },
              );
            },
          );
      }
      function R(n, a) {
        if (!(!C() || m.has(n))) {
          var i = a != null ? a : c();
          if (
            i == null ||
            !o("WAWebCustomerManagerQplAttemptGuards").validTime(i)
          ) {
            b("unknown", void 0, Number.NaN);
            return;
          }
          if (i >= s) {
            b("timeout", void 0, s);
            return;
          }
          o("WAWebCustomerManagerQplAttemptGuards").validPoint(n, i, r, m) &&
            (m.set(n, i),
            o("WAWebCustomerManagerQplAttemptGuards").observeCustomerManagerQpl(
              function () {
                return o("WAWebQplFlowWrapper").QPL.markerPoint(e, n, {
                  instanceKey: t,
                  timestamp: i,
                });
              },
            ));
        }
      }
      var L = !1;
      try {
        (o("WAWebQplFlowWrapper").QPL.markerAnnotate(
          e,
          o("WAWebCustomerManagerQplAttemptGuards").contextAnnotations(n),
          { instanceKey: t },
        ),
          document.addEventListener("visibilitychange", h),
          i && window.addEventListener("pagehide", y));
        var E = o("WAWebQplFlowWrapper").QPL.currentTimestamp();
        return !o("WAWebCustomerManagerQplAttemptGuards").validTime(E) || E < r
          ? null
          : ((f = self.setTimeout(
              function () {
                return b("timeout", void 0, s);
              },
              Math.max(0, Math.ceil(s - E)),
            )),
            (L = !0),
            {
              annotate: v,
              annotateOnboardingStep: S,
              end: b,
              instanceKey: t,
              isActive: C,
              point: R,
            });
      } finally {
        L || g();
      }
    }
    function u(t, n, r) {
      o("WAWebCustomerManagerQplAttemptGuards").observeCustomerManagerQpl(
        function () {
          var e;
          return o("WAWebQplFlowWrapper").QPL.markerAnnotate(
            t,
            {
              bool: { was_backgrounded: r.wasBackgrounded },
              int: o("WAWebCustomerManagerQplAttemptGuards").countAnnotations(
                r.counts,
              ),
              string: {
                access_outcome: r.accessOutcome,
                error_category: (e = r.errorCategory) != null ? e : null,
                outcome: r.outcome,
              },
            },
            { instanceKey: n },
          );
        },
      );
      var a = o(
        "WAWebCustomerManagerQplAttemptGuards",
      ).observeCustomerManagerQpl(function () {
        return (
          o("WAWebQplFlowWrapper").QPL.markerEnd(t, e[r.outcome], {
            instanceKey: n,
            timestamp: r.timestamp,
          }),
          !0
        );
      });
      a !== !0 && d(t, n);
    }
    function c() {
      return o(
        "WAWebCustomerManagerQplAttemptGuards",
      ).observeCustomerManagerQpl(function () {
        return o("WAWebQplFlowWrapper").QPL.currentTimestamp();
      });
    }
    function d(e, t) {
      o("WAWebCustomerManagerQplAttemptGuards").observeCustomerManagerQpl(
        function () {
          return o("WAWebQplFlowWrapper").QPL.markerDiscard(e, {
            instanceKey: t,
          });
        },
      );
    }
    l.createCustomerManagerQplAttemptLifecycle = s;
  },
  98,
);
