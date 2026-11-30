__d(
  "AdsUEditorPromotedObjectSetWebsiteAndInStoreOptimizationFieldsReducerPlugin",
  [
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsCampaignDraftFragmentStore",
    "AdsCampaignRecordAccessors",
    "AdsMutators",
    "AdsOmniSteerUtils",
    "AdsPromotedObjectTypes",
    "AdsUEditorCampaignGroupAdObjectsUtils",
    "AdsUEditorCampaignPromotedObjectOmnichannelOptimizationFieldsReducerPluginUtils",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectWebsiteAndInStorePromotedObjectTypeDataActionFlux",
    "AdsUEditorCampaignSelectors",
    "AdsUEditorPromotedObjectSetWebsiteAndInStoreOptimizationFieldsDataActionFlux",
    "adsUEditorAccountSelector",
    "gkx",
    "immutable",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
      reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
        {
          account: r("adsUEditorAccountSelector"),
          campaignGroupMap: o(
            "AdsUEditorCampaignSelectors",
          ).adObjectsList.mapTransform(
            o("AdsUEditorCampaignGroupAdObjectsUtils").getCampaignGroup,
          ),
          eligibilityInformation: o("AdsUEditorCampaignSelectors")
            .eligibilityInformationSelector,
        },
        function (e, t, n) {
          var a = n.account,
            i = n.campaignGroupMap,
            l = n.eligibilityInformation,
            c = t.pixelData,
            d = t.offlineData;
          return o("AdsMutators").mutateEach(e, t.campaignIDs, function (e, t) {
            var n,
              o = r("nullthrows")(i.get(t)),
              m =
                e == null || (n = e.promoted_object) == null
                  ? void 0
                  : n.full_funnel_objective;
            return o.is_full_funnel === !0 &&
              m != null &&
              m !== r("AdsAPIObjectives").OUTCOME_SALES
              ? e
              : u(s(e, o, a, l, d, c), t);
          });
        },
        [
          o(
            "AdsUEditorCampaignSelectWebsiteAndInStorePromotedObjectTypeDataActionFlux",
          ).actionType,
          o(
            "AdsUEditorPromotedObjectSetWebsiteAndInStoreOptimizationFieldsDataActionFlux",
          ).actionType,
        ],
      ),
    };
    function s(e, t, n, a, i, l) {
      return o("AdsMutators").chain(function (e) {
        return o(
          "AdsUEditorCampaignPromotedObjectOmnichannelOptimizationFieldsReducerPluginUtils",
        ).setPromotedObjectForOmniConversionOptimization(
          e,
          t,
          n,
          a,
          r("AdsPromotedObjectTypes").WEBSITE_AND_IN_STORE,
          l == null ? void 0 : l.pixel_id,
          i == null ? void 0 : i.offline_conversion_data_set_id,
        );
      })(e);
    }
    function u(e, t) {
      if (
        o("AdsOmniSteerUtils").getDefaultSteer() !==
          o("AdsOmniSteerUtils").OmniSteer.STEER_WEB ||
        e.optimization_goal !==
          r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS ||
        e.conversion_value_expression_spec != null ||
        !r("AdsCampaignDraftFragmentStore").isNew(t)
      )
        return e;
      var n = o("AdsOmniSteerUtils").getOmniSteerAdjustment(
          o("AdsOmniSteerUtils").OmniSteer.STEER_WEB,
          o("AdsOmniSteerUtils").getOmniAdvertiserCohort(),
        ),
        a = n.adjustment_sign,
        i = n.adjustment_weight,
        l = r(
          "AdsCampaignRecordAccessors",
        ).conversion_value_expression_spec.set(
          r("immutable").fromJS([
            {
              adjustment_sign: a,
              adjustment_weight: i,
              destination_type: "WEBSITE_IN_STORE",
            },
          ]),
          e,
        );
      return l.is_incremental_attribution_enabled === !0 && !r("gkx")("28005")
        ? r(
            "AdsCampaignRecordAccessors",
          ).is_incremental_attribution_enabled.set(!1, l)
        : l;
    }
    var c = e;
    l.default = c;
  },
  98,
);
