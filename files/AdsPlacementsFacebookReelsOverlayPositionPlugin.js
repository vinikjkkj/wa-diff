__d(
  "AdsPlacementsFacebookReelsOverlayPositionPlugin",
  [
    "AdCampaignDestination",
    "AdImageSpecCropKeys",
    "AdsAPIDevicePlatform",
    "AdsAPIObjectives",
    "AdsAPITargetFields",
    "AdsAccountStore",
    "AdsAccountUtils",
    "AdsAppUrlUtils",
    "AdsAppUtils",
    "AdsAppUtilsShared",
    "AdsBwIPlacementUtils",
    "AdsCampaignFacebookReelsOverlayPositionValidator",
    "AdsCampaignPlacementAddDataActionFlux",
    "AdsFacebookReelsOverlayConfig",
    "AdsInstagramLeadGenPlacementUtils",
    "AdsMutators",
    "AdsODAXUtils",
    "AdsPlacementAPISpecReaderUtils",
    "AdsPlacementAPISpecWriterUtils",
    "AdsPlacementCopy",
    "AdsPlacementEligibilityInfoUtils",
    "AdsPlacementIneligibilityReason",
    "AdsPlacementOmnichannelUtils",
    "AdsPromotedObjectTypes",
    "AdsUEditorCampaignPlacementRemoveActionFlux",
    "AdsUEditorCampaignPlacementSetActionFlux",
    "AdsUnifiedProfileVisitUtils",
    "AdsVideoBuyingStoreUtils",
    "AdsWhatsAppPlacementUtils",
    "FacebookReelsBrandVideoUtils",
    "FacebookReelsOverlayStoreUtils",
    "WebPixelRatio",
    "adsIGLoginPlacementUtils",
    "adsPlacementAPISpecReaderIsActiveFacebookPosition",
    "bx",
    "getFilteredPositionsWithParentEligibleParentPlacementAndSoftOptOut",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return o("FacebookReelsOverlayStoreUtils").getReelOverlayPositionFbt();
    }
    function s() {
      return o(
        "FacebookReelsOverlayStoreUtils",
      ).getReelOverlayPlatformPositionFbt();
    }
    function u(e) {
      return o("FacebookReelsBrandVideoUtils").isBrandVideoReelsOverlayDisabled(
        e.adgroup,
        e.optimizationGoal,
      );
    }
    function c(e) {
      switch (e) {
        case r("AdsPromotedObjectTypes").DONATION:
          return o("AdsPlacementIneligibilityReason").createDonationReason();
        case r("AdsPromotedObjectTypes").GROUP:
          return o(
            "AdsPlacementIneligibilityReason",
          ).createGroupPromotionReason();
        case r("AdsPromotedObjectTypes").IMAGINATION:
          return o("AdsPlacementIneligibilityReason").createImaginationReason();
        case r("AdsPromotedObjectTypes").REMINDER:
          return o(
            "AdsPlacementIneligibilityReason",
          ).createReminderPromotionReason();
        default:
          return null;
      }
    }
    function d(e) {
      var t;
      if (e.directInstallDevices === !0)
        return o("AdsPlacementIneligibilityReason").createDirectInstallReason();
      if (r("AdsAppUrlUtils").isInstantGameURL(e.objectStoreURL))
        return o("AdsPlacementIneligibilityReason").createInstantGameReason();
      var n = c(e.promotedObjectType);
      return n != null
        ? n
        : e.destinationType === r("AdCampaignDestination").FACEBOOK_LIVE
          ? o("AdsPlacementIneligibilityReason").createFacebookLiveReason()
          : (t = e.isClickToMPAds) != null && t
            ? o("AdsPlacementIneligibilityReason").createGenericReason()
            : null;
    }
    function m(e, t) {
      return r("AdsAppUtils").isCanvasAppObjective(t, e.promotedObjectType)
        ? o("AdsPlacementIneligibilityReason").createCanvasAppReason()
        : e.promotedObjectType !== r("AdsPromotedObjectTypes").MESSENGER &&
            t === r("AdsAPIObjectives").MESSAGES
          ? o("AdsPlacementIneligibilityReason").createMessengerReason(
              e.objective,
            )
          : e.promotedObjectType === r("AdsPromotedObjectTypes").INSTAGRAM &&
              (t === r("AdsAPIObjectives").CONVERSIONS ||
                e.objective === r("AdsAPIObjectives").LINK_CLICKS)
            ? o("AdsPlacementIneligibilityReason").createInstagramDirectReason(
                e.objective,
              )
            : o(
                  "AdsInstagramLeadGenPlacementUtils",
                ).isInstagramLeadGenDestinationSelected(
                  babelHelpers.extends({}, e, { objective: t }),
                )
              ? o(
                  "AdsPlacementIneligibilityReason",
                ).createInstagramLeadGenReason(e.objective)
              : null;
    }
    function p(e, t) {
      return o("AdsAppUtilsShared").isFacebookDesktopURL(e.objectStoreURL)
        ? o("AdsPlacementIneligibilityReason").createGenericReason()
        : e.destinationType === r("AdCampaignDestination").INSTAGRAM_LIVE
          ? o("AdsPlacementIneligibilityReason").createInstagramLiveReason()
          : o(
                "adsIGLoginPlacementUtils",
              ).getShouldDisableFBPlacementForIGLoginUsers(e.account)
            ? o("AdsPlacementIneligibilityReason").createIGLoginReason()
            : o(
                  "AdsUnifiedProfileVisitUtils",
                ).getIsPositionAlwaysDisabledForProfileVisits(
                  t,
                  e.promotedObjectType,
                )
              ? o(
                  "AdsUnifiedProfileVisitUtils",
                ).getUnifiedProfileVisitsAdsPlacementIneligibilityReason(
                  e.destinationType,
                )
              : null;
    }
    function _() {
      return o("WebPixelRatio").get() >= 2
        ? r("bx").getURL(r("bx")("50881"))
        : r("bx").getURL(r("bx")("50880"));
    }
    var f = {
        type: "placements/position",
        key: "facebook/reels_overlay",
        name: e(),
        nameWithPlatform: s(),
        mediaRecommendation: {
          copy: o(
            "FacebookReelsOverlayStoreUtils",
          ).incontentCreativeGuideExperiment()
            ? r("AdsPlacementCopy").POSITION_MEDIA_RECOMMENDATION
                .ADS_ON_FACEBOOK_REELS_IMAGE
            : r("AdsPlacementCopy").POSITION_MEDIA_RECOMMENDATION
                .ADS_ON_FACEBOOK_REELS,
          imageCrop: r("AdImageSpecCropKeys")["100x100"],
          videoCrop: "9:16",
        },
        apiPosition: "facebook_reels_overlay",
        placementImage: _(),
        placementPreviewImage: _(),
        platformKey: "facebook",
        getPlacementSpecificPreviewInfo: function () {
          return o(
            "FacebookReelsOverlayStoreUtils",
          ).incontentCreativeGuideExperiment()
            ? {
                defaultPreviewFormat: "Image",
                imageAdsPreviewImage:
                  "/images/ads/components/placements/reels-banner-l2-image-preview.png",
                placement: "facebook_reels_overlay",
              }
            : {
                defaultPreviewFormat: "Image",
                imageAdsPreviewImage:
                  "/images/ads/components/placements/reels-banner-l2-image-preview.png",
                videoAdsPreviewImage:
                  "/images/ads/components/placements/reels-banner-l2-video-preview.png",
                placement: "facebook_reels_overlay",
              };
        },
        isEnabled: function (t) {
          return r("AdsAccountUtils").hasCapabilityFromList(
            t,
            "CAN_USE_ADS_ON_FB_REELS_POSITION",
          );
        },
        getIneligibilityReason: function (t) {
          var e,
            n = o("AdsBwIPlacementUtils").getIneligibilityReason(t);
          if (n) return n;
          var a = o(
            "getFilteredPositionsWithParentEligibleParentPlacementAndSoftOptOut",
          ).getSOOBundleParentIneligibilityReason(f, t);
          if (a != null) return a;
          if (t.isReelsTrendingAds === !0)
            return o(
              "AdsPlacementIneligibilityReason",
            ).createReelsTrendingAdsReason();
          if (t.isMetaMomentMaker === !0)
            return o(
              "AdsPlacementIneligibilityReason",
            ).createMetaMomentMakerReason();
          var i = o("AdsODAXUtils").maybeTranslateObjective(
              t.objective,
              t.promotedObjectType,
              t.optimizationGoal,
            ),
            l = o("AdsFacebookReelsOverlayConfig").ELIGIBLE_OBJECTIVES,
            s = r("AdsAccountStore").getSelectedAccount().getValue();
          if (
            t.spec &&
            o("AdsPlacementAPISpecReaderUtils").isOnlyActiveDevicePlatform(
              t.spec,
              r("AdsAPIDevicePlatform").CONNECTED_TV,
            )
          )
            return o(
              "AdsPlacementIneligibilityReason",
            ).createDevicePlatformReason(
              r("AdsAPIDevicePlatform").CONNECTED_TV,
            );
          if (!l.has(i))
            return o("AdsPlacementIneligibilityReason").createObjectiveReason(
              t.objective,
            );
          if (
            (i === r("AdsAPIObjectives").LINK_CLICKS ||
              i === r("AdsAPIObjectives").CONVERSIONS) &&
            t.promotedObjectType === r("AdsPromotedObjectTypes").MOBILE_APP
          )
            return o("AdsPlacementIneligibilityReason").createAppReason();
          if (
            !o(
              "AdsVideoBuyingStoreUtils",
            ).checkIfPlacementPositionValidForBuyingOption(
              babelHelpers.extends({}, t, { objective: i }),
              "facebook_reels_overlay",
            )
          )
            return o(
              "AdsPlacementIneligibilityReason",
            ).createOptimizationGoalReason();
          var u = p(t, i);
          if (u != null) return u;
          if (
            o(
              "AdsPlacementEligibilityInfoUtils",
            ).isIneligibleWithMobileOnlyObjectives(
              babelHelpers.extends({}, t, { objective: i }),
            ) ||
            (t.spec.device_platforms &&
              !(
                (e = t.spec.device_platforms) != null &&
                e.includes(r("AdsAPIDevicePlatform").MOBILE)
              ))
          )
            return o(
              "AdsPlacementIneligibilityReason",
            ).createDevicePlatformReason(r("AdsAPIDevicePlatform").DESKTOP);
          if (
            o("AdsPlacementOmnichannelUtils").isIneligibleForOmnichannelAd(
              babelHelpers.extends({}, t, { objective: i }),
            )
          )
            return o(
              "AdsPlacementIneligibilityReason",
            ).createOmnichannelReason();
          var c = m(t, i);
          if (c != null) return c;
          if (t.containsOffer === !0)
            return o("AdsPlacementIneligibilityReason").createOfferOptionReason(
              t.objective,
            );
          if (
            o("AdsWhatsAppPlacementUtils").isIneligibleForFBReelsOverlay(
              s,
              babelHelpers.extends({}, t, { objective: i }),
            )
          )
            return o("AdsPlacementIneligibilityReason").createWhatsAppReason(
              t.objective,
            );
          var _ = d(t);
          return _ != null ? _ : null;
        },
        isInactiveByDefault: function () {
          return !1;
        },
        isActive: function (t) {
          return r("adsPlacementAPISpecReaderIsActiveFacebookPosition")(
            t,
            "facebook_reels_overlay",
          );
        },
        getPreviews: function (t) {
          var e = [];
          if (u(t)) return r("immutable").OrderedSet(e);
          var n = o("AdsPlacementAPISpecReaderUtils").isActiveDevicePlatform(
            t.spec,
            r("AdsAPIDevicePlatform").MOBILE,
          );
          return (
            n &&
              (o(
                "FacebookReelsOverlayStoreUtils",
              ).incontentCreativeGuideExperiment()
                ? (e.push("previews/facebook_reels_banner_fullscreen_mobile"),
                  o(
                    "FacebookReelsOverlayStoreUtils",
                  ).incontentPreviewsDemandV2() ||
                    e.push("previews/facebook_reels_banner"))
                : (o(
                    "FacebookReelsOverlayStoreUtils",
                  ).incontentPreviewsDemandV2() ||
                    e.push("previews/facebook_reels_banner"),
                  e.push("previews/facebook_reels_banner_fullscreen_mobile"))),
            r("immutable").OrderedSet(e)
          );
        },
        getDefaultPreview: function (t) {
          if (u(t)) return null;
          var e = o("AdsPlacementAPISpecReaderUtils").isActiveDevicePlatform(
            t.spec,
            r("AdsAPIDevicePlatform").MOBILE,
          );
          if (e)
            return o(
              "FacebookReelsOverlayStoreUtils",
            ).incontentPreviewsDemandV2()
              ? "previews/facebook_reels_banner_fullscreen_mobile"
              : "previews/facebook_reels_banner";
        },
        adsetValidators: [
          r("AdsCampaignFacebookReelsOverlayPositionValidator"),
        ],
        adsetReducer: function (t, n) {
          var e,
            a = n.action;
          if (
            a != null &&
            (e = a.eligibilityInformation) != null &&
            e.capabilities &&
            !f.isEnabled(a.eligibilityInformation.capabilities)
          )
            return t;
          switch (a.type) {
            case o("AdsUEditorCampaignPlacementSetActionFlux").actionType:
              return a.removeGroups.includes("facebook/reels_overlay")
                ? o("AdsMutators").mutateEach(t, a.campaignIDs, function (e) {
                    return o("AdsPlacementAPISpecWriterUtils").removeGroup(
                      e,
                      "facebook/reels_overlay",
                      a.eligibilityInformation,
                      r("AdsAPITargetFields").FACEBOOK_POSITIONS,
                      "facebook",
                    );
                  })
                : a.addGroups.includes("facebook/reels_overlay")
                  ? o("AdsMutators").mutateEach(t, a.campaignIDs, function (e) {
                      return o("AdsPlacementAPISpecWriterUtils").addGroup(
                        e,
                        "facebook/reels_overlay",
                        a.eligibilityInformation,
                        r("AdsAPITargetFields").FACEBOOK_POSITIONS,
                        "facebook",
                      );
                    })
                  : t;
            case o("AdsCampaignPlacementAddDataActionFlux").actionType:
              return o("AdsMutators").mutateEach(t, a.ids, function (e) {
                return o("AdsPlacementAPISpecWriterUtils").addGroup(
                  e,
                  a.pluginKey,
                  a.eligibilityInformation,
                  r("AdsAPITargetFields").FACEBOOK_POSITIONS,
                  "facebook",
                );
              });
            case o("AdsUEditorCampaignPlacementRemoveActionFlux").actionType:
              return o("AdsMutators").mutateEach(
                t,
                a.campaignIDs,
                function (e) {
                  return o("AdsPlacementAPISpecWriterUtils").removeGroup(
                    e,
                    a.pluginKey,
                    a.eligibilityInformation,
                    r("AdsAPITargetFields").FACEBOOK_POSITIONS,
                    "facebook",
                  );
                },
              );
          }
          return t;
        },
        parentPlacements: r("immutable").OrderedSet(["facebook/feed"]),
        childPlacements: r("immutable").OrderedSet([]),
      },
      g = f;
    l.default = g;
  },
  98,
);
