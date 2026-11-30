__d(
  "adsGetEligiblePACSupportedPlacements",
  [
    "AdsCanvasAdUtils",
    "AdsMixedFormatsConstants",
    "AdsPlacementAssetEligibilityUtils",
    "AdsPlacementAssetTargetingRuleUtils",
    "AdsPlacementAssetUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, r) {
      var a,
        i,
        l = o("AdsMixedFormatsConstants").ALLOWED_OBJECTIVES.includes(
          t.objective,
        ),
        s = o("AdsCanvasAdUtils").isCanvasDestinationEnabled(e),
        u = o(
          "AdsPlacementAssetTargetingRuleUtils",
        ).convertCampaignTargetingObjectToPlacementList(t.spec),
        c = o("AdsPlacementAssetUtils")
          .getAssetGroupsFromPlacements(u)
          .toArray(),
        d = c;
      switch (n) {
        case "image":
          d = o("AdsPlacementAssetUtils").getFilteredImageSupportedAssetGroups(
            d,
            l,
          );
          break;
        case "video":
          d = o("AdsPlacementAssetUtils").getFilteredVideoSupportedAssetGroups(
            d,
            l,
          );
          break;
        case "carousel":
          d = o(
            "AdsPlacementAssetUtils",
          ).getFilteredCarouselSupportedAssetGroups(
            d,
            (a = (i = t.account) == null ? void 0 : i.capabilities) != null
              ? a
              : [],
            r,
          );
          break;
      }
      s &&
        (d = o("AdsPlacementAssetUtils").getFilteredIXSupportedAssetGroups(d));
      var m = o("AdsPlacementAssetUtils")
        .getPlacementsFromAssetGroups(d)
        .filter(function (e) {
          var n, r;
          return o(
            "AdsPlacementAssetEligibilityUtils",
          ).isEligiblePlacementForPlacementAssetCustomizationPhase2(
            e,
            (n = (r = t.account) == null ? void 0 : r.capabilities) != null
              ? n
              : [],
          );
        });
      return m.toArray();
    }
    l.default = e;
  },
  98,
);
