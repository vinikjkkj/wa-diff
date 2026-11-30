__d(
  "AdsUEditorCampaignPromotedObjectDeletePlacePageSetIDReducerPlugin",
  [
    "AdsBulkValueUtils",
    "AdsCampaignRecordAccessors",
    "AdsFrequencyControlSpecsCacheProvider",
    "AdsFrequencyControlSpecsStateKey",
    "AdsMutators",
    "AdsNewLocationTargetingEditorGeoLocationsCacheProvider",
    "AdsNewLocationTargetingEditorStateKey",
    "AdsOfflineConversionTargetingUtils",
    "AdsUEditorCampaignPromotedObjectDeletePlacePageSetIDDataActionFlux",
    "AdsUEditorCampaignReducerUtils",
    "AdsWhatsAppFeatureGating",
    "CTXLeadDefinitionPageChangeMutator",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {
            cachedGeoLocationsMap: r(
              "AdsNewLocationTargetingEditorGeoLocationsCacheProvider",
            ).toFluxSelector(),
            cachedFrequencyControlSpecsMap: r(
              "AdsFrequencyControlSpecsCacheProvider",
            ).toFluxSelector(),
          },
          function (e, t, n) {
            var a = t.account,
              i = t.campaignIDs,
              l = t.pageID,
              s = n.cachedFrequencyControlSpecsMap,
              u = n.cachedGeoLocationsMap,
              c = u.get(
                new (r("AdsNewLocationTargetingEditorStateKey"))({
                  bulkCampaignID: o("AdsBulkValueUtils").aggregate(i),
                  pageID: l,
                }),
              ),
              d = s.get(
                new (r("AdsFrequencyControlSpecsStateKey"))({
                  bulkCampaignID: o("AdsBulkValueUtils").aggregate(i),
                  pageID: l,
                }),
              );
            return o("AdsMutators").mutateEach(e, i, function (e) {
              var t = r(
                  "AdsCampaignRecordAccessors",
                ).promoted_object.page_id.get(e),
                n = o("AdsMutators").chain(
                  o(
                    "CTXLeadDefinitionPageChangeMutator",
                  ).getLeadDefinitionPageChangeMutator(l),
                  r("AdsCampaignRecordAccessors").targeting.place_page_set_ids
                    .delete,
                  r("AdsCampaignRecordAccessors").promoted_object
                    .place_page_set_id.delete,
                  function (e) {
                    return r(
                      "AdsCampaignRecordAccessors",
                    ).promoted_object.page_id.set(l, e);
                  },
                )(e);
              return (
                t !== l &&
                  (r(
                    "AdsCampaignRecordAccessors",
                  ).promoted_object.page_whatsapp_number_id.get(n) != null ||
                    r(
                      "AdsCampaignRecordAccessors",
                    ).promoted_object.whats_app_business_phone_number_id.get(
                      n,
                    ) != null) &&
                  o("AdsWhatsAppFeatureGating").shouldClearPWANOnPageSwitch() &&
                  (n = o("AdsMutators").chain(
                    r("AdsCampaignRecordAccessors").promoted_object
                      .page_whatsapp_number_id.delete,
                    r("AdsCampaignRecordAccessors").promoted_object
                      .whats_app_business_phone_number_id.delete,
                  )(n)),
                d != null &&
                  (n = r(
                    "AdsCampaignRecordAccessors",
                  ).frequency_control_specs.set(d, n)),
                c != null
                  ? r("AdsCampaignRecordAccessors").targeting.geo_locations.set(
                      c,
                      n,
                    )
                  : o(
                      "AdsOfflineConversionTargetingUtils",
                    ).setDefaultGeoTargeting(n, a)
              );
            });
          },
          o(
            "AdsUEditorCampaignPromotedObjectDeletePlacePageSetIDDataActionFlux",
          ).actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
