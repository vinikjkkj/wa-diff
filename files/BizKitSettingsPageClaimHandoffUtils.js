__d(
  "BizKitSettingsPageClaimHandoffUtils",
  [
    "BizKitSettingsClaimPageAdsManagerUpsellCardQuery.graphql",
    "BizKitSettingsMMADirectAssetUtils",
    "RelayHooks",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, r) {
      return (
        e === "OWNER" &&
        t != null &&
        !r &&
        !o("BizKitSettingsMMADirectAssetUtils").isFromMMADirectAssetClaim(n)
      );
    }
    async function s(e, t, n, a) {
      var i = await o("RelayHooks")
        .fetchQuery(
          e,
          r("BizKitSettingsClaimPageAdsManagerUpsellCardQuery.graphql"),
          t,
        )
        .toPromise();
      if (!(!n || (i == null ? void 0 : i.business) == null)) {
        var l =
          i.business.can_show_page_claim_ads_manager_upsell === !0 &&
          r("qex")._("6361") === !0;
        l || a();
      }
    }
    ((l.isStandardPageClaimOwnerSuccess = e),
      (l.preloadPageClaimSYDIfCampaignsIsNotShown = s));
  },
  98,
);
