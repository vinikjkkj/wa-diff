__d(
  "AdsPlacementsFacebookMarketplacePositionPlugin",
  [
    "fbt",
    "ix",
    "ASAPlacementControlsStoreUtils",
    "AdCampaignDestination",
    "AdImageSpecCropKeys",
    "AdsAPIDevicePlatform",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsAPITargetFields",
    "AdsAccountStore",
    "AdsAccountUtils",
    "AdsAppUrlUtils",
    "AdsBwIPlacementUtils",
    "AdsCampaignMarketplacePositionValidator",
    "AdsCampaignPlacementAddDataActionFlux",
    "AdsClickToCallAdsUtils",
    "AdsInstagramLeadGenPlacementUtils",
    "AdsInstagramPlacementUtils",
    "AdsMarketplacePlacementUtils",
    "AdsMutators",
    "AdsODAXUtils",
    "AdsPlacementAPISpecReaderUtils",
    "AdsPlacementAPISpecWriterUtils",
    "AdsPlacementCopy",
    "AdsPlacementEligibilityInfoUtils",
    "AdsPlacementIneligibilityReason",
    "AdsPlacementPositionLabelConstant",
    "AdsPromotedObjectTypes",
    "AdsReachFrequencyPlacementUtils",
    "AdsUEditorCampaignPlacementRemoveActionFlux",
    "AdsUEditorCampaignPlacementSetActionFlux",
    "AdsUPVPlacementExpansionUtils",
    "AdsUnifiedProfileVisitUtils",
    "AdsVideoBuyingStoreUtils",
    "AdsWhatsAppPlacementUtils",
    "MarketplaceAdsConfigStatic",
    "adsIGLoginPlacementUtils",
    "adsPlacementAPISpecReaderIsActiveFacebookPosition",
    "getFilteredPositionsWithParentEligibleParentPlacementAndSoftOptOut",
    "immutable",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e = r("immutable").Map(
      r("MarketplaceAdsConfigStatic").eligibleObjectivesCapabilityMap,
    );
    function c(e, t, n) {
      return n
        ? null
        : o("AdsClickToCallAdsUtils").getIsClickToCallAdsUnderLeadGenObjective(
              babelHelpers.extends({}, e, { objective: t }),
            )
          ? o("AdsPlacementIneligibilityReason").createPhoneCallLeadReason()
          : o(
                "AdsClickToCallAdsUtils",
              ).getIsClickToCallAdsUnderConversionsOrSalesObjective(
                babelHelpers.extends({}, e, { objective: t }),
              )
            ? o(
                "AdsPlacementIneligibilityReason",
              ).createPhoneCallConversionsOrSalesReason()
            : o(
                  "AdsClickToCallAdsUtils",
                ).getIsCallAdsNewOptimizationUnderTrafficObjective(e)
              ? o(
                  "AdsPlacementIneligibilityReason",
                ).createPhoneCallTrafficReason()
              : t === r("AdsAPIObjectives").PRODUCT_CATALOG_SALES &&
                  e.optimizationGoal ===
                    r("AdsAPIOptimizationGoals").QUALITY_CALL
                ? o(
                    "AdsPlacementIneligibilityReason",
                  ).createPhoneCallConversionsOrSalesReason()
                : null;
    }
    function d(t, n) {
      if (
        t.spec &&
        o("AdsPlacementAPISpecReaderUtils").isOnlyActiveDevicePlatform(
          t.spec,
          r("AdsAPIDevicePlatform").CONNECTED_TV,
        )
      )
        return o("AdsPlacementIneligibilityReason").createDevicePlatformReason(
          r("AdsAPIDevicePlatform").CONNECTED_TV,
        );
      var a = e.get(n);
      return a == null ||
        !r("AdsAccountUtils").hasCapabilityFromList(t.capabilities, a)
        ? o("AdsPlacementIneligibilityReason").createObjectiveReason(
            t.objective,
          )
        : o(
              "AdsPlacementEligibilityInfoUtils",
            ).isIneligibleWithMobileOnlyObjectives(
              babelHelpers.extends({}, t, { objective: n }),
            )
          ? o("AdsPlacementIneligibilityReason").createDevicePlatformReason(
              r("AdsAPIDevicePlatform").DESKTOP,
            )
          : o(
                "AdsPlacementEligibilityInfoUtils",
              ).isIneligibleWithDesktopOnlyObjectives(
                babelHelpers.extends({}, t, { objective: n }),
              )
            ? o("AdsPlacementIneligibilityReason").createDevicePlatformReason(
                r("AdsAPIDevicePlatform").MOBILE,
              )
            : null;
    }
    function m(e) {
      return e.promotedObjectType === r("AdsPromotedObjectTypes").DONATION
        ? o("AdsPlacementIneligibilityReason").createDonationReason()
        : e.promotedObjectType === r("AdsPromotedObjectTypes").GROUP
          ? o("AdsPlacementIneligibilityReason").createGroupPromotionReason()
          : e.promotedObjectType === r("AdsPromotedObjectTypes").IMAGINATION
            ? o("AdsPlacementIneligibilityReason").createImaginationReason()
            : e.promotedObjectType === r("AdsPromotedObjectTypes").REMINDER
              ? o(
                  "AdsPlacementIneligibilityReason",
                ).createReminderPromotionReason()
              : e.destinationType === r("AdCampaignDestination").FACEBOOK_LIVE
                ? o(
                    "AdsPlacementIneligibilityReason",
                  ).createFacebookLiveReason()
                : null;
    }
    var p = {
        type: "placements/position",
        key: "facebook/marketplace",
        name: r("AdsPlacementPositionLabelConstant").marketplace,
        nameWithPlatform: s._(/*BTDS*/ ""),
        mediaRecommendation: {
          copy: r("AdsPlacementCopy").POSITION_MEDIA_RECOMMENDATION
            .FB_MARKETPLACE,
          imageCrop: r("AdImageSpecCropKeys")["100x100"],
          videoCrop: "1:1",
        },
        apiPosition: "marketplace",
        placementImage: u("556713"),
        placementPreviewImage: u("901243"),
        platformKey: "facebook",
        isEnabled: function (t) {
          return r("AdsAccountUtils").hasCapabilityFromList(
            t,
            "ADS_PLACEMENT_MARKETPLACE",
          );
        },
        getIneligibilityReason: function (t) {
          var e = o(
            "getFilteredPositionsWithParentEligibleParentPlacementAndSoftOptOut",
          ).getSOOBundleParentIneligibilityReason(p, t);
          if (e != null) return e;
          if (
            o("ASAPlacementControlsStoreUtils").hasAccountPlacementExclusions(
              t,
              "facebook_marketplace",
            )
          ) {
            var n;
            return o(
              "AdsPlacementIneligibilityReason",
            ).createAccountControlPlacementExclusionReason(
              (n = t.account) == null ? void 0 : n.account_id,
              t.objective,
            );
          }
          if (t.isReelsTrendingAds === !0)
            return o(
              "AdsPlacementIneligibilityReason",
            ).createReelsTrendingAdsReason();
          var a = o("AdsBwIPlacementUtils").getIneligibilityReason(t);
          if (a) return a;
          var i = o("AdsODAXUtils").maybeTranslateObjective(
              t.objective,
              t.promotedObjectType,
              t.optimizationGoal,
            ),
            l = d(t, i);
          if (l != null) return l;
          if (
            t.promotedObjectType === r("AdsPromotedObjectTypes").MESSENGER &&
            !o(
              "AdsMarketplacePlacementUtils",
            ).isEligibleForMessengerDestination(
              babelHelpers.extends({}, t, { objective: i }),
            )
          )
            return o("AdsPlacementIneligibilityReason").createMessengerReason(
              t.objective,
            );
          var s = o(
              "AdsPlacementAPISpecReaderUtils",
            ).isOnlyActiveDevicePlatform(
              t.spec,
              r("AdsAPIDevicePlatform").MOBILE,
            ),
            u = r("AdsAccountStore").getSelectedAccount().getValue();
          if (
            o("AdsWhatsAppPlacementUtils").isIneligibleForMarketplacePlacement(
              u,
              babelHelpers.extends({}, t, { objective: i }),
              s,
            )
          )
            return o("AdsPlacementIneligibilityReason").createWhatsAppReason(
              t.objective,
            );
          if (t.destinationType === r("AdCampaignDestination").INSTAGRAM_LIVE)
            return o(
              "AdsPlacementIneligibilityReason",
            ).createInstagramLiveReason();
          var _ = c(t, i, s);
          if (_ != null) return _;
          if (
            o(
              "adsIGLoginPlacementUtils",
            ).getShouldDisableFBPlacementForIGLoginUsers(t.account)
          )
            return o("AdsPlacementIneligibilityReason").createIGLoginReason();
          if (
            o(
              "AdsUnifiedProfileVisitUtils",
            ).getIsPositionAlwaysDisabledForProfileVisits(
              i,
              t.promotedObjectType,
            ) &&
            !o(
              "AdsUPVPlacementExpansionUtils",
            ).getIsFbPlacementsExpansionEnabledForUPV()
          )
            return o(
              "AdsUnifiedProfileVisitUtils",
            ).getUnifiedProfileVisitsAdsPlacementIneligibilityReason(
              t.destinationType,
            );
          if (
            o(
              "AdsInstagramPlacementUtils",
            ).isInstagramDestinationEnabledAndSelected(
              babelHelpers.extends({}, t, { objective: i }),
            ) ||
            (t.promotedObjectType === r("AdsPromotedObjectTypes").INSTAGRAM &&
              (i === r("AdsAPIObjectives").CONVERSIONS ||
                t.objective === r("AdsAPIObjectives").LINK_CLICKS))
          )
            return o(
              "AdsPlacementIneligibilityReason",
            ).createInstagramDirectReason(t.objective);
          if (
            o(
              "AdsInstagramLeadGenPlacementUtils",
            ).isInstagramLeadGenDestinationSelected(
              babelHelpers.extends({}, t, { objective: i }),
            )
          )
            return o(
              "AdsPlacementIneligibilityReason",
            ).createInstagramLeadGenReason(t.objective);
          if (
            (i === r("AdsAPIObjectives").PRODUCT_CATALOG_SALES &&
              (t.optimizationGoal === r("AdsAPIOptimizationGoals").REPLIES ||
                t.optimizationGoal ===
                  r("AdsAPIOptimizationGoals").CONVERSATIONS)) ||
            (t.optimizationGoal ===
              r("AdsAPIOptimizationGoals").INCREMENTAL_OFFSITE_CONVERSIONS &&
              i !== r("AdsAPIObjectives").CONVERSIONS)
          )
            return o(
              "AdsPlacementIneligibilityReason",
            ).createOptimizationGoalReason();
          if (r("AdsAppUrlUtils").isInstantGameURL(t.objectStoreURL))
            return o(
              "AdsPlacementIneligibilityReason",
            ).createInstantGameReason();
          var f = m(t);
          if (f != null) return f;
          var g = r("AdsAccountUtils").hasCapabilityFromList(
            t.capabilities,
            "CAN_USE_MARKETPLACE_DESKTOP",
          );
          if (
            t.spec &&
            !o("AdsPlacementAPISpecReaderUtils").isActiveDevicePlatform(
              t.spec,
              r("AdsAPIDevicePlatform").MOBILE,
            ) &&
            o("AdsPlacementAPISpecReaderUtils").isActiveDevicePlatform(
              t.spec,
              r("AdsAPIDevicePlatform").DESKTOP,
            ) &&
            !g
          )
            return o(
              "AdsPlacementIneligibilityReason",
            ).createDevicePlatformReason(r("AdsAPIDevicePlatform").DESKTOP);
          var h = o(
            "AdsReachFrequencyPlacementUtils",
          ).getReachFrequencyDisabledReason(
            "facebook/marketplace",
            babelHelpers.extends({}, t, { objective: i }),
          );
          return h !== null
            ? h
            : o(
                  "AdsVideoBuyingStoreUtils",
                ).checkIfPlacementPositionValidForBuyingOption(
                  babelHelpers.extends({}, t, { objective: i }),
                  "marketplace",
                )
              ? o(
                  "AdsVideoBuyingStoreUtils",
                ).checkIfDevicePlatformValidForBuyingOption(
                  babelHelpers.extends({}, t, { objective: i }),
                )
                ? t.objective === r("AdsAPIObjectives").APP_INSTALLS &&
                  t.promotedObjectType ===
                    r("AdsPromotedObjectTypes").CANVAS_APP
                  ? o("AdsPlacementIneligibilityReason").createCanvasAppReason()
                  : null
                : o(
                    "AdsPlacementIneligibilityReason",
                  ).createDevicePlatformReason(
                    r("AdsAPIDevicePlatform").DESKTOP,
                  )
              : o(
                  "AdsPlacementIneligibilityReason",
                ).createOptimizationGoalReason();
        },
        isActive: function (t) {
          return r("adsPlacementAPISpecReaderIsActiveFacebookPosition")(
            t,
            "marketplace",
          );
        },
        getPreviews: function (t) {
          var e = [],
            n = o("AdsPlacementAPISpecReaderUtils").isActiveDevicePlatform(
              t.spec,
              r("AdsAPIDevicePlatform").MOBILE,
            ),
            a = o("AdsPlacementAPISpecReaderUtils").isActiveDevicePlatform(
              t.spec,
              r("AdsAPIDevicePlatform").DESKTOP,
            ),
            i = r("AdsAccountUtils").hasCapabilityFromList(
              t.capabilities,
              "CAN_USE_MARKETPLACE_DESKTOP",
            );
          return (
            n && e.push("previews/marketplace_mobile"),
            t.optimizationGoal !== r("AdsAPIOptimizationGoals").QUALITY_CALL &&
              e.push("previews/marketplace_mobile_pdp"),
            a &&
              i &&
              (e.push("previews/marketplace_desktop"),
              e.push("previews/marketplace_desktop_pdp")),
            r("immutable").OrderedSet(e)
          );
        },
        getDefaultPreview: function (t) {
          if (
            o("AdsPlacementAPISpecReaderUtils").isActiveDevicePlatform(
              t.spec,
              r("AdsAPIDevicePlatform").MOBILE,
            )
          )
            return "previews/marketplace_mobile";
          if (
            o("AdsPlacementAPISpecReaderUtils").isActiveDevicePlatform(
              t.spec,
              r("AdsAPIDevicePlatform").DESKTOP,
            ) &&
            r("AdsAccountUtils").hasCapabilityFromList(
              t.capabilities,
              "CAN_USE_MARKETPLACE_DESKTOP",
            )
          )
            return "previews/marketplace_desktop";
        },
        adsetValidators: [r("AdsCampaignMarketplacePositionValidator")],
        adsetReducer: function (t, n) {
          var e = n.action;
          switch (e.type) {
            case o("AdsUEditorCampaignPlacementSetActionFlux").actionType:
              return e.removeGroups.includes("facebook/marketplace")
                ? o("AdsMutators").mutateEach(t, e.campaignIDs, function (t) {
                    return o(
                      "AdsPlacementAPISpecWriterUtils",
                    ).removeGroupAnyway(
                      t,
                      "facebook/marketplace",
                      e.eligibilityInformation,
                      r("AdsAPITargetFields").FACEBOOK_POSITIONS,
                      "facebook",
                    );
                  })
                : e.addGroups.includes("facebook/marketplace")
                  ? o("AdsMutators").mutateEach(t, e.campaignIDs, function (t) {
                      return o("AdsPlacementAPISpecWriterUtils").addGroup(
                        t,
                        "facebook/marketplace",
                        e.eligibilityInformation,
                        r("AdsAPITargetFields").FACEBOOK_POSITIONS,
                        "facebook",
                      );
                    })
                  : t;
            case o("AdsCampaignPlacementAddDataActionFlux").actionType:
              return o("AdsMutators").mutateEach(t, e.ids, function (t) {
                return o("AdsPlacementAPISpecWriterUtils").addGroup(
                  t,
                  e.pluginKey,
                  e.eligibilityInformation,
                  r("AdsAPITargetFields").FACEBOOK_POSITIONS,
                  "facebook",
                );
              });
            case o("AdsUEditorCampaignPlacementRemoveActionFlux").actionType:
              return o("AdsMutators").mutateEach(
                t,
                e.campaignIDs,
                function (t) {
                  return o("AdsPlacementAPISpecWriterUtils").removeGroup(
                    t,
                    e.pluginKey,
                    e.eligibilityInformation,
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
      _ = p;
    l.default = _;
  },
  226,
);
