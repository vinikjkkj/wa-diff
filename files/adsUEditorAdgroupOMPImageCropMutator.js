__d(
  "adsUEditorAdgroupOMPImageCropMutator",
  [
    "AdsAdgroupGenerativeAssetSpecMutators",
    "AdsAdgroupImageUtils",
    "AdsAdgroupRecordAccessors",
    "AdsAdgroupWebAndAppPACMutatorUtils",
    "AdsAssetFeedUtils",
    "AdsImageAspectRatioUtils",
    "AdsMixedFormatsConstants",
    "AdsODAXUtils",
    "AdsPlacementAssetCustomizationTypes",
    "AdsPlacementAssetEligibilityUtils",
    "AdsPlacementMediaRecommendationUtils",
    "AdsUEditorAdgroupImageMutators",
    "ApiDynamicCreativeOptimizationTypes",
    "adsGetEligiblePACSupportedPlacements",
    "adsPlacementAssetMutationCopyDefaultCustomizations",
    "gkx",
    "immutable",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, a) {
      var i = r("nullthrows")(n.get(e.id)),
        l = i.campaign,
        s = i.campaignGroup,
        u = i.specPlugin,
        c = r("nullthrows")(a.get(l.id)),
        d = r("nullthrows")(c.account),
        m = o("AdsODAXUtils").maybeTranslateObjective(
          c.objective,
          c.promotedObjectType,
          c.optimizationGoal,
        ),
        p = o("AdsMixedFormatsConstants").ALLOWED_OBJECTIVES.includes(m),
        _ = r("immutable").Set(
          a
            ? r("adsGetEligiblePACSupportedPlacements")(
                e,
                c,
                o("AdsPlacementAssetCustomizationTypes")
                  .AdsPlacementCustomizationMediaFormatImage,
                !1,
              )
            : [],
        ),
        f = _.groupBy(function (e) {
          return o(
            "AdsPlacementMediaRecommendationUtils",
          ).getRecommendedAspectRatioTypeFromPlacement(e);
        }),
        g = o(
          "AdsPlacementAssetEligibilityUtils",
        ).isEligibleForPlacementAssetCustomizationPhase2(l, e, c),
        h = e;
      if (f.size === 1) {
        var y,
          C = (y = f.keySeq().first()) != null ? y : "ORIGINAL",
          b = t.get(C);
        if (b == null) return h;
        var v = b.crops,
          S = b.hash,
          R = b.thumbHeight,
          L = b.thumbnailURL,
          E = b.thumbWidth,
          k = b.url;
        h = o("AdsUEditorAdgroupImageMutators").setImage(
          d,
          S,
          k,
          null,
          L,
          R,
          E,
          e,
          u,
          null,
          v,
          l.destination_type,
        );
      } else if (g) {
        var I = r("gkx")("24239"),
          T = o("AdsAdgroupImageUtils").getImageHash(e),
          D = o("AdsAdgroupImageUtils").getImageURL(e),
          x = T
            ? function (e) {
                var t = e.hash;
                return t === T;
              }
            : function (e) {
                var t = e.url;
                return t === D;
              };
        o("AdsAssetFeedUtils").isDLOAdgroupFromRecord(e) &&
          (h = o("AdsAssetFeedUtils").setOptimizationType(
            h,
            r("ApiDynamicCreativeOptimizationTypes").LOCALIZED_PLACEMENTS,
          ));
        var $ = I
          ? t
          : t.filter(function (e) {
              var t = e.height,
                n = e.url,
                r = e.width;
              return (
                !o("AdsImageAspectRatioUtils").isImageUsingOriginalCrops(
                  { url: n, width: r, height: t },
                  e.crops,
                ) || !x(e)
              );
            });
        ($.forEach(function (e, t) {
          var n = e.crops,
            a = e.hash,
            i = e.url,
            c = f.get(t, r("immutable").Set()).toList(),
            m =
              o("AdsAssetFeedUtils").isLocalizedPlacementsAdgroupFromRecord(h);
          c.isEmpty() ||
            ((h = o(
              "AdsUEditorAdgroupImageMutators",
            ).addPlacementCustomizationImage({
              adgroup: h,
              adAccount: d,
              sourceReducer: "MULTI_CUSTOMIZATION_IMAGE",
              campaign: l,
              specPlugin: u,
              imageHash: a,
              imageURL: i,
              crops: n,
              placementList: c,
            })),
            m ||
              ((h = r("adsPlacementAssetMutationCopyDefaultCustomizations")(
                d,
                h,
                u,
                c,
              )),
              (h = o(
                "AdsAdgroupWebAndAppPACMutatorUtils",
              ).addOmniChannelLinkSpecForPACMutator(s, l, u, h))));
        }),
          p &&
            o("AdsAssetFeedUtils").hasPlacementCustomizationFromRecord(h) &&
            !o("AdsAssetFeedUtils").hasPlacementCustomizationAutomaticFormat(
              h,
            ) &&
            (h = r(
              "AdsAdgroupRecordAccessors",
            ).creative.asset_feed_spec.ad_formats.set(
              r("immutable").List.of("AUTOMATIC_FORMAT"),
              h,
            )),
          (h = o(
            "AdsAdgroupGenerativeAssetSpecMutators",
          ).mayDeleteGenAIAssetSpecIfBaseAssetChanged(e, h)));
      }
      return h;
    }
    l.default = e;
  },
  98,
);
