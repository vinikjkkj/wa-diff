__d(
  "AdsUEditorCampaignDeliveryChangeOmnichannelPixelObjectReducerPlugin",
  [
    "AdsAPIOmnichannelConversionEventType",
    "AdsCampaignRecordAccessors",
    "AdsDeliveryOmnichannelUtils",
    "AdsMutators",
    "AdsUEditorCampaignDeliveryChangeOmnichannelPixelObjectActionFlux",
    "AdsUEditorCampaignGroupsAreASASelectors",
    "AdsUEditorCampaignReducerUtils",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {
            isASACampaign: o("AdsUEditorCampaignGroupsAreASASelectors")
              .areSomeCampaignGroupsASASelector,
          },
          function (e, t, n) {
            var a = n.isASACampaign;
            return o("AdsMutators").mutateEach(e, t.campaignIDs, function (e) {
              var n,
                i,
                l = e;
              if (t.clear === !0)
                return (
                  a ||
                    (l = o(
                      "AdsDeliveryOmnichannelUtils",
                    ).setEventTypeForOmnichannelAppObject(l, null)),
                  (l = r(
                    "AdsCampaignRecordAccessors",
                  ).promoted_object.custom_attribution_source_ids.delete(l)),
                  r(
                    "AdsCampaignRecordAccessors",
                  ).promoted_object.omnichannel_object.pixel.set(
                    r("immutable").List(),
                    l,
                  )
                );
              var s = t.pixelData;
              if (s == null || (s == null ? void 0 : s.pixel_id) == null)
                return l;
              var u =
                  ((n = l.promoted_object) == null ||
                  (n = n.omnichannel_object) == null
                    ? void 0
                    : n.pixel) || r("immutable").List(),
                c = (i = u.get(0)) != null ? i : r("immutable").Map(),
                d = c.merge(r("immutable").Map(s));
              return (
                a &&
                  (d = d.set(
                    "custom_event_type",
                    r("AdsAPIOmnichannelConversionEventType").PURCHASE,
                  )),
                r(
                  "AdsCampaignRecordAccessors",
                ).promoted_object.omnichannel_object.pixel.set(
                  r("immutable").List([d]),
                  l,
                )
              );
            });
          },
          o("AdsUEditorCampaignDeliveryChangeOmnichannelPixelObjectActionFlux")
            .actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
