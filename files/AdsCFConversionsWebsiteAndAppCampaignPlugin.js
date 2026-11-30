__d(
  "AdsCFConversionsWebsiteAndAppCampaignPlugin",
  [
    "AdsALCustomEvent",
    "AdsAPIObjectives",
    "AdsCFCampaignUtils",
    "AdsCFConversionsCampaignPlugin",
    "AdsCFCriticalDependenciesResolvedActionFlux",
    "AdsCFDefaultCampaignPlugin",
    "AdsCFWebsiteAndAppPromotedObjectUtils",
    "AdsCampaignRecordAccessors",
    "AdsDataAtom",
    "AdsMutators",
    "AdsPromotedObjectTypes",
    "AdsSelectorUtils",
    "AdsTargetingAccountControlInfoUtils",
    "AdsTargetingPGDIndividualSettingUtils",
    "SignalsWebAppMCMEConversionsDataLoadedActionFlux",
    "UsabilityFlow63Utils",
    "immutable",
    "maybeApplyConversionLocations",
    "promiseDone",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = r("requireDeferred")(
        "adsSignalsDefaultWebAppMCMEConversionSelector",
      ).__setRef("AdsCFConversionsWebsiteAndAppCampaignPlugin");
    function c() {
      var t = u.getModuleIfRequired();
      return t == null
        ? (r("promiseDone")(u.load()), null)
        : ((s || (s = r("AdsDataAtom"))).waitFor(
            (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens([t]),
          ),
          t());
    }
    var d = babelHelpers.extends(
        {},
        r("AdsCFDefaultCampaignPlugin"),
        r("AdsCFConversionsCampaignPlugin"),
        {
          type: "campaign",
          key: "conversions-website-and-app",
          pivots: {
            objective: r("AdsAPIObjectives").CONVERSIONS,
            promotedObjectType: r("AdsPromotedObjectTypes").WEB_AND_APP,
          },
          getAsyncDefaultSpecGenerationActions: function () {
            var e = r(
                "AdsCFConversionsCampaignPlugin",
              ).getAsyncDefaultSpecGenerationActions(),
              t = new Set(e);
            return (
              o(
                "UsabilityFlow63Utils",
              ).is3COConversionEventDefaultingEnabled() &&
                (t.add(
                  o("SignalsWebAppMCMEConversionsDataLoadedActionFlux")
                    .actionType,
                ),
                t.add(
                  o("AdsCFCriticalDependenciesResolvedActionFlux").actionType,
                )),
              t
            );
          },
          mergeDependenciesToCampaign: function (t, n) {
            var e = r(
              "AdsCFConversionsCampaignPlugin",
            ).mergeDependenciesToCampaign(t, n);
            e = o(
              "maybeApplyConversionLocations",
            ).maybeApplyConversionLocations(
              e,
              r("AdsPromotedObjectTypes").WEB_AND_APP,
            );
            var a = c();
            return o("AdsMutators").chain(
              r("AdsCampaignRecordAccessors").destination_type.delete,
              r("AdsCampaignRecordAccessors").promoted_object.delete,
              r(
                "AdsCampaignRecordAccessors",
              ).promoted_object.omnichannel_object.pixel.set(
                o(
                  "AdsCFWebsiteAndAppPromotedObjectUtils",
                ).buildOmnichannelPixelList(
                  {
                    customEventType: n.customEventType,
                    pixelID: n.pixelID,
                    pixelRule: n.pixelRule,
                  },
                  a,
                ),
              ),
              function (e) {
                var t;
                return a == null ||
                  !o(
                    "UsabilityFlow63Utils",
                  ).is3COConversionEventDefaultingEnabled()
                  ? e
                  : (o("AdsALCustomEvent").AdsALCustomEventLogger.log(
                      "destination_conversion_event_default_applied",
                      {
                        string:
                          ((t = {}), (t.objective = String(n.objective)), t),
                      },
                    ),
                    o("AdsMutators").chain(
                      r(
                        "AdsCampaignRecordAccessors",
                      ).promoted_object.omnichannel_object.app.set(
                        r("immutable").List([
                          o(
                            "AdsCFWebsiteAndAppPromotedObjectUtils",
                          ).buildMCMEAppObject(a),
                        ]),
                      ),
                      r(
                        "AdsCampaignRecordAccessors",
                      ).promoted_object.mcme_conversion_id.set(a.conversion.id),
                      r(
                        "AdsCampaignRecordAccessors",
                      ).promoted_object.value_semantic_type.set(null),
                    )(e));
              },
              function (e) {
                return o(
                  "AdsCFCampaignUtils",
                ).maybeApplyAdvantageAudienceCampaignMutations(
                  e,
                  n.regulatedCategories,
                  n.buyingType,
                );
              },
              function (e) {
                return o(
                  "AdsTargetingAccountControlInfoUtils",
                ).maybeApplyDefaultBusinessConstraints(
                  n.account,
                  e,
                  n == null ? void 0 : n.regulatedCategories,
                );
              },
              function (e) {
                return o(
                  "AdsTargetingPGDIndividualSettingUtils",
                ).maybeApplyTargetingAutomationIndividualSetting(
                  n.account,
                  e,
                  n.objective,
                  n.regulatedCategories,
                );
              },
            )(e);
          },
        },
      ),
      m = d;
    l.default = m;
  },
  98,
);
