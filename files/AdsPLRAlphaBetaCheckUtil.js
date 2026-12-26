__d(
  "AdsPLRAlphaBetaCheckUtil",
  [
    "AdsManagerRelayEnvironment",
    "AdsPLRAlphaBetaCheckUtilLogEntryPointExposureMutation.graphql",
    "CurrentAdAccount",
    "ProductLevelReportingEventsLoggerFalcoEvent",
    "RelayModern",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new Set(),
      u = new Set();
    function c(e, t, n) {
      var o = r("CurrentAdAccount").getID(),
        a = (o != null ? o : "") + ":" + String(e) + ":" + t + ":" + String(n);
      u.has(a) ||
        (u.add(a),
        r("ProductLevelReportingEventsLoggerFalcoEvent").log(function () {
          return {
            ad_account_id: o,
            event_severity: "info",
            event: e
              ? "ui_plr_alpha_beta_check_with_exposure"
              : "ui_plr_alpha_beta_check_no_exposure",
            action_data: { callsite: t, result: String(n) },
          };
        }));
    }
    function d(t, a) {
      var i = r("CurrentAdAccount").getID(),
        l = (a == null ? void 0 : a.requiresFullReport) === !0,
        u = (i != null ? i : "") + ":" + String(l);
      i == null ||
        s.has(u) ||
        (s.add(u),
        o("RelayModern").commitMutation(r("AdsManagerRelayEnvironment"), {
          mutation:
            e !== void 0
              ? e
              : (e = n(
                  "AdsPLRAlphaBetaCheckUtilLogEntryPointExposureMutation.graphql",
                )),
          variables: { ad_account_id: i, surface: t, requires_full_report: l },
          onError: function () {
            s.delete(u);
          },
        }));
    }
    function m(e, t) {
      d(e, t);
      var n = r("gkx")("16991");
      return (c(!0, e, n), n);
    }
    function p(e) {
      var t = r("gkx")("16991");
      return (c(!1, e, t), t);
    }
    function _() {
      return r("gkx")("16991");
    }
    function f() {
      return r("gkx")("23966");
    }
    ((l.isAllowedForPlrWithAlphaBetaCheckWithExposure = m),
      (l.isAllowedForPlrWithAlphaBetaCheckNoExposure = p),
      (l.isAllowedForPlrAlphaPlusFeature = _),
      (l.isAllowedForPlrBetaFeature = f));
  },
  98,
);
