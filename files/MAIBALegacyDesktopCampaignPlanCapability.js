__d(
  "MAIBALegacyDesktopCampaignPlanCapability",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Set([
      "ACCOUNT_OVERVIEW",
      "AD_ACCOUNT_SETTINGS",
      "AD_LIMITS",
      "ADS_MANAGER_CAMPAIGNS",
      "ADS_REPORTING",
      "ADVERTISING_SETTINGS",
      "AUDIENCE_INSIGHTS",
      "AUDIENCES",
      "AUTOMATED_RULES",
      "CREATION_PACKAGE",
      "EVENTS_MANAGER",
    ]);
    function l(t, n) {
      var r;
      return (
        t != null &&
        (e.has(t) ||
          (t === "BILLING_AND_PAYMENTS" &&
            !(
              (r = n == null ? void 0 : n.startsWith("MBS_BILLING_")) != null &&
              r
            )))
      );
    }
    function s(e, t) {
      return l(e, t) ? 1 : null;
    }
    function u(e) {
      var t = e.inlined_context;
      if (t == null) return e;
      var n = t.tab,
        r = t.tool,
        o = s(r == null ? null : String(r), n == null ? null : String(n));
      return o == null
        ? e
        : babelHelpers.extends({}, e, {
            inlined_context: babelHelpers.extends({}, t, {
              campaign_plan_renderer_version: o,
            }),
          });
    }
    ((i.isLegacyDesktopCampaignPlanSurface = l),
      (i.getLegacyDesktopCampaignPlanRendererVersion = s),
      (i.prepareLegacyDesktopCampaignPlanClientContext = u));
  },
  66,
);
