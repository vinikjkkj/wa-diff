__d(
  "adsUEditorPlacementCustomizationDataSelectors",
  [
    "AdsAdgroupRecordAccessors",
    "AdsCreationMediaConfigDataStore",
    "AdsImagePlacementAssetCustomizationSelectors",
    "AdsPlacementAssetCustomizationSelectors",
    "AdsPlacementAssetCustomizationTypes",
    "AdsPlacementAssetTargetingRuleUtils",
    "AdsPlacementCustomizationDataUtils",
    "AdsPlacementCustomizationMediaUtils",
    "AdsThreadsPACCarouselStoreUtils",
    "AdsUEditorPlacementCustomizationCarouselAssetSelectors",
    "AdsUEditorSelectors",
    "AdsVideoPlacementAssetSelectorSelectors",
    "ApiDynamicCreativeOptimizationTypes",
    "LoadObject",
    "PlacementAssetCustomizationTypes",
    "adsAdgroupCanvasEnabledSelector",
    "adsCarouselAssetsForStaticAdgroupWithPostSelector",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsCreateStructuredSelector",
    "adsCreateThunkSelector",
    "adsGetAssetGroupsFromPlacementCustomizationData",
    "adsGetUniformValueSelector",
    "adsImageAssetsForStaticAdgroupWithPostSelector",
    "adsUEditorAccountSelector",
    "adsUEditorAdgroupVideoAssetsForStaticAdgroupWithPostSelector",
    "adsUEditorPlacementCustomizationBodyAssetSelector",
    "adsUEditorPlacementCustomizationCTAAssetSelector",
    "adsUEditorPlacementCustomizationCanUseMixedFormatsSelector",
    "adsUEditorPlacementCustomizationDescriptionAssetSelector",
    "adsUEditorPlacementCustomizationHeadlineAssetSelector",
    "adsUEditorPlacementCustomizationImageAssetSelector",
    "adsUEditorPlacementCustomizationLanguageSelector",
    "adsUEditorPlacementCustomizationPlacementsByTargetingRuleSelector",
    "adsUEditorPlacementCustomizationTargetingRulesSelector",
    "adsUEditorPlacementCustomizationUrlAssetSelector",
    "adsUEditorPlacementCustomizationValidPlacementsByMediaSelector",
    "adsUEditorPlacementCustomizationVideoAssetSelector",
    "adsUEditorRegularAdgroupAdlabelSelector",
    "adsUEditorRegularAdgroupMediaSelector",
    "adsUEditorRegularAdgroupPlacementsSelector",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = (e = r("adsCreateStructuredSelector"))(
        {
          carousels: r("adsCarouselAssetsForStaticAdgroupWithPostSelector"),
          imagesLoadObject: r("adsImageAssetsForStaticAdgroupWithPostSelector"),
          videosLoadObject: r(
            "adsUEditorAdgroupVideoAssetsForStaticAdgroupWithPostSelector",
          ),
        },
        i.id + ".adgroupWithPostCreativesSelector",
      ),
      d = e(
        {
          bodies: r("adsUEditorPlacementCustomizationBodyAssetSelector"),
          carousels: o("AdsUEditorPlacementCustomizationCarouselAssetSelectors")
            .adsUEditorPlacementCustomizationCarouselAssetSelector,
          ctas: r("adsUEditorPlacementCustomizationCTAAssetSelector"),
          descriptions: r(
            "adsUEditorPlacementCustomizationDescriptionAssetSelector",
          ),
          headlines: r("adsUEditorPlacementCustomizationHeadlineAssetSelector"),
          imagesLoadObject: r(
            "adsUEditorPlacementCustomizationImageAssetSelector",
          ),
          urls: r("adsUEditorPlacementCustomizationUrlAssetSelector"),
          videosLoadObject: r(
            "adsUEditorPlacementCustomizationVideoAssetSelector",
          ),
        },
        i.id + ".assetFeedCreativesSelector",
      ),
      m = (s = r("adsCreateSelector"))(
        [
          o("AdsImagePlacementAssetCustomizationSelectors")
            .placementAssetSelectorImageAssetsSelector,
          o("AdsVideoPlacementAssetSelectorSelectors")
            .adsUEditorAdgroupVideosSelector,
        ],
        function (t, n) {
          var e = t.getValue();
          if (e != null)
            return e.get(
              o("AdsPlacementAssetCustomizationTypes").AdsPlacementAssetGroups
                .INSTAGRAM,
            );
          var r = n.getValue();
          return r != null ? r.instagramCustomizationVideo : null;
        },
        { name: i.id + ".regularAdgroupInstagramMediaSelector" },
      ),
      p = e(
        {
          media: s(
            [
              r("adsUEditorRegularAdgroupMediaSelector"),
              r(
                "adsUEditorPlacementCustomizationValidPlacementsByMediaSelector",
              ),
              r("adsUEditorRegularAdgroupAdlabelSelector"),
            ],
            function (t, n, o) {
              return t == null
                ? null
                : {
                    adlabel: o,
                    format: t.format,
                    isCustomized: !1,
                    validPlacements: n.get(o) || r("immutable").List(),
                    value: t,
                  };
            },
            { name: i.id + ".media" },
          ),
        },
        i.id + ".regularAdgroupCreativesSelector",
      ),
      _ = e(
        {
          media: s(
            [m],
            function (t) {
              return t == null
                ? null
                : {
                    adlabel: o("AdsPlacementAssetCustomizationTypes")
                      .AdsPlacementAssetGroups.INSTAGRAM,
                    format: t.format,
                    isCustomized: !1,
                    value: t,
                  };
            },
            { name: i.id + ".media" },
          ),
        },
        i.id + ".regularAdgroupInstagramCreativesSelector",
      ),
      f = r("adsCreateStoreSelector")(
        [r("AdsCreationMediaConfigDataStore")],
        function () {
          return o(
            "AdsThreadsPACCarouselStoreUtils",
          ).isThreadsPACCarouselMenuEnabled(
            r("AdsCreationMediaConfigDataStore").get("data").getValue(),
          );
        },
        { name: i.id + ".threadsPACCarouselEnabledSelector" },
      ),
      g = s(
        [
          p,
          _,
          r("adsUEditorPlacementCustomizationLanguageSelector"),
          r("adsUEditorRegularAdgroupPlacementsSelector"),
          o("AdsPlacementAssetCustomizationSelectors")
            .adsUEditorAdgroupPlacementAssetCustomizationTypeSelector,
          r("adsUEditorPlacementCustomizationCanUseMixedFormatsSelector"),
          r("adsAdgroupCanvasEnabledSelector"),
          r("adsUEditorAccountSelector"),
          f,
        ],
        function (t, n, a, l, s, u, c, d, m) {
          var e = t.media,
            p = s === o("PlacementAssetCustomizationTypes").PAC_PHASE_2;
          if (e == null)
            return r("LoadObject").withValue(null, { creatorModuleID: i.id });
          var _ = null,
            f = r("immutable").List([
              {
                isDefault: !0,
                assets: {
                  bodies: null,
                  description: null,
                  headline: null,
                  url: null,
                  media: e,
                },
                languages: _,
                placements: l,
              },
            ]),
            g = n.media;
          return (
            e.adlabel !==
              o("AdsPlacementAssetCustomizationTypes").AdsPlacementAssetGroups
                .INSTAGRAM &&
              g != null &&
              (f = f.push({
                isDefault:
                  s !== o("PlacementAssetCustomizationTypes").PAC_PHASE_1,
                assets: {
                  bodies: null,
                  description: null,
                  headline: null,
                  url: null,
                  media: g,
                },
                languages: _,
                placements: r("immutable").List([
                  { platform: "instagram", position: "stream" },
                ]),
              })),
            r("LoadObject").withValue(
              {
                customizationData: f,
                isPAC2Supported: p,
                primaryLanguage: a == null ? void 0 : a.primaryLanguage,
                optimizationType: null,
                derivedValues: {
                  assetGroups: r(
                    "adsGetAssetGroupsFromPlacementCustomizationData",
                  )(d, f, e.format, u, c, d.capabilities, m),
                  mediaAdlabelsForCustomizedPlacements: o(
                    "AdsPlacementCustomizationMediaUtils",
                  ).getMediaAssetAdlabelsForCustomizedPlacements(f),
                  mediaAssets: o(
                    "AdsPlacementCustomizationMediaUtils",
                  ).getMediaAssetValues(f),
                  validAssetGroupsByMediaAssetLabel: o(
                    "AdsPlacementCustomizationMediaUtils",
                  ).getValidAssetGroupsByMediaAsset(f),
                },
              },
              { creatorModuleID: i.id },
            )
          );
        },
        {
          name:
            i.id +
            ".adsUEditorRegularAdgroupPlacementCustomizationDataSelector",
        },
      );
    function h(e, t, n, a, l, s, u, c, d, m, p) {
      var _,
        f = n.bodies,
        g = n.carousels,
        h = n.ctas,
        y = n.descriptions,
        C = n.headlines,
        b = n.imagesLoadObject,
        v = n.urls,
        S = n.videosLoadObject;
      if (b.isLoading() || S.isLoading())
        return r("LoadObject").loading({ creatorModuleID: i.id });
      var R = b.hasValue() ? b.getValueEnforcing() : r("immutable").Map(),
        L = S.hasValue() ? S.getValueEnforcing() : r("immutable").Map(),
        E = R.concat(L).concat(g);
      if (t == null || E.isEmpty())
        return r("LoadObject").withValue(null, { creatorModuleID: i.id });
      var k = o(
          "AdsPlacementAssetTargetingRuleUtils",
        ).getDefaultRuleOrRuleWithMostPlacements(t),
        I = t.reduce(function (e, t) {
          var n = o(
            "AdsPlacementCustomizationDataUtils",
          ).getMediaAssetFromTargetingRule(t, E);
          if (n == null) return e;
          var i = k === t,
            s = {
              assets: {
                media: n,
                bodies: o(
                  "AdsPlacementCustomizationDataUtils",
                ).getAssetlistFromTargetingRule(t, f, "body_label"),
                cta: o(
                  "AdsPlacementCustomizationDataUtils",
                ).getAssetFromTargetingRule(t, h, "call_to_action_type_label"),
                description: o(
                  "AdsPlacementCustomizationDataUtils",
                ).getAssetFromTargetingRule(t, y, "description_label"),
                headline: o(
                  "AdsPlacementCustomizationDataUtils",
                ).getAssetFromTargetingRule(t, C, "title_label"),
                url: o(
                  "AdsPlacementCustomizationDataUtils",
                ).getAssetFromTargetingRule(t, v, "link_url_label"),
              },
              placements: a.get(t) || r("immutable").List(),
              languages: l != null ? l.targetingRuleToLanguageMap.get(t) : null,
              isDefault: i,
            };
          return i ? e.unshift(s) : e.concat(s);
        }, r("immutable").List()),
        T =
          k != null
            ? (_ = o(
                "AdsPlacementCustomizationDataUtils",
              ).getMediaAssetFromTargetingRule(k, E)) == null
              ? void 0
              : _.format
            : null;
      return r("LoadObject").withValue(
        {
          customizationData: I,
          isPAC2Supported: s,
          optimizationType: e,
          primaryLanguage: l == null ? void 0 : l.primaryLanguage,
          derivedValues: {
            assetGroups: r("adsGetAssetGroupsFromPlacementCustomizationData")(
              p,
              I,
              T,
              u,
              c,
              d,
              m,
            ),
            mediaAdlabelsForCustomizedPlacements: o(
              "AdsPlacementCustomizationMediaUtils",
            ).getMediaAssetAdlabelsForCustomizedPlacements(I),
            mediaAssets: o(
              "AdsPlacementCustomizationMediaUtils",
            ).getMediaAssetValues(I),
            validAssetGroupsByMediaAssetLabel: o(
              "AdsPlacementCustomizationMediaUtils",
            ).getValidAssetGroupsByMediaAsset(I),
          },
        },
        { creatorModuleID: i.id },
      );
    }
    var y = s(
        [
          r("adsUEditorPlacementCustomizationTargetingRulesSelector"),
          c,
          r(
            "adsUEditorPlacementCustomizationPlacementsByTargetingRuleSelector",
          ),
          r("adsUEditorPlacementCustomizationLanguageSelector"),
          o("AdsPlacementAssetCustomizationSelectors")
            .adsUEditorAdgroupPlacementAssetCustomizationTypeSelector,
          r("adsUEditorPlacementCustomizationCanUseMixedFormatsSelector"),
          r("adsAdgroupCanvasEnabledSelector"),
          r("adsUEditorAccountSelector"),
          f,
        ],
        function (t, n, a, i, l, s, u, c, d) {
          var e,
            m = l === o("PlacementAssetCustomizationTypes").PAC_PHASE_2;
          return h(
            null,
            t,
            babelHelpers.extends({}, n, {
              bodies: (e = r("immutable")).Map(),
              ctas: e.Map(),
              descriptions: e.Map(),
              headlines: e.Map(),
              urls: e.Map(),
            }),
            a,
            i,
            m,
            s,
            u,
            c.capabilities,
            d,
            c,
          );
        },
        {
          name:
            i.id +
            ".adsUEditorRegularAdgroupWithPostPlacementCustomizationDataSelector",
        },
      ),
      C = s(
        [
          r("adsGetUniformValueSelector")(
            o("AdsUEditorSelectors").adgroup.bulkByAccessor(
              r("AdsAdgroupRecordAccessors").creative.asset_feed_spec
                .optimization_type.get,
            ),
            null,
          ),
          r("adsGetUniformValueSelector")(
            o("AdsUEditorSelectors").adgroup.bulkByAccessor(
              r("AdsAdgroupRecordAccessors").creative.asset_feed_spec
                .asset_customization_rules.get,
            ),
            null,
          ),
          d,
          r(
            "adsUEditorPlacementCustomizationPlacementsByTargetingRuleSelector",
          ),
          r("adsUEditorPlacementCustomizationLanguageSelector"),
          r("adsUEditorPlacementCustomizationCanUseMixedFormatsSelector"),
          r("adsAdgroupCanvasEnabledSelector"),
          r("adsUEditorAccountSelector"),
          f,
        ],
        function (t, n, r, o, a, i, l, s, u) {
          return h(t, n, r, o, a, !0, i, l, s.capabilities, u);
        },
        { name: i.id + ".assetFeedAdgroupPlacementCustomizationDataSelector" },
      ),
      b = s(
        [C],
        function (t) {
          var e = t.hasValue() ? t.getValueEnforcing() : null;
          if (e != null) {
            var n = e.customizationData,
              o = e.optimizationType,
              a = e.primaryLanguage;
            if (
              (o ===
                r("ApiDynamicCreativeOptimizationTypes").LOCALIZED_PLACEMENTS ||
                o === r("ApiDynamicCreativeOptimizationTypes").LANGUAGE) &&
              a != null
            ) {
              var l = n.filter(function (e) {
                return e.languages != null && e.languages.includes(a);
              });
              return r("LoadObject").withValue(
                babelHelpers.extends({}, e, { customizationData: l }),
                { creatorModuleID: i.id },
              );
            }
          }
          return t;
        },
        {
          name:
            i.id +
            ".assetFeedAdgroupPlacementCustomizationDataWithPrimaryLanguageSelector",
        },
      );
    function v(e, t, n, o, a, l) {
      switch (e) {
        case null:
        case r("ApiDynamicCreativeOptimizationTypes").DOF_MESSAGING_DESTINATION:
        case r("ApiDynamicCreativeOptimizationTypes")
          .UNIFIED_PROFILE_VISIT_DESTINATION:
          return t ? l() : a();
        case r("ApiDynamicCreativeOptimizationTypes").PLACEMENT:
          return n();
        case r("ApiDynamicCreativeOptimizationTypes").LOCALIZED_PLACEMENTS:
        case r("ApiDynamicCreativeOptimizationTypes").LANGUAGE:
          return o();
        case r("ApiDynamicCreativeOptimizationTypes").DEGREES_OF_FREEDOM:
          return a();
        default:
          return r("LoadObject").withValue(null, { creatorModuleID: i.id });
      }
    }
    var S = (u = r("adsCreateThunkSelector"))(C),
      R = u(b),
      L = u(g),
      E = u(y);
    ((l.adsUEditorRegularAdgroupPlacementCustomizationDataSelector = g),
      (l.adsUEditorRegularAdgroupWithPostPlacementCustomizationDataSelector =
        y),
      (l.assetFeedAdgroupPlacementCustomizationDataSelector = C),
      (l.assetFeedAdgroupPlacementCustomizationDataWithPrimaryLanguageSelector =
        b),
      (l.adsUEditorPlacementCustomizationData = v),
      (l.assetFeedAdgroupPlacementCustomizationDataThunkSelector = S),
      (l.assetFeedAdgroupPlacementCustomizationDataWithPrimaryLanguageThunkSelector =
        R),
      (l.adsUEditorRegularAdgroupPlacementCustomizationDataThunkSelector = L),
      (l.adsUEditorRegularAdgroupWithPostPlacementCustomizationDataThunkSelector =
        E));
  },
  98,
);
