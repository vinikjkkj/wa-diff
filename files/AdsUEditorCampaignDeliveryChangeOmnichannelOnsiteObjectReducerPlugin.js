__d(
  "AdsUEditorCampaignDeliveryChangeOmnichannelOnsiteObjectReducerPlugin",
  [
    "AdsDeliveryOmnichannelUtils",
    "AdsMutators",
    "AdsUEditorCampaignDeliveryChangeOmnichannelOnsiteObjectActionFlux",
    "AdsUEditorCampaignReducerUtils",
    "adsUEditorAccountSelector",
    "adsUEditorEligibleForNoCMSSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          { account: r("adsUEditorAccountSelector") },
          function (e, t) {
            var n = t.campaignIDs,
              r = t.commerceMerchantSettingsID,
              a = t.defaultConversionEvent,
              i = t.pixelList;
            return o("AdsMutators").mutateEach(e, n, function (e) {
              var t = e;
              return (
                (!o("adsUEditorEligibleForNoCMSSelector").isEligibleForNoCMS({
                  logExposureForCMSRemoval: !1,
                }) ||
                  r != null) &&
                  (t = o(
                    "AdsDeliveryOmnichannelUtils",
                  ).setCommerceMerchantSettingsForOmnichannelObject(t, r)),
                a != null &&
                  (t = o(
                    "AdsDeliveryOmnichannelUtils",
                  ).setEventTypeForOmnichannelPixelAndAppObject(
                    t,
                    a.offsiteCustomEventType,
                  )),
                (t = o(
                  "AdsDeliveryOmnichannelUtils",
                ).setDefaultPixelForOmnichannelOnsitePixelObject(t, i)),
                t
              );
            });
          },
          o("AdsUEditorCampaignDeliveryChangeOmnichannelOnsiteObjectActionFlux")
            .actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
