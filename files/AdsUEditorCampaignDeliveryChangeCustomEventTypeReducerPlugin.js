__d(
  "AdsUEditorCampaignDeliveryChangeCustomEventTypeReducerPlugin",
  [
    "AdsAPIBidStrategies",
    "AdsAppCustomConversionIdentityUtils",
    "AdsCampaignRecordAccessors",
    "AdsDeliveryOmnichannelUtils",
    "AdsMutators",
    "AdsPCAConsolidationUtils",
    "AdsSAInDAUtils",
    "AdsUEditorCampaignDeliveryChangeCustomEventTypeActionFlux",
    "AdsUEditorCampaignReducerUtils",
    "adsCampaignOfflineCustomConversion",
    "adsCampaignPixelCustomConversion",
    "gkx",
    "maybeReevaluateWAMOStatusForValueOptimization",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {},
          function (e, t) {
            return (
              r("maybeReevaluateWAMOStatusForValueOptimization")(
                e,
                t.campaignIDs,
                t.hostID,
              ),
              o("AdsMutators").mutateEach(e, t.campaignIDs, function (e) {
                var n,
                  a = e;
                ((a = o("AdsMutators").chain(
                  r(
                    "AdsCampaignRecordAccessors",
                  ).promoted_object.custom_event_type.set(t.customEventType),
                  r(
                    "AdsCampaignRecordAccessors",
                  ).promoted_object.custom_event_str.set(t.customEventStr),
                )(a)),
                  t.customConversionID == null &&
                    o(
                      "AdsAppCustomConversionIdentityUtils",
                    ).hasAppCustomConversionRecordTarget(e) &&
                    (a = r(
                      "AdsCampaignRecordAccessors",
                    ).promoted_object.custom_conversion_id.set(null, a)),
                  t.customEventType === "AD_IMPRESSION" &&
                    (a = o("AdsMutators").chain(
                      r("AdsCampaignRecordAccessors").bid_constraints
                        .roas_average_floor.delete,
                      r("AdsCampaignRecordAccessors").bid_strategy.set(
                        r("AdsAPIBidStrategies").LOWEST_COST_WITHOUT_CAP,
                      ),
                      r("AdsCampaignRecordAccessors").is_autobid.set(!0),
                    )(a)));
                var i = o("AdsSAInDAUtils").isGKEnableForSAInDA(),
                  l =
                    o("AdsPCAConsolidationUtils").isPCAVariation(e) &&
                    ((n = e.promoted_object) == null ? void 0 : n.variation) ===
                      "PRODUCT_SET_AND_OMNICHANNEL";
                if (
                  (i &&
                    l &&
                    (a = o(
                      "AdsDeliveryOmnichannelUtils",
                    ).setEventTypeForOmnichannelPixelAndAppObject(
                      a,
                      t.customEventType,
                    )),
                  r("gkx")("20768"))
                ) {
                  var s;
                  if (
                    (t.pixelID != null &&
                      ((s = e.promoted_object) == null
                        ? void 0
                        : s.omnichannel_object) != null &&
                      (a = o(
                        "AdsDeliveryOmnichannelUtils",
                      ).setOmnichannelPixelObjectFromCustomConversion(
                        a,
                        t.pixelID,
                        t.pixelRule,
                      )),
                    t.customConversionID !== void 0)
                  ) {
                    var u,
                      c,
                      d =
                        (u = e.promoted_object) == null
                          ? void 0
                          : u.custom_conversion_id;
                    ((a = r(
                      "AdsCampaignRecordAccessors",
                    ).promoted_object.custom_conversion_id.set(
                      t.customConversionID,
                    )(a)),
                      (a =
                        t.customConversionID != null
                          ? o(
                              "adsCampaignPixelCustomConversion",
                            ).setPixelCustomConversionID(t.customConversionID)(
                              a,
                            )
                          : o(
                              "adsCampaignPixelCustomConversion",
                            ).deletePixelCustomConversionID(a)),
                      ((c = t.customConversionID) != null ? c : null) !==
                        (d != null ? d : null) &&
                        (a = o(
                          "adsCampaignOfflineCustomConversion",
                        ).deleteOfflineCustomConversionID(a)));
                  }
                  if (t.offlineCustomConversionID != null) {
                    var m,
                      p =
                        (m = e.promoted_object) == null ||
                        (m = m.omnichannel_object) == null ||
                        (m = m.offline) == null ||
                        (m = m.get(0)) == null
                          ? void 0
                          : m.get("offline_conversion_data_set_id");
                    typeof p == "string" &&
                      p !== "" &&
                      (a = o(
                        "AdsDeliveryOmnichannelUtils",
                      ).setOfflineObjectForOmnichannelObject(a, p));
                  }
                  t.offlineCustomConversionID !== void 0 &&
                    (a =
                      t.offlineCustomConversionID != null
                        ? o(
                            "adsCampaignOfflineCustomConversion",
                          ).setOfflineCustomConversionID(
                            t.offlineCustomConversionID,
                          )(a)
                        : o(
                            "adsCampaignOfflineCustomConversion",
                          ).deleteOfflineCustomConversionID(a));
                }
                return a;
              })
            );
          },
          o("AdsUEditorCampaignDeliveryChangeCustomEventTypeActionFlux")
            .actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
