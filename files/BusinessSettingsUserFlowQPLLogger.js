__d(
  "BusinessSettingsUserFlowQPLLogger",
  ["QPLUserFlow"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = t === void 0 ? {} : t,
        o = n.annotations,
        a = o === void 0 ? {} : o,
        i = n.cancelExisting,
        l = i === void 0 ? !0 : i,
        s = n.cancelOnUnload,
        u = s === void 0 ? !0 : s,
        c = n.timeoutInMs,
        d = n.trackedForLoss,
        m = d === void 0 ? !0 : d;
      r("QPLUserFlow").start(e, {
        annotations: a,
        cancelExisting: l,
        cancelOnUnload: u,
        timeoutInMs: c,
        trackedForLoss: m,
      });
    }
    function s(e, t, n) {
      r("QPLUserFlow").addPoint(e, t, { data: n });
    }
    function u(e, t, n) {
      r("QPLUserFlow").endCancel(e, { annotations: t, cancelReason: n });
    }
    function c(e, t) {
      r("QPLUserFlow").endSuccess(e, { annotations: t });
    }
    function d(e, t, n, o) {
      r("QPLUserFlow").endFailure(e, t, { annotations: n, error: o });
    }
    function m(e, t, n) {
      r("QPLUserFlow").markError(e, t, { error: n });
    }
    ((l.startUserFlowLogging = e),
      (l.addUserFlowPoint = s),
      (l.endCancelUserFlow = u),
      (l.endSuccessUserFlow = c),
      (l.endFailureUserFlow = d),
      (l.markUserFlowError = m));
  },
  98,
);
