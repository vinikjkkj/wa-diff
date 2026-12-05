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
    function s(e, t, n, r, a) {
      var i,
        l = r + a,
        s = new Map(),
        m = !0,
        p = (i = n.wasBackgrounded) != null ? i : document.hidden,
        _ = null;
      function f() {
        if (
          ((m = !1),
          o("WAWebCustomerManagerQplAttemptGuards").observeCustomerManagerQpl(
            function () {
              return document.removeEventListener("visibilitychange", g);
            },
          ),
          _ != null)
        ) {
          var e = _;
          ((_ = null),
            o("WAWebCustomerManagerQplAttemptGuards").observeCustomerManagerQpl(
              function () {
                return self.clearTimeout(e);
              },
            ));
        }
      }
      function g() {
        document.hidden && (p = !0);
      }
      function h() {
        return m
          ? o("WAWebCustomerManagerQplAttemptGuards").observeCustomerManagerQpl(
              function () {
                return o("WAWebQplFlowWrapper").QPL.isMarkerOn(e, {
                  instanceKey: t,
                });
              },
            ) !== !0
            ? (f(), !1)
            : !0
          : !1;
      }
      function y(n, a, i) {
        if (h()) {
          var m = i != null ? i : c();
          if (
            (f(),
            m == null ||
              !o("WAWebCustomerManagerQplAttemptGuards").validEnd(m, r, s))
          ) {
            d(e, t);
            return;
          }
          var _ = m >= l;
          u(e, t, {
            errorCategory: _ ? "timeout" : a,
            outcome: _ ? "timeout" : n,
            timestamp: _ ? l : m,
            wasBackgrounded: p,
          });
        }
      }
      function C(n, a) {
        if (!(!h() || s.has(n))) {
          var i = a != null ? a : c();
          if (
            i == null ||
            !o("WAWebCustomerManagerQplAttemptGuards").validTime(i)
          ) {
            y("unknown", void 0, Number.NaN);
            return;
          }
          if (i >= l) {
            y("timeout", "timeout", l);
            return;
          }
          o("WAWebCustomerManagerQplAttemptGuards").validPoint(n, i, r, s) &&
            (s.set(n, i),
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
      var b = !1;
      try {
        (o("WAWebQplFlowWrapper").QPL.markerAnnotate(
          e,
          o("WAWebCustomerManagerQplAttemptGuards").contextAnnotations(n),
          { instanceKey: t },
        ),
          document.addEventListener("visibilitychange", g));
        var v = o("WAWebQplFlowWrapper").QPL.currentTimestamp();
        return !o("WAWebCustomerManagerQplAttemptGuards").validTime(v) || v < r
          ? null
          : ((_ = self.setTimeout(
              function () {
                return y("timeout", "timeout", l);
              },
              Math.max(0, Math.ceil(l - v)),
            )),
            (b = !0),
            { end: y, isActive: h, point: C });
      } finally {
        b || f();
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
              string: {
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
