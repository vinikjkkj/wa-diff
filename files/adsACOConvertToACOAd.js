__d(
  "adsACOConvertToACOAd",
  [
    "AdsAdgroupFormatTransformationMutators",
    "AdsAdgroupRecordAccessors",
    "AdsFlexibleFormatDAUtils",
    "AdsMutators",
    "AdsUEditorAdgroupDynamicLocalAdsUtils",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var a = o("AdsFlexibleFormatDAUtils").isReactiveControlCardVisibleForDA(
          e,
        ),
        i = [
          o("AdsAdgroupFormatTransformationMutators")
            .adsDACollectionAssetFeedSpecOptInMutator,
        ];
      i.push(
        r("AdsAdgroupRecordAccessors").creative.media_type.set("CAROUSEL"),
      );
      var l = [];
      return (
        !(t === "aPlusc" && a) &&
          (n == null ? void 0 : n.da_collection) !== !1 &&
          (l = i),
        o("AdsMutators").chain.apply(
          o("AdsMutators"),
          [
            r(
              "AdsAdgroupRecordAccessors",
            ).creative.object_story_spec.template_data.multi_share_end_card.set(
              !1,
            ),
            r("AdsAdgroupRecordAccessors").creative.object_story_spec
              .template_data.format_option.delete,
            r("AdsAdgroupRecordAccessors").creative.object_story_spec
              .template_data.force_single_link.delete,
            r("AdsAdgroupRecordAccessors").creative.object_story_spec
              .template_data.description.delete,
            r("AdsAdgroupRecordAccessors").creative.object_story_spec
              .template_data.image_overlay_spec.delete,
            function (e) {
              return e;
            },
            function (e) {
              return o(
                "AdsUEditorAdgroupDynamicLocalAdsUtils",
              ).isDynamicLocalAdgroup(e) && !r("gkx")("21409")
                ? o(
                    "AdsUEditorAdgroupDynamicLocalAdsUtils",
                  ).removeDynamicLocalAdFieldsWithoutPlaceData(e)
                : e;
            },
          ].concat(l, [
            function (e) {
              return o(
                "AdsAdgroupFormatTransformationMutators",
              ).adsAdgroupFormatTransformationDAOptInMutator(e, t, n);
            },
          ]),
        )(e)
      );
    }
    l.adsACOConvertToACOAd = e;
  },
  98,
);
