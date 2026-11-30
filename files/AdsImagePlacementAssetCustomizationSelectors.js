__d(
  "AdsImagePlacementAssetCustomizationSelectors",
  [
    "AdsAccountStore",
    "AdsAdgroupRecordAccessors",
    "AdsAdgroupSemanticFields",
    "AdsAdgroupUnifiedCreativeAPIMigrationUtils",
    "AdsAssetFeedConstant",
    "AdsAssetFeedFieldUtils",
    "AdsAssetSelectorsUtils",
    "AdsBulkValueUtils",
    "AdsDCODegreesOfFreedomUtils",
    "AdsImageAssetSelectors",
    "AdsImageLegacy",
    "AdsMixedValue",
    "AdsPlacementAssetCustomizationSelectors",
    "AdsPlacementAssetCustomizationTypes",
    "AdsPlacementAssetTargetingRuleUtils",
    "AdsPlacementAssetUtils",
    "AdsPlacementAssetValidationUtils",
    "AdsPlacementCustomizationConstants",
    "AdsUEditorAdgroupAppProductPageIdsMutators",
    "AdsUEditorAdgroupAudiosAdsMutators",
    "AdsUEditorAdgroupBadges",
    "AdsUEditorAdgroupBulkSelectors",
    "AdsUEditorAdgroupCreativeFormat",
    "AdsUEditorAdgroupStaticAdsUsingAFSUtils",
    "AdsUEditorPartnerAppWelcomeMessageFlowUtils",
    "AdsUEditorPrivateReplyUtils",
    "AdsUEditorSelectors",
    "AdsUniformValue",
    "ApiDynamicCreativeOptimizationTypes",
    "FBLogger",
    "LoadObject",
    "PlacementAssetCustomizationTypes",
    "WAMOStatusAdsManagerUtils",
    "adsContainsAssetCustomizationPlacement",
    "adsConvertAdObjectRecordToPlainJS",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsGetUniformValueSelector",
    "adsUEditorAdPlainObjectsForSelectedAdgroupsSelector",
    "adsUEditorDevicePlatformsSelector",
    "adsUEditorPlacementCustomizationCanUseMixedFormatsSelector",
    "adsUEditorPlacementCustomizationDefaultCoverageSelector",
    "adsUEditorSelectedAdgroupPlainObjectsSelector",
    "gkx",
    "immutable",
    "isFalsey",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p = r("immutable").Map(),
      _ = r("immutable").List();
    function f(e) {
      var t = e.crops,
        n = e.hash,
        a = e.url;
      if (
        t instanceof r("AdsMixedValue") ||
        n instanceof r("AdsMixedValue") ||
        a instanceof r("AdsMixedValue")
      )
        return null;
      var i;
      n &&
        ((i = o("AdsBulkValueUtils").getUniformValueOrDefault(n)),
        i instanceof r("immutable").List && (i = i.first().get("hash")));
      var l;
      a &&
        ((l = o("AdsBulkValueUtils").getUniformValueOrDefault(a)),
        l instanceof r("immutable").List && (l = l.first().get("url")));
      var s;
      return (
        t &&
          ((s = o("AdsBulkValueUtils").getUniformValueOrDefault(t)),
          s instanceof r("immutable").List &&
            (s = s.first().get("image_crops")),
          s instanceof r("immutable").Map && (s = s.toJS())),
        { crops: t ? s : null, hash: n ? i : null, url: a ? l : null }
      );
    }
    var g = (m = o("AdsUEditorSelectors")).adgroup.bulkBySemanticField(
        r("AdsAdgroupSemanticFields").imageCrops.get,
      ),
      h = m.adgroup.bulkBySemanticField(
        r("AdsAdgroupSemanticFields").imageHash.get,
      ),
      y = m.adgroup.bulkBySemanticField(
        r("AdsAdgroupSemanticFields").imageURL.get,
      ),
      C = m.adgroup.bulkByAccessor(
        (e = r("AdsAdgroupRecordAccessors")).creative.platform_customizations
          .instagram.get,
      ),
      b = (u = r("adsCreateSelector"))(
        [m.adgroup.bulkByAccessor(e.creative.asset_feed_spec.get)],
        function (t) {
          return !o("AdsBulkValueUtils").isNullValue(t);
        },
        { name: i.id + ".someSelectedAdgroupsUseAssetFeedSelector" },
      ),
      v = u(
        [(d = r("adsUEditorSelectedAdgroupPlainObjectsSelector"))],
        function (t) {
          return t.some(function (e) {
            return !o(
              "AdsUEditorPartnerAppWelcomeMessageFlowUtils",
            ).isAdgroupUsingPartnerAppFlowsInAssetFeedFromRecord(
              r("adsConvertAdObjectRecordToPlainJS")(e),
            );
          });
        },
        {
          name:
            i.id +
            ".someSelectedAdgroupsUseAssetFeedExcludePartnerAppFlowSelector",
        },
      ),
      S = u(
        [d],
        function (t) {
          return t.some(function (e) {
            return !o(
              "AdsUEditorAdgroupBadges",
            ).isAdgroupUsingOnlyBadgesAssetFeed(
              r("adsConvertAdObjectRecordToPlainJS")(e),
            );
          });
        },
        {
          name: i.id + ".someSelectedAdgroupsUseAssetFeedExcludeBadgesSelector",
        },
      ),
      R = u(
        [d],
        function (t) {
          return t.some(function (e) {
            return !o(
              "AdsUEditorAdgroupAudiosAdsMutators",
            ).isAdgroupUsingOnlyAudiosAssetFeedFromRecord(
              r("adsConvertAdObjectRecordToPlainJS")(e),
            );
          });
        },
        {
          name: i.id + ".someSelectedAdgroupsUseAssetFeedExcludeAudioSelector",
        },
      ),
      L = u(
        [d],
        function (t) {
          return t.some(function (e) {
            return !o(
              "AdsUEditorAdgroupStaticAdsUsingAFSUtils",
            ).isAdgroupUsingOnlyAssetFeedForStaticAds(
              r("adsConvertAdObjectRecordToPlainJS")(e),
            );
          });
        },
        {
          name:
            i.id + ".someSelectedAdgroupsExcludeAssetFeedForStaticAdsSelector",
        },
      ),
      E = u(
        [d],
        function (t) {
          return t.some(function (e) {
            return !o(
              "AdsUEditorAdgroupAppProductPageIdsMutators",
            ).isAdgroupUsingOnlyAppProductPageId(
              r("adsConvertAdObjectRecordToPlainJS")(e),
            );
          });
        },
        {
          name:
            i.id +
            ".someSelectedAdgroupsUseAssetFeedExcludeAppProductPageIdsSelector",
        },
      ),
      k = u(
        [d],
        function (t) {
          return t.some(function (e) {
            return !o(
              "AdsUEditorPrivateReplyUtils",
            ).isAdgroupUsingPRInAssetFeedFromRecord(
              r("adsConvertAdObjectRecordToPlainJS")(e),
            );
          });
        },
        {
          name:
            i.id +
            ".someSelectedAdgroupsUseAssetFeedExcludePrivateReplySelector",
        },
      ),
      I = u(
        [
          m.adgroup.bulkByAccessor(
            e.creative.asset_feed_spec.onsite_destinations.get,
          ),
        ],
        function (t) {
          return !o("AdsBulkValueUtils").isNullValue(t);
        },
        { name: i.id + ".isOnsiteDestinationsAdgroupSelector" },
      ),
      T = u(
        [
          o("AdsUEditorAdgroupBulkSelectors").selectorByAdgroupFn(
            o("AdsAdgroupUnifiedCreativeAPIMigrationUtils")
              .isUnifiedCreativePhotoData,
          ),
        ],
        function (t) {
          return o("AdsBulkValueUtils").getUniformValue(t);
        },
        { name: i.id + ".isUsingUCASelector" },
      ),
      D = m.adgroup.bulkByAccessor(
        e.creative.asset_feed_spec.optimization_type.get,
      ),
      x = u(
        [
          (s = o("AdsPlacementAssetCustomizationSelectors")).pacConfigSelector,
          (c = r("AdsAccountStore")).getSelectedAccount,
          s.candidateAssetGroupSelector,
          s.adsUEditorAdgroupPlacementAssetCustomizationTypeSelector,
          g,
          h,
          y,
          C,
          T,
          b,
          I,
          D,
          r("adsUEditorPlacementCustomizationCanUseMixedFormatsSelector"),
          S,
          R,
          E,
          L,
          v,
          k,
        ],
        function (t, n, a, l, s, u, c, d, m, p, _, g, h, y, C, b, v, S, R) {
          var e = o("AdsBulkValueUtils").getUniformValueOrDefault(g);
          if (
            m !== !0 &&
            p &&
            y &&
            C &&
            b &&
            v &&
            S &&
            R &&
            !_ &&
            !o("AdsDCODegreesOfFreedomUtils").isDoFOptimizationType(e) &&
            e !==
              r("ApiDynamicCreativeOptimizationTypes")
                .DOF_MESSAGING_DESTINATION &&
            e !==
              r("ApiDynamicCreativeOptimizationTypes")
                .UNIFIED_PROFILE_VISIT_DESTINATION
          )
            return r("LoadObject").empty({ creatorModuleID: i.id });
          var L = f({ crops: s, hash: u, url: c }),
            E = d instanceof r("AdsUniformValue") ? d.getValue() : null,
            k = E == null ? void 0 : E.image_crops,
            I = {
              crops: k instanceof r("immutable").Map ? k.toJS() : k,
              hash: E == null ? void 0 : E.image_hash,
              url: E == null ? void 0 : E.image_url,
            };
          if (L == null)
            return r("LoadObject").empty({ creatorModuleID: i.id });
          if (L.hash == null && L.url == null)
            return r("LoadObject").empty({ creatorModuleID: i.id });
          var T = n.getValue();
          if (r("isFalsey")(T))
            return r("LoadObject").loading({ creatorModuleID: i.id });
          var D = {},
            x = {},
            $ = null,
            P = [],
            N = null;
          if (
            ((D[t.basePlacementGroup] = o("AdsAssetSelectorsUtils").getImageID(
              T.account_id,
              L.hash,
              L.url,
            )),
            (x[t.basePlacementGroup] = L.crops),
            E != null)
          )
            ((D[
              o(
                "AdsPlacementAssetCustomizationTypes",
              ).AdsPlacementAssetGroups.INSTAGRAM
            ] = o("AdsAssetSelectorsUtils").getImageID(
              T.account_id,
              I.hash,
              I.url,
            )),
              (x[
                o(
                  "AdsPlacementAssetCustomizationTypes",
                ).AdsPlacementAssetGroups.INSTAGRAM
              ] = I.crops));
          else if (
            l != o("PlacementAssetCustomizationTypes").PAC_PHASE_1 &&
            a
          ) {
            var M;
            ((P = a.assetGroups),
              (P = o(
                "AdsPlacementAssetUtils",
              ).getFilteredImageSupportedAssetGroups(P, h)),
              (N = r("immutable").List.of(t.basePlacementGroup)));
            var w = r("immutable")
              .List(
                P.map(o("AdsPlacementAssetUtils").getPlacementsFromAssetGroup),
              )
              .flatten();
            $ = r("immutable").Map(
              ((M = {}), (M[t.basePlacementGroup] = w), M),
            );
          }
          return r("LoadObject").withValue(
            {
              assetGroups: P,
              assetImageIDs: o("AdsAssetSelectorsUtils").compactMap(
                r("immutable").Map(D),
              ),
              assetsPlacements: $,
              backgroundColorsByAsset: r("immutable").Map(),
              cropsByAsset: r("immutable").Map(x),
              labels: N,
              interactivePollByAsset: r("immutable").Map(),
              interactivePositionByAsset: r("immutable").Map(),
            },
            { creatorModuleID: i.id },
          );
        },
        {
          name:
            i.id +
            ".adsUEditorPlacementAssetSelectorNonAssetFeedAdgroupDataSelector",
        },
      ),
      $ = m.adgroup.bulkByAccessor(
        e.creative.asset_feed_spec.asset_customization_rules.get,
      ),
      P = m.adgroup.bulkByAccessor(e.creative.asset_feed_spec.ad_formats.get),
      N = u(
        [
          c.getSelectedAccount,
          D,
          o("AdsImageAssetSelectors").assetFeedBulkImageHashSelector,
          $,
          s.candidateAssetGroupSelector,
          r("adsUEditorPlacementCustomizationCanUseMixedFormatsSelector"),
          P,
        ],
        function (t, n, a, l, s, u, c) {
          var e = o("AdsBulkValueUtils").getUniformValueOrDefault(n),
            d =
              e === r("ApiDynamicCreativeOptimizationTypes").LANGUAGE ||
              e ===
                r("ApiDynamicCreativeOptimizationTypes").LOCALIZED_PLACEMENTS,
            m = t.getValue();
          if (
            (e !== r("ApiDynamicCreativeOptimizationTypes").PLACEMENT && !d) ||
            a instanceof r("AdsMixedValue") ||
            l instanceof r("AdsMixedValue") ||
            !s ||
            r("isFalsey")(m) ||
            e ===
              r("ApiDynamicCreativeOptimizationTypes")
                .DOF_MESSAGING_DESTINATION ||
            e ===
              r("ApiDynamicCreativeOptimizationTypes")
                .UNIFIED_PROFILE_VISIT_DESTINATION
          )
            return r("LoadObject").empty({ creatorModuleID: i.id });
          var f = s.assetGroups,
            g = o(
              "AdsPlacementAssetTargetingRuleUtils",
            ).targetingRuleByFieldsTypeFromTargetingRules(
              o("AdsBulkValueUtils").getUniformValue(l, null),
              "image_label",
            ),
            h = o(
              "AdsPlacementAssetTargetingRuleUtils",
            ).targetingRulesToLabelsPlacementListsMap(g, "image_label"),
            y = o("AdsBulkValueUtils").getUniformValue(a, null);
          if (y == null || typeof y == "string")
            return (
              typeof y == "string" &&
                r("FBLogger")("ads").debug("PAC ad has a string images list"),
              r("LoadObject").empty({ creatorModuleID: i.id })
            );
          if (typeof y == "string" || y == null)
            throw r("FBLogger")("am_feature_pac").mustfixThrow(
              "This is a PAC ad so images must be in an asset list",
            );
          var C = o(
              "AdsPlacementAssetTargetingRuleUtils",
            ).targetingRulesToLabelsList(g, "image_label"),
            b = o("AdsBulkValueUtils").getUniformValue(c, []);
          b != null &&
            b.includes(r("AdsUEditorAdgroupCreativeFormat").CAROUSEL) &&
            ((C = y
              .map(function (e) {
                return e.get(o("AdsAssetFeedConstant").ADLABELS);
              })
              .filter(Boolean)
              .flatten(1)
              .map(function (e) {
                return e.get("name");
              })),
            (h = C.reduce(function (e, t) {
              return e.set(t, _);
            }, p)));
          var v = o("AdsAssetFeedFieldUtils").getAssetMapForLabels(
              y,
              "adlabels",
              C,
            ),
            S = o("AdsAssetSelectorsUtils").compactMap(
              v.map(function (e) {
                return o("AdsAssetSelectorsUtils").getImageID(
                  m.account_id,
                  o("AdsAssetFeedFieldUtils").getAssetFieldStringValue(
                    e,
                    "hash",
                  ),
                  o("AdsAssetFeedFieldUtils").getAssetFieldStringValue(
                    e,
                    "url",
                  ),
                );
              }),
            ),
            R = o("AdsAssetSelectorsUtils").compactMap(
              v.map(function (e) {
                return o("AdsAssetFeedFieldUtils").getAssetBackgroundColor(e);
              }),
            ),
            L = o("AdsAssetSelectorsUtils").compactMap(
              v.map(function (e) {
                return o("AdsAssetFeedFieldUtils").getAssetInteractivePollSpec(
                  e,
                );
              }),
            ),
            E = o("AdsAssetSelectorsUtils").compactMap(
              v.map(function (e) {
                return o(
                  "AdsAssetFeedFieldUtils",
                ).getAssetInteractivePositionSpec(e);
              }),
            ),
            k = o("AdsAssetSelectorsUtils").compactMap(
              v.map(function (e) {
                var t = o("AdsAssetFeedFieldUtils").getImageAssetCrops(e);
                return t ? t.toJS() : null;
              }),
            );
          f = o("AdsPlacementAssetUtils").getFilteredImageSupportedAssetGroups(
            f,
            u,
          );
          var I = r("immutable")
            .List(
              f.map(o("AdsPlacementAssetUtils").getPlacementsFromAssetGroup),
            )
            .flatten();
          return (
            (h = h.map(function (e) {
              return e.filter(function (e) {
                return r("adsContainsAssetCustomizationPlacement")(I, e);
              });
            })),
            r("LoadObject").withValue(
              {
                assetGroups: f,
                assetImageIDs: S,
                assetsPlacements: h,
                backgroundColorsByAsset: R,
                cropsByAsset: k,
                labels: C,
                interactivePollByAsset: L,
                interactivePositionByAsset: E,
              },
              { creatorModuleID: i.id },
            )
          );
        },
        {
          name:
            i.id +
            ".adsUEditorPlacementAssetSelectorAssetFeedAdgroupDataSelector",
        },
      ),
      M = u(
        [N, x],
        function (t, n) {
          var e = t;
          return (
            e.hasValue() || (e = n),
            e.hasValue() ? e.getValueEnforcing() : null
          );
        },
        { name: i.id + ".adsPlacementAssetAdgroupDataSelector" },
      ),
      w = u(
        [M],
        function (t) {
          return t == null ? void 0 : t.assetGroups;
        },
        { name: i.id + ".assetGroupsSelector" },
      ),
      A = u(
        [M],
        function (t) {
          return t == null ? void 0 : t.assetsPlacements;
        },
        { name: i.id + ".assetsPlacementsSelector" },
      ),
      F = u(
        [M],
        function (t) {
          return (
            (t == null ? void 0 : t.backgroundColorsByAsset) ||
            r("immutable").Map()
          );
        },
        { name: i.id + ".backgroundColorsByAssetSelector" },
      ),
      O = u(
        [M],
        function (t) {
          return (
            (t == null ? void 0 : t.interactivePollByAsset) ||
            r("immutable").Map()
          );
        },
        { name: i.id + ".InteractivePollByAssetSelector" },
      ),
      B = u(
        [M],
        function (t) {
          return (
            (t == null ? void 0 : t.interactivePositionByAsset) ||
            r("immutable").Map()
          );
        },
        { name: i.id + ".InteractivePositionByAssetSelector" },
      ),
      W = u(
        [M],
        function (t) {
          return t == null ? void 0 : t.cropsByAsset;
        },
        { name: i.id + ".rawCropsByAssetSelector" },
      ),
      q = u(
        [W],
        function (t) {
          return t
            ? t.map(function (e) {
                return e instanceof r("immutable").Map ? e.toJS() : e;
              })
            : null;
        },
        { name: i.id + ".cropsByAssetSelector" },
      ),
      U = u(
        [M],
        function (t) {
          return t == null ? void 0 : t.labels;
        },
        { name: i.id + ".labelsSelector" },
      ),
      V = [M, o("AdsImageAssetSelectors").imageAssetsSelector],
      H = r("adsCreateStoreSelector")(
        function (e) {
          return V.flatMap(function (t) {
            return t.getStores(e);
          });
        },
        function (t) {
          var e = M(t);
          return e
            ? o("AdsImageAssetSelectors").imageAssetsSelector(
                babelHelpers.extends({}, e),
              )
            : r("LoadObject").withValue(null, { creatorModuleID: i.id });
        },
        {
          isGetStoresPure: V.every(function (e) {
            return e.isGetStoresPure;
          }),
          name: i.id + ".placementAssetSelectorImageAssetsSelector",
        },
      ),
      G = u(
        [H, A],
        function (t, n) {
          if (!n || t.isLoading()) return null;
          var e = t.getValueEnforcing();
          if (!e) return null;
          var a = e.map(function (e, t) {
            if (e.format !== "image")
              throw r("FBLogger")("am_feature_pac").mustfixThrow(
                "This selector handles only image assets.",
              );
            var a = r("immutable").List(),
              i = n == null ? void 0 : n.get(t);
            return (
              i && (a = i),
              o("AdsPlacementAssetUtils").getAssetGroupsFromPlacements(a)
            );
          });
          return a.size !== 0 ? a : null;
        },
        { name: i.id + ".assetGroupsByAssetSelector" },
      ),
      z = u(
        [
          H,
          A,
          r("adsUEditorDevicePlatformsSelector"),
          q,
          r("adsUEditorPlacementCustomizationDefaultCoverageSelector"),
          c.getSelectedAccount,
          r("adsUEditorPlacementCustomizationCanUseMixedFormatsSelector"),
          r("adsGetUniformValueSelector")($, r("immutable").List()),
        ],
        function (t, n, a, i, l, s, u, c) {
          var e = s.getValue();
          if (!n || !a || t.isLoading() || i == null || r("isFalsey")(e))
            return null;
          var d = t.getValueEnforcing();
          if (!d) return null;
          var m = d.map(function (e, t) {
            var l = i.get(t);
            if (e.format !== "image")
              throw r("FBLogger")("am_feature_pac").mustfixThrow(
                "This selector handles only image assets.",
              );
            var s = new (r("AdsImageLegacy"))({
                height: e.height,
                url: e.url,
                width: e.width,
              }),
              u = { image: s, imageCrops: l || void 0 },
              c = r("immutable").List(),
              d = n == null ? void 0 : n.get(t);
            return (
              d && o("AdsPlacementAssetUtils").isInstagramStoryPlacementOnly(d)
                ? (c = d)
                : t != o("AdsPlacementCustomizationConstants").NO_ADLABEL &&
                  (c = o(
                    "AdsPlacementAssetValidationUtils",
                  ).getPlacementsCompatibleWithImage(
                    u,
                    r("nullthrows")(n).get(t),
                    r("nullthrows")(a),
                  )),
              o("AdsPlacementAssetUtils").getAssetGroupsFromPlacements(c)
            );
          });
          if (c.isEmpty() || l == null) return m.size !== 0 ? m : null;
          var p = o(
            "AdsPlacementAssetTargetingRuleUtils",
          ).getDefaultRuleOrRuleWithMostPlacements(c);
          if (p == null)
            return (
              r("FBLogger")("am_feature_pac").mustfix("default rule not found"),
              m.size !== 0 ? m : null
            );
          var _ = o(
            "AdsPlacementAssetTargetingRuleUtils",
          ).getLabelNameFromTargetingRuleNullable(p, "image_label");
          if (_ == null) return m.size !== 0 ? m : null;
          var f = o(
            "AdsPlacementAssetUtils",
          ).getFilteredImageSupportedAssetGroups(l, u);
          if (
            o("WAMOStatusAdsManagerUtils").isAdAccountEligibleForWAMOStatus() &&
            f.includes(
              o("AdsPlacementAssetCustomizationTypes")
                .AdsAssetCustomizationGroups.WHATSAPP_STATUS,
            )
          ) {
            var g = d.get(_);
            if (g != null && g.format === "image") {
              var h = new (r("AdsImageLegacy"))({
                  height: g.height,
                  url: g.url,
                  width: g.width,
                }),
                y = i.get(_),
                C = { image: h, imageCrops: y || void 0 },
                b = o(
                  "AdsPlacementAssetValidationUtils",
                ).getPlacementsCompatibleWithImage(
                  C,
                  r("immutable").List([
                    { platform: "whatsapp", position: "status" },
                  ]),
                  r("nullthrows")(a),
                );
              b.isEmpty() &&
                (f = f.filter(function (e) {
                  return (
                    e !==
                    o("AdsPlacementAssetCustomizationTypes")
                      .AdsAssetCustomizationGroups.WHATSAPP_STATUS
                  );
                }));
            }
          }
          var v = m.get(_),
            S =
              r("gkx")("2155") && v
                ? r("immutable").List(r("immutable").Set(f).union(v))
                : r("immutable").List(f);
          return ((m = m.set(_, S)), m.size !== 0 ? m : null);
        },
        { name: i.id + ".validAssetGroupsByAssetSelector" },
      ),
      j = u(
        [
          w,
          H,
          A,
          U,
          s.adsUEditorAdgroupPlacementAssetCustomizationTypeSelector,
          s.pacConfigSelector,
          z,
          r("adsUEditorAdPlainObjectsForSelectedAdgroupsSelector"),
          c.getSelectedAccount,
          r("adsUEditorDevicePlatformsSelector"),
          F,
          q,
          s.adsUEditorPACBodyAssetInfoByMediaAssetLabel,
          s.adsUEditorPACCustomizedImageAssetLabelSelector,
          s.adsUEditorPACHeadlineAssetInfoByMediaAssetLabel,
          s.adsUEditorPACUrlAssetInfoByMediaAssetLabel,
          O,
          B,
          T,
          G,
        ],
        function (t, n, a, l, s, u, c, d, m, p, _, f, g, h, y, C, b, v, S, R) {
          var e = m.getValue();
          if (n.isLoading() || r("isFalsey")(e))
            return r("LoadObject").loading({ creatorModuleID: i.id });
          var L = n.getValueEnforcing(),
            E = s === o("PlacementAssetCustomizationTypes").PAC_PHASE_1;
          if (S !== !0 && (L == null || (!E && !c) || t == null || f == null))
            return r("LoadObject").withValue(null, { creatorModuleID: i.id });
          var k = d.map(function (e) {
              return e.adgroup.id;
            }),
            I = d.map(function (e) {
              return e.campaign.id;
            });
          return r("LoadObject").withValue(
            babelHelpers.extends(
              {
                accountID: e.account_id,
                adgroupIDs: k,
                assetGroups: o(
                  "AdsPlacementAssetCustomizationTypes",
                ).sortAssetGroupsByPreferredOrder(t != null ? t : []),
              },
              u,
              {
                assets: L,
                assetsPlacements: a,
                bodyInfoByAssetLabel: g,
                campaignIDs: I,
                customizedAssetLabels: h,
                backgroundColorsByAsset: _,
                cropsByAsset: f,
                devicePlatforms: p,
                headlineInfoByAssetLabel: y,
                urlInfoByAssetLabel: C,
                labels: l,
                placementAssetCustomizationType: s,
                validAssetGroupsByAsset: c || void 0,
                assetGroupsByAsset: R,
                interactivePollByAsset: b,
                interactivePositionByAsset: v,
              },
            ),
            { creatorModuleID: i.id },
          );
        },
        { name: i.id + ".adsUEditorPlacementAssetSelectorPropsSelector" },
      );
    ((l.adsUEditorPlacementAssetSelectorNonAssetFeedAdgroupDataSelector = x),
      (l.adsUEditorPlacementAssetSelectorAssetFeedAdgroupDataSelector = N),
      (l.adsPlacementAssetAdgroupDataSelector = M),
      (l.backgroundColorsByAssetSelector = F),
      (l.cropsByAssetSelector = q),
      (l.placementAssetSelectorImageAssetsSelector = H),
      (l.assetGroupsByAssetSelector = G),
      (l.validAssetGroupsByAssetSelector = z),
      (l.adsUEditorPlacementAssetSelectorPropsSelector = j));
  },
  98,
);
