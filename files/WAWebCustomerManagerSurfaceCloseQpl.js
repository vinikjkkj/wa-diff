__d(
  "WAWebCustomerManagerSurfaceCloseQpl",
  ["WAWebCustomerManagerQplAttempt", "WAWebCustomerManagerVisit", "qpl"],
  function (t, n, r, o, a, i, l) {
    var e = 6e4,
      s = '[data-testid="customer-manager-panel"]',
      u = null,
      c = !1;
    function d() {
      c = !0;
    }
    function m(t) {
      var n =
        c ||
        o("WAWebCustomerManagerVisit").isCustomerManagerHandOffPending() ||
        document.querySelector(s) == null;
      if (((c = !1), p(), !n)) {
        var a = o(
          "WAWebCustomerManagerQplAttempt",
        ).startCustomerManagerQplAttempt(
          r("qpl")._(450242138, "3839"),
          {
            action: "apply",
            scope: "ui_ready",
            surface: "customer_manager_" + t,
          },
          e,
        );
        if (a != null) {
          var i = { attempt: a, frame: null };
          ((u = i),
            (i.frame = self.requestAnimationFrame(function () {
              return _(i);
            })));
        }
      }
    }
    function p() {
      var e = u;
      e != null &&
        ((u = null),
        e.frame != null && self.cancelAnimationFrame(e.frame),
        e.attempt.end("cancelled"));
    }
    function _(e) {
      var t;
      if (((e.frame = null), u === e)) {
        if (!e.attempt.isActive()) {
          u = null;
          return;
        }
        if (document.hidden || document.querySelector(s) != null) {
          e.frame = self.requestAnimationFrame(function () {
            return _(e);
          });
          return;
        }
        u = null;
        var n =
          (t = o(
            "WAWebCustomerManagerQplAttempt",
          ).captureCustomerManagerQplTimestamp(!1)) != null
            ? t
            : Number.NaN;
        (e.attempt.point("ui_ready", n), e.attempt.end("success", void 0, n));
      }
    }
    ((l.markCustomerManagerClosingByCode = d),
      (l.startCustomerManagerSurfaceClose = m),
      (l.cancelCustomerManagerSurfaceClose = p));
  },
  98,
);
