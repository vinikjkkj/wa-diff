__d(
  "AdsCampaignGroupBudgetRecoveryLogging",
  ["errorCode", "AdsInterfacesLogger", "uuidv4"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = 1,
      u = "campaign_group_min_required_budget",
      c = "editor_summary_error_card",
      d = "l3",
      m = 1885650,
      p = 1800 * 1e3,
      _ = 360 * 60 * 1e3,
      f = 1440 * 60 * 1e3,
      g = new Map(),
      h = new Map();
    function y(e, t) {
      return String(e != null ? e : "unknown") + "|" + String(t);
    }
    function C(e) {
      Array.from(h.entries()).forEach(function (t) {
        var n = t[0],
          r = t[1];
        e - r.resolvedAtMs > p && h.delete(n);
      });
    }
    function b(t, n) {
      var r,
        o,
        a,
        i,
        l,
        s,
        c = t == null ? void 0 : t.exposure;
      return JSON.stringify(
        babelHelpers.extends(
          {
            account_currency:
              (r = c == null ? void 0 : c.currency) != null ? r : null,
            budget_amount:
              (o = c == null ? void 0 : c.budgetAmount) != null ? o : null,
            eligibility_or_suppression_reason: null,
            exposure_token:
              (a = t == null ? void 0 : t.token) != null ? a : null,
            is_refire_within_window:
              (i = t == null ? void 0 : t.isRefireWithinWindow) != null
                ? i
                : null,
            previous_exposure_token:
              (l = t == null ? void 0 : t.previousExposureToken) != null
                ? l
                : null,
            recommendation_source: u,
            recommended_budget:
              (s = c == null ? void 0 : c.recommendedBudget) != null ? s : null,
            treatment_version: e,
          },
          n,
        ),
      );
    }
    function v(e, t) {
      var n;
      t === void 0 && (t = {});
      var r = e.exposure;
      return (
        (n = {}),
        (n.ad_account_id = r.accountID),
        (n.campaign_group_id = r.campaignGroupID),
        (n.fragment_id = r.fragmentID),
        (n.object_level = r.objectLevel),
        (n.item_count = r.objectCount),
        (n.is_campaign_group_budget = r.isCampaignGroupBudget),
        (n.campaign_budget_type = r.budgetType),
        (n.view_surface = c),
        (n.sub_status = d),
        (n.error_type = r.errorKey),
        (n.metadata = b(e, t)),
        n
      );
    }
    function S(e, t) {
      var n;
      return (
        t === void 0 && (t = {}),
        (n = {}),
        (n.ad_account_id = e.accountID),
        (n.campaign_group_id = e.campaignGroupID),
        (n.view_surface = c),
        (n.sub_status = d),
        (n.error_type = e.errorKey),
        (n.metadata = b(null, t)),
        n
      );
    }
    function R(e, t) {
      return g.has(y(e, t));
    }
    function L(e) {
      var t,
        n = y(e.campaignGroupID, e.errorKey);
      if (!g.has(n)) {
        var o = Date.now();
        C(o);
        var a = h.get(n);
        h.delete(n);
        var i = {
          exposure: e,
          hasLoggedCTAClick: !1,
          isRefireWithinWindow: a != null,
          previousExposureToken:
            (t = a == null ? void 0 : a.token) != null ? t : null,
          raisedAtMs: o,
          token: r("uuidv4")(),
        };
        g.set(n, i);
      }
    }
    function E(e) {
      var t = g.get(y(e.campaignGroupID, e.errorKey));
      if (!(t != null && t.hasLoggedCTAClick)) {
        t != null && (t.hasLoggedCTAClick = !0);
        var n = { cta_surface: e.ctaSurface };
        r("AdsInterfacesLogger").log({
          eventName: "cbo_budget_error_recovery_cta_click",
          eventCategory: "user_action",
          data: t != null ? v(t, n) : S(e, n),
        });
      }
    }
    function k(e) {
      if (e != null) {
        var t = Date.now();
        Array.from(g.entries()).forEach(function (n) {
          var o,
            a = n[0],
            i = n[1];
          if (i.exposure.campaignGroupID === e) {
            (g.delete(a), h.set(a, { resolvedAtMs: t, token: i.token }));
            var l = t - i.raisedAtMs;
            r("AdsInterfacesLogger").log({
              eventName: "cbo_budget_error_recovery_resolved",
              eventCategory: "user_action",
              data: babelHelpers.extends(
                {},
                v(i, {
                  resolved_within_primary_window: l <= _,
                  resolved_within_secondary_window: l <= f,
                }),
                ((o = {}), (o.duration = l), o),
              ),
            });
          }
        });
      }
    }
    ((l.CAMPAIGN_GROUP_BUDGET_TOO_LOW_ERROR_KEY = m),
      (l.hasOpenCampaignGroupBudgetRecoveryInstance = R),
      (l.openCampaignGroupBudgetRecoveryInstance = L),
      (l.logCampaignGroupBudgetRecoveryCTAClick = E),
      (l.closeCampaignGroupBudgetRecoveryInstances = k));
  },
  98,
);
