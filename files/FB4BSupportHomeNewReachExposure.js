__d(
  "FB4BSupportHomeNewReachExposure",
  [
    "FB4BSupportHomeNewReachExposureQuery.graphql",
    "FBLogger",
    "QE2Logger",
    "RelayHooks",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "risk_disabled_new_reach_impression_opportunity_universe",
      u =
        e !== void 0
          ? e
          : (e = n("FB4BSupportHomeNewReachExposureQuery.graphql")),
      c = new Set();
    function d(e, t) {
      if (!r("justknobx")._("9173")) {
        o("QE2Logger").logExposureForAdAccountIDImmediately(s, t, "enabled");
        return;
      }
      c.has(t) ||
        (c.add(t),
        o("RelayHooks")
          .fetchQuery(e, u, { legacyAccountID: t })
          .subscribe({
            error: function (n) {
              (c.delete(t),
                r("FBLogger")("ads_integrity_account_quality")
                  .catching(n)
                  .warn("Failed to log the risk-disabled new reach exposure"));
            },
            next: function (n) {
              var e;
              ((e = n.ad_account) == null || (e = e.qe_check) == null
                ? void 0
                : e.bool) == null &&
                (c.delete(t),
                r("FBLogger")("ads_integrity_account_quality").warn(
                  "The risk-disabled new reach exposure read returned no QE check",
                ));
            },
          }));
    }
    ((l.RISK_DISABLED_NEW_REACH_UNIVERSE = s),
      (l.logRiskDisabledNewReachExposure = d));
  },
  98,
);
