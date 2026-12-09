__d(
  "WAWebCustomerManagerAccessQplOutcome",
  [],
  function (t, n, r, o, a, i) {
    var e = {
      ACCESS_NOT_REQUIRED: {
        accessOutcome: "access_not_required",
        outcome: "no_change",
      },
      CM_UNAVAILABLE: { accessOutcome: "unavailable", outcome: "blocked" },
      PAID_ACCESS: { accessOutcome: "paid_access", outcome: "no_change" },
      TRIAL_ACTIVE: { accessOutcome: "trial_active", outcome: "success" },
      TRIAL_AVAILABLE: { accessOutcome: "failure", outcome: "failure" },
      TRIAL_EXPIRED: {
        accessOutcome: "needs_subscription",
        outcome: "blocked",
      },
      TRIAL_UNAVAILABLE: {
        accessOutcome: "needs_subscription",
        outcome: "blocked",
      },
    };
    function l(t, n) {
      var r = e[n],
        o = r.accessOutcome,
        a = r.outcome;
      t == null || t.end(a, void 0, void 0, o);
    }
    function s(e) {
      e == null || e.end("failure", "request_failed", void 0, "failure");
    }
    ((i.endCustomerManagerAccessQpl = l), (i.failCustomerManagerAccessQpl = s));
  },
  66,
);
