__d(
  "AdsInteractiveCTAStickerSelector",
  [
    "AdsAdgroupRecordAccessors",
    "AdsInstagramStoryUnifiedCarouselUtils",
    "AdsInteractiveCTAStickerInteractiveComponentSelector",
    "AdsPlacementAssetCustomizationTypes",
    "AdsPreviewRenderSpecStaticSelectors",
    "AdsRegulatedCategory",
    "AdsUEditorCampaignInstagramSelectors",
    "AdsUEditorSelectors",
    "adsCreateSelector",
    "adsCreateStructuredSelector",
    "adsGetUniformValueSelector",
    "adsUEditorAnySelectedAdgroupsAreReminderAdgroupsSelector",
    "adsUEditorCampaignGroupSelectedRegulatedCategoriesSetSelector",
    "adsUEditorPlacementCustomizationDataSelector",
    "gkx",
    "immutable",
    "useAdsMessengerIsExistingPostSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new Set([
        o("AdsPlacementAssetCustomizationTypes").AdsAssetCustomizationGroups
          .INSTAGRAM_STORY,
      ]),
      u = (e = r("adsCreateSelector"))(
        [r("adsUEditorPlacementCustomizationDataSelector")],
        function (t) {
          return c(t);
        },
        { name: i.id + ".adsUEditorIsStoryMediaFullscreenAspectRatioSelector" },
      );
    function c(e) {
      var t = e.hasValueWithoutError() ? e.getValue() : null;
      if (t == null) return !1;
      var n = t.derivedValues,
        r = n.mediaAssets,
        a = n.validAssetGroupsByMediaAssetLabel,
        i = a.findEntry(function (e) {
          return e.includes(
            o("AdsPlacementAssetCustomizationTypes").AdsAssetCustomizationGroups
              .INSTAGRAM_STORY,
          );
        });
      if (i != null) {
        var l = i[0],
          s = i[1],
          u = r.get(l);
        if (u != null) {
          if (u.format === "image") {
            if (
              (u == null ? void 0 : u.crops) != null &&
              (u == null ? void 0 : u.crops["90x160"]) != null
            )
              return !0;
            var c = u.width,
              d = u.height;
            if (
              o(
                "AdsInstagramStoryUnifiedCarouselUtils",
              ).isFullscreenMediaAspectRatio(c, d)
            )
              return !0;
          } else if (u.format === "video") {
            var m = u.video.width,
              p = u.video.height;
            if (
              o(
                "AdsInstagramStoryUnifiedCarouselUtils",
              ).isFullscreenMediaAspectRatio(m, p)
            )
              return !0;
          }
        }
      }
      return !1;
    }
    var d = e(
      [
        o("adsUEditorCampaignGroupSelectedRegulatedCategoriesSetSelector")
          .adsUEditorCampaignGroupSelectedRegulatedCategoriesSetSelector,
      ],
      function (t) {
        return m(t);
      },
      { name: i.id + ".adsUEditorIsSpecialAdSelector" },
    );
    function m(e) {
      return (
        e.filter(function (e) {
          return e !== r("AdsRegulatedCategory").NONE;
        }).length > 0
      );
    }
    var p = e(
      [
        o("AdsPreviewRenderSpecStaticSelectors").selectCTA,
        r("adsGetUniformValueSelector")(
          o("AdsUEditorSelectors").adgroup.bulkByAccessor(
            r("AdsAdgroupRecordAccessors").creative.asset_feed_spec
              .call_to_action_types.get,
          ),
        ),
      ],
      function (t, n) {
        return _(t, n);
      },
      { name: i.id + ".adsUEditorCTATypeSelector" },
    );
    function _(e, t) {
      if (e != null) return e;
      if (t != null && r("immutable").List.isList(t)) {
        var n = t.get(0);
        return n == null ? void 0 : n.toString();
      }
      return null;
    }
    var f = e(
      [
        o("AdsUEditorCampaignInstagramSelectors")
          .someHaveInstagramStoryPlacement,
        d,
        p,
        r("adsUEditorAnySelectedAdgroupsAreReminderAdgroupsSelector"),
      ],
      function (t, n, r, o) {
        return h(t, n, r, o);
      },
      { name: i.id + ".adsUEditorIGStoryCTAStickerPreviewEligibleSelector" },
    );
    function g() {
      var e = r("gkx")("21491") || r("gkx")("18533");
      return e;
    }
    function h(e, t, n, r) {
      return e && g() && n != null && !r;
    }
    var y = e(
      [
        f,
        u,
        o("useAdsMessengerIsExistingPostSelector")
          .adsUEditorUseExistingPostSelector,
      ],
      function (t, n, r) {
        return C(t, n, r);
      },
      {
        name:
          i.id +
          ".adsUEditorIGStoryCTAStickerLocationCustomizationEligibleSelector",
      },
    );
    function C(e, t, n) {
      return e && t && !n;
    }
    var b = e(
        [
          f,
          o("useAdsMessengerIsExistingPostSelector")
            .adsUEditorUseExistingPostSelector,
          u,
        ],
        function (t, n, o) {
          return r("gkx")("13580") && t && !n && o;
        },
        {
          name:
            i.id +
            ".adsUEditorIGStoryCTAStickerStyleCustomizationEligibleSelector",
        },
      ),
      v = e(
        [
          f,
          o("useAdsMessengerIsExistingPostSelector")
            .adsUEditorUseExistingPostSelector,
          u,
        ],
        function (t, n, o) {
          return r("gkx")("13580") && t && !n && o;
        },
        {
          name:
            i.id +
            ".adsUEditorIGStoryCTAStickerSizeCustomizationEligibleSelector",
        },
      ),
      S = e(
        [y, b, v],
        function (t, n, r) {
          return t || (n && r);
        },
        { name: i.id + ".adsUEditorCTAStickerToolAvailableSelector" },
      ),
      R = r("adsCreateStructuredSelector")(
        {
          isCTAStickerToolAvailable: S,
          isEligibleForLocationCustomization: y,
          isEligibleForSizeCustomization: v,
          isEligibleForStyleCustomization: b,
          interactiveComponentCTASticker: r(
            "AdsInteractiveCTAStickerInteractiveComponentSelector",
          ),
          ctaType: p,
        },
        i.id + ".adsInteractiveCTAStickerSelector",
      );
    ((l.SUPPORTED_ASSET_GROUPS = s),
      (l.adsUEditorIsStoryMediaFullscreenAspectRatio = c),
      (l.adsUEditorIsSpecialAd = m),
      (l.adsUEditorCTAType = _),
      (l.adsUEditorIGStoryCTAStickerPreviewEligibleSelector = f),
      (l.adsUEditorIGStoryCTAStickerPreviewEligible = h),
      (l.adsUEditorIGStoryCTAStickerLocationCustomizationEligible = C),
      (l.adsInteractiveCTAStickerSelector = R));
  },
  98,
);
