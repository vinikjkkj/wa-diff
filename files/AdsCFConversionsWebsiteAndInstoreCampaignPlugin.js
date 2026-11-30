__d(
  "AdsCFConversionsWebsiteAndInstoreCampaignPlugin",
  [
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsAccountStore",
    "AdsCFConversionsCampaignPlugin",
    "AdsCFDefaultCampaignPlugin",
    "AdsCampaignOptimizationPluginResolver",
    "AdsCampaignRecordAccessors",
    "AdsMutators",
    "AdsODAXUtils",
    "AdsOptimizationMutationUtils",
    "AdsPromotedObjectTypes",
    "AdsUEditorCampaignAdObjectsUtils",
    "adsCFCampaignGroupRecordSelector",
    "immutable",
    "maybeApplyConversionLocations",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = babelHelpers.extends(
        {},
        r("AdsCFDefaultCampaignPlugin"),
        r("AdsCFConversionsCampaignPlugin"),
        {
          type: "campaign",
          key: "conversions-website-and-instore",
          pivots: {
            objective: r("AdsAPIObjectives").CONVERSIONS,
            promotedObjectType: r("AdsPromotedObjectTypes")
              .WEBSITE_AND_IN_STORE,
          },
          mergeDependenciesToCampaign: function (t, n) {
            var e,
              a,
              i = r(
                "AdsCFConversionsCampaignPlugin",
              ).mergeDependenciesToCampaign(t, n),
              l = r("adsCFCampaignGroupRecordSelector")(),
              s = r("AdsAccountStore").getSelectedAccount().getValue();
            i = o(
              "maybeApplyConversionLocations",
            ).maybeApplyConversionLocations(
              i,
              r("AdsPromotedObjectTypes").WEBSITE_AND_IN_STORE,
            );
            var u = (e = r("immutable"))
                .Map()
                .set("offline_conversion_data_set_id", "")
                .set("custom_event_type", "PURCHASE"),
              c = e
                .Map()
                .set("pixel_id", "")
                .set("custom_event_type", "PURCHASE"),
              d = {
                campaign: i,
                campaignGroup: l,
                hasBackingApplication: !1,
                prefilledOptimizationGoal: r("AdsAPIOptimizationGoals")
                  .OFFSITE_CONVERSIONS,
                promotedObjectType: r("AdsPromotedObjectTypes")
                  .WEBSITE_AND_IN_STORE,
              },
              m = o("AdsODAXUtils").maybeTranslateObjective(
                l.objective,
                o("AdsUEditorCampaignAdObjectsUtils").getPromotedObjectType({
                  campaign: i,
                  campaignGroup: l,
                }),
                r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS,
              ),
              p = r("AdsCampaignOptimizationPluginResolver").resolve({
                objective: m,
                promotedObjectType: r("AdsPromotedObjectTypes")
                  .WEBSITE_AND_IN_STORE,
              });
            return o("AdsMutators").chain(
              (a = r("AdsCampaignRecordAccessors")).targeting.user_os.delete,
              a.targeting.user_device.delete,
              a.targeting.is_whatsapp_destination_ad.delete,
              a.targeting.app_install_state.delete,
              a.destination_type.delete,
              a.promoted_object.delete,
              a.is_dynamic_creative.delete,
              a.is_dynamic_creative_optimization.delete,
              a.promoted_object.omnichannel_object.pixel.set(e.List([c])),
              a.promoted_object.omnichannel_object.offline.set(e.List([u])),
              a.optimization_goal.set(
                r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS,
              ),
              function (e) {
                return o(
                  "AdsOptimizationMutationUtils",
                ).resetOptimizationRelatedFields(s, e, p, m, d, void 0);
              },
            )(i);
          },
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
