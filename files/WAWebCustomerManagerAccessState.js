__d(
  "WAWebCustomerManagerAccessState",
  ["WATimeUtils", "err"],
  function (t, n, r, o, a, i, l) {
    var e = 14,
      s = 3,
      u = new Map([
        ["ACCESS_NOT_REQUIRED", "ACCESS_NOT_REQUIRED"],
        ["PAID_ACCESS", "PAID_ACCESS"],
        ["TRIAL_AVAILABLE", "TRIAL_AVAILABLE"],
        ["TRIAL_ACTIVE", "TRIAL_ACTIVE"],
        ["TRIAL_EXPIRED", "TRIAL_EXPIRED"],
        ["TRIAL_UNAVAILABLE", "TRIAL_UNAVAILABLE"],
        ["CM_UNAVAILABLE", "CM_UNAVAILABLE"],
      ]),
      c = { state: "ACCESS_NOT_REQUIRED", trialEndTime: null },
      d = { daysLeft: null, stage: "none" },
      m = { daysLeft: null, stage: "trial_start" },
      p = { daysLeft: null, stage: "locked" };
    function _(e, t) {
      var n = typeof e == "string" ? u.get(e) : null;
      if (n == null)
        throw r("err")("[CustomerManager] unrecognized access state response");
      return {
        state: n,
        trialEndTime: t == null ? null : o("WATimeUtils").castToUnixTime(t),
      };
    }
    function f(e, t) {
      return e == null ||
        e.state === "ACCESS_NOT_REQUIRED" ||
        e.state === "PAID_ACCESS" ||
        e.state === "CM_UNAVAILABLE"
        ? d
        : e.state === "TRIAL_AVAILABLE"
          ? m
          : e.state === "TRIAL_EXPIRED" || e.state === "TRIAL_UNAVAILABLE"
            ? p
            : e.state === "TRIAL_ACTIVE"
              ? R(e.trialEndTime, t)
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e.state,
                  );
                })();
    }
    function g(e, t) {
      return e == null || h(e) ? !1 : !y(f(e, t));
    }
    function h(e) {
      return (e == null ? void 0 : e.state) === "CM_UNAVAILABLE";
    }
    function y(e) {
      return e.stage === "trial_start" || e.stage === "locked";
    }
    function C(e, t, n) {
      return (function (e) {
        return e === "ACCESS_NOT_REQUIRED"
          ? !0
          : e === "TRIAL_ACTIVE"
            ? t.stage === "none" && !n
            : !1;
      })(e == null ? void 0 : e.state);
    }
    function b(e, t) {
      return (function (e) {
        return e === "TRIAL_EXPIRED"
          ? !0
          : e === "TRIAL_ACTIVE"
            ? t.stage === "locked"
            : !1;
      })(e == null ? void 0 : e.state);
    }
    function v(e, t) {
      return Math.max(1, Math.ceil((e - t) / o("WATimeUtils").DAY_SECONDS));
    }
    function S(e, t) {
      return e <= t
        ? null
        : o("WATimeUtils").castToUnixTime(
            e - (v(e, t) - 1) * o("WATimeUtils").DAY_SECONDS,
          );
    }
    function R(t, n) {
      if (t == null) return d;
      if (t <= n) return p;
      var r = v(t, n);
      return r <= s
        ? { daysLeft: r, stage: "trial_ending" }
        : r <= e
          ? { daysLeft: r, stage: "trial_halfway" }
          : { daysLeft: r, stage: "none" };
    }
    ((l.ACCESS_NOT_REQUIRED = c),
      (l.NO_CUSTOMER_MANAGER_UPSELL = d),
      (l.decodeCustomerManagerAccessStateOrThrow = _),
      (l.getCustomerManagerUpsell = f),
      (l.isCustomerManagerAccessAllowedByState = g),
      (l.isCustomerManagerUnavailable = h),
      (l.isCustomerManagerPanelBlocked = y),
      (l.isCustomerManagerOnboardingWindow = C),
      (l.hasCustomerManagerTrialEnded = b),
      (l.getNextTrialDayChangeTime = S));
  },
  98,
);
