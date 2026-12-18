__d(
  "applyMAIBALegacyDesktopGACatalogChoiceCapability",
  [
    "MAIBALegacyDesktopCampaignPlanCapability",
    "MAIBASurfaceGraphQL",
    "applyMAIBAGACatalogChoiceCapability",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.inlined_context;
      if (t == null) return e;
      var n = t.ad_account_id,
        a = t.tab,
        i = t.tool,
        l = o(
          "MAIBALegacyDesktopCampaignPlanCapability",
        ).isLegacyDesktopCampaignPlanSurface(
          i == null ? null : String(i),
          a == null ? null : String(a),
        )
          ? r("MAIBASurfaceGraphQL").ADS_MANAGER
          : null;
      return r("applyMAIBAGACatalogChoiceCapability")(e, l, n);
    }
    l.default = e;
  },
  98,
);
