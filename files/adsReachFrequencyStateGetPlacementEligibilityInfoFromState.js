__d(
  "adsReachFrequencyStateGetPlacementEligibilityInfoFromState",
  [
    "AdsAPIObjectives",
    "AdsBuyingTypes",
    "AdsPlacementUtils",
    "AdsReachFrequencyCreativeFormatUtils",
    "AdsReachFrequencyOptimizationGoalHelper",
    "AdsReachFrequencyPlacementUtils",
    "AdsReachFrequencyUtils",
    "AdsReelsTrendingAdsPlacementUtils",
    "AdsReelsTrendingAdsUtils",
    "adsReachFrequencyStateGetAdFormats",
    "adsReachFrequencyStateGetCapabilities",
    "adsReachFrequencyStateGetPublisherTier",
    "adsReachFrequencyStateIsConversionGoal",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = r("adsReachFrequencyStateGetCapabilities")(e),
        a = o("AdsReelsTrendingAdsUtils").getIsReelsTrendingAdsFromFlowState(e),
        i = e.isHp1 === !0,
        l = a
          ? o(
              "AdsReelsTrendingAdsPlacementUtils",
            ).getCapabilitiesWithRTAFBReelsDefault(n)
          : n,
        s = e.objective || r("AdsAPIObjectives").POST_ENGAGEMENT,
        u = e.placement,
        c = e.storyEventType || 0,
        d,
        m;
      o("AdsReachFrequencyUtils").isODAXObjective(s) &&
      e.optimizationGoal != null
        ? ((d = e.optimizationGoal),
          (m = o(
            "AdsReachFrequencyPlacementUtils",
          ).getPromotedObjectTypeForODAXObjective(s, d)))
        : ((d = r(
            "AdsReachFrequencyOptimizationGoalHelper",
          ).getOptimizationGoalByEvent(e.event)),
          (m = o("AdsReachFrequencyPlacementUtils").getPromotedObjectType(s)));
      var p =
          u != null
            ? babelHelpers.extends({}, u)
            : r("AdsPlacementUtils").getDefaultCampaignPlacement({
                objective: s,
                buyingType: r("AdsBuyingTypes").RESERVED,
                capabilities: l,
                accountPlacementExclusions: t != null ? t : void 0,
                isHp1: i,
                isReelsTrendingAds: a,
                account: e.accountInfo,
              }),
        _ =
          (u == null ? void 0 : u.facebook_positions) != null
            ? !u.facebook_positions.includes("facebook_reels")
            : (u == null ? void 0 : u.publisher_platforms) != null &&
              !u.publisher_platforms.includes("facebook"),
        f = a && !_,
        g = {
          buyingType: e.buyingType || r("AdsBuyingTypes").RESERVED,
          capabilities: l,
          hasInstreamPackages:
            r("adsReachFrequencyStateGetPublisherTier")(e) !== null || !1,
          isConversionGoal: r("adsReachFrequencyStateIsConversionGoal")(e),
          isHp1: i,
          isMetaMomentMaker: e.meta_moment_maker_spec != null,
          isReachAndFrequencyIOBuyingGeneral:
            e.isReachAndFrequencyIOBuyingGeneral || !1,
          isReachAndFrequencyIOBuyingInstream:
            e.isReachAndFrequencyIOBuyingInstream || !1,
          isTRPReserveBuying: e.isTRPReserveBuying || !1,
          objective: s,
          objectStoreURL: e.link,
          optimizationGoal: d,
          promotedObjectType: m,
          spec: f
            ? o(
                "AdsReelsTrendingAdsPlacementUtils",
              ).getPlacementWithRTAFBReelsDefault(p)
            : p,
          rfRestrictedFormatFlags: o(
            "AdsReachFrequencyCreativeFormatUtils",
          ).fromBitVector(c),
          isReelsTrendingAds: a,
          account: e.accountInfo,
          accountPlacementExclusions: t != null ? t : void 0,
        };
      return ((g.adFormats = r("adsReachFrequencyStateGetAdFormats")(e)), g);
    }
    l.default = e;
  },
  98,
);
