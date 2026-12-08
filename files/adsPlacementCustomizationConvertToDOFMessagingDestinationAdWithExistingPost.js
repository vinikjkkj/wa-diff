__d(
  "adsPlacementCustomizationConvertToDOFMessagingDestinationAdWithExistingPost",
  [
    "AdsAPIAdgroupRecordUtils",
    "AdsAdgroupRecordAccessors",
    "AdsAssetFeedUtils",
    "AdsMutators",
    "AdsPWMPlacement",
    "ApiDynamicCreativeOptimizationTypes",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n,
        a = e.creative;
      if (
        a == null ||
        !o("AdsAPIAdgroupRecordUtils").isExistingPostAd(e) ||
        !o("AdsAssetFeedUtils").isClickToMultiDestAds(e)
      )
        return e;
      var l = function (t) {
          var e;
          return (e = t.creative) == null ||
            (e = e.asset_feed_spec) == null ||
            (e = e.additional_data) == null
            ? void 0
            : e.page_welcome_message;
        },
        s = r("justknobx")._("4588")
          ? o("AdsPWMPlacement").readPlacementChecked(i.id, 1, e, l, [
              "assetFeed",
            ])
          : l(e);
      return o("AdsMutators").chain(
        r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.delete,
        r(
          "AdsAdgroupRecordAccessors",
        ).creative.asset_feed_spec.additional_data.set(
          a == null || (t = a.asset_feed_spec) == null
            ? void 0
            : t.additional_data,
        ),
        function (e) {
          var t = function (t) {
            return r(
              "AdsAdgroupRecordAccessors",
            ).creative.asset_feed_spec.additional_data.page_welcome_message.delete(
              t,
            );
          };
          return r("justknobx")._("4588")
            ? o("AdsPWMPlacement").writePlacementChecked(
                i.id,
                2,
                e,
                t,
                !1,
                "assetFeed",
              )
            : t(e);
        },
        function (e) {
          var t = function (t) {
            return r(
              "AdsAdgroupRecordAccessors",
            ).creative.page_welcome_message.set(s, t);
          };
          return r("justknobx")._("4588")
            ? o("AdsPWMPlacement").writePlacementChecked(
                i.id,
                3,
                e,
                t,
                s,
                "creative",
              )
            : t(e);
        },
        r(
          "AdsAdgroupRecordAccessors",
        ).creative.asset_feed_spec.call_to_actions.set(
          a == null || (n = a.asset_feed_spec) == null
            ? void 0
            : n.call_to_actions,
        ),
        r(
          "AdsAdgroupRecordAccessors",
        ).creative.asset_feed_spec.optimization_type.set(
          r("ApiDynamicCreativeOptimizationTypes").DOF_MESSAGING_DESTINATION,
        ),
      )(e);
    }
    l.default = e;
  },
  98,
);
