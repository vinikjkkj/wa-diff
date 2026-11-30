__d(
  "AdsUEditorPlacementCustomizationCarouselAssetSelectors",
  [
    "AdsAPIChildAttachmentPaths",
    "AdsAPIObjectives",
    "AdsAdgroupRecordAccessors",
    "AdsBulkValueUtils",
    "AdsCreationMediaConfigDataStore",
    "AdsMessengerDestinationAdgroupUtils",
    "AdsPlacementAssetCustomizationTypes",
    "AdsPlacementAssetEligibilityUtils",
    "AdsPlacementAssetTargetingRuleUtils",
    "AdsPlacementAssetUtils",
    "AdsThreadsPACCarouselStoreUtils",
    "AdsUEditorSelectors",
    "ApiObjectStorySpecLinkChildFields",
    "FBLogger",
    "LoadObject",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsCreateThunkSelector",
    "adsGetUniformValueSelector",
    "adsMemoizeAdgroupRecordCreation",
    "adsPlacementAssetGetChildAttachmentFromLabelMap",
    "adsUEditorAccountSelector",
    "adsUEditorODAXTranslatedObjectivesForSelectedAdgroupsSelector",
    "adsUEditorPlacementCustomizationDefaultCoverageSelector",
    "adsUEditorPlacementCustomizationImageAssetSelector",
    "adsUEditorPlacementCustomizationTargetingRulesSelector",
    "adsUEditorPlacementCustomizationVideoAssetSelector",
    "adsUEditorSelectedAdgroupPlainObjectsSelector",
    "first",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("immutable").Map(),
      u = r("immutable").List();
    function c(e, t) {
      return e.map(function (e) {
        var n,
          o =
            e.getIn(["video_label", "name"]) ||
            e.getIn(["image_label", "name"]),
          a = (n = t.get(o)) == null ? void 0 : n.value;
        return a == null
          ? r("LoadObject").empty({ creatorModuleID: i.id })
          : a.format === "carousel" || a.format === "post"
            ? (r("FBLogger")("am_feature_pac").mustfix(
                "Media format should be an image or video",
              ),
              r("LoadObject").empty({ creatorModuleID: i.id }))
            : r("LoadObject").withValue(a, { creatorModuleID: i.id });
      });
    }
    var d = (e = r("adsCreateSelector"))(
        [r("adsUEditorSelectedAdgroupPlainObjectsSelector")],
        function (t) {
          var e = r("first")(t);
          return e == null ? e : r("adsMemoizeAdgroupRecordCreation")(e);
        },
        { name: i.id + ".selectAdgroup" },
      ),
      m = e(
        [
          r("adsUEditorPlacementCustomizationVideoAssetSelector"),
          r("adsUEditorPlacementCustomizationImageAssetSelector"),
        ],
        function (t, n) {
          var e,
            r,
            o = (e = t.getValue()) != null ? e : s,
            a = (r = n.getValue()) != null ? r : s;
          return o.concat(a);
        },
        { equal: r("immutable").is, name: i.id + ".selectMediaAssets" },
      ),
      p = e(
        [
          r("adsGetUniformValueSelector")(
            o("AdsUEditorSelectors").adgroup.bulkByAccessor(
              r("AdsAdgroupRecordAccessors").creative.asset_feed_spec
                .asset_customization_rules.get,
            ),
            null,
          ),
        ],
        function (t) {
          var e = o(
            "AdsPlacementAssetTargetingRuleUtils",
          ).getDefaultRuleOrRuleWithMostPlacements(t);
          return e == null ? void 0 : e.getIn(["carousel_label", "name"]);
        },
        { name: i.id + ".selectDefaultCarouselLabel" },
      ),
      _ = r("adsCreateStoreSelector")(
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
      f = e(
        [
          r("adsUEditorPlacementCustomizationTargetingRulesSelector"),
          r("adsUEditorPlacementCustomizationDefaultCoverageSelector"),
          r("adsUEditorAccountSelector"),
          _,
        ],
        function (t, n, r, a) {
          var e = o(
              "AdsPlacementAssetTargetingRuleUtils",
            ).targetingRulesToLabelsPlacementListsMap(t, "carousel_label"),
            i = e.map(o("AdsPlacementAssetUtils").getAssetGroupsFromPlacements),
            l = o(
              "AdsPlacementAssetTargetingRuleUtils",
            ).getDefaultRuleOrRuleWithMostPlacements(t);
          if (l != null && n != null) {
            var s = o(
                "AdsPlacementAssetTargetingRuleUtils",
              ).getLabelNameFromTargetingRuleNullable(l, "carousel_label"),
              u = o("AdsPlacementAssetUtils")
                .getPlacementsFromAssetGroups(n)
                .filter(function (e) {
                  return o(
                    "AdsPlacementAssetEligibilityUtils",
                  ).isEligiblePlacementForCarouselPlacementAssetCustomization(
                    e,
                    r.capabilities,
                    a,
                  );
                });
            i = i.set(
              s,
              o("AdsPlacementAssetUtils").getAssetGroupsFromPlacements(u),
            );
          }
          return i;
        },
        { name: i.id + ".assetFeedValidAssetGroupsByAssetLabel" },
      ),
      g = e(
        [d, r("adsUEditorODAXTranslatedObjectivesForSelectedAdgroupsSelector")],
        function (t, n) {
          var e = o("AdsBulkValueUtils").getUniformValue(
            n,
            r("AdsAPIObjectives").NONE,
          );
          return (
            (t != null &&
              o(
                "AdsMessengerDestinationAdgroupUtils",
              ).hasMessengerDestinationForAdgroupSpec(t)) ||
            e === r("AdsAPIObjectives").LEAD_GENERATION
          );
        },
        { name: i.id + ".shouldHideLinkSelector" },
      ),
      h = e(
        [
          d,
          r("adsGetUniformValueSelector")(
            o("AdsUEditorSelectors").adgroup.bulkByAccessor(
              r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.carousels
                .get,
            ),
            null,
          ),
          r("adsCreateThunkSelector")(p),
          r("adsCreateThunkSelector")(m),
          r("adsCreateThunkSelector")(f),
          g,
        ],
        function (t, n, a, l, d, m) {
          if (n == null || t == null) return s;
          var e = a(),
            p = l(),
            _ = d();
          return r("immutable").Map(
            n.reduce(function (n, a) {
              var l = o("AdsPlacementAssetUtils").getFirstAdLabel(a),
                s = a.get("child_attachments"),
                d = s.map(function (e) {
                  return r("adsPlacementAssetGetChildAttachmentFromLabelMap")(
                    e,
                    t,
                  );
                }),
                f = c(s, p),
                g = d
                  .map(function (e, t) {
                    var n,
                      o = e.get(r("ApiObjectStorySpecLinkChildFields").LINK);
                    return {
                      media:
                        (n = f.get(t)) != null
                          ? n
                          : r("LoadObject").loading({ creatorModuleID: i.id }),
                      description: e.get(
                        r("ApiObjectStorySpecLinkChildFields").DESCRIPTION,
                      ),
                      link: m ? "" : o,
                      headline: e.get(
                        r("ApiObjectStorySpecLinkChildFields").NAME,
                      ),
                      deeplink: e.getIn(
                        r("AdsAPIChildAttachmentPaths").CALL_TO_ACTION.VALUE
                          .APP_LINK,
                      ),
                    };
                  })
                  .toArray(),
                h = a.get("multi_share_end_card"),
                y = a.get("multi_share_optimized"),
                C = u;
              if (l != null) {
                var b = _.get(l);
                b == null
                  ? r("FBLogger")("am_feature_pac").mustfix(
                      "No valid asset groups found for ad label",
                    )
                  : (C = o(
                      "AdsPlacementAssetUtils",
                    ).getPlacementsFromAssetGroups(b));
              }
              var v = {
                adlabel: l,
                isCustomized: l === e,
                format: o("AdsPlacementAssetCustomizationTypes")
                  .AdsPlacementCustomizationMediaFormatCarousel,
                value: {
                  cards: g,
                  format: o("AdsPlacementAssetCustomizationTypes")
                    .AdsPlacementCustomizationMediaFormatCarousel,
                  multiShareEndCard: h,
                  multiShareOptimized: y,
                },
                validPlacements: C,
              };
              return ((n[l] = v), n);
            }, {}),
          );
        },
        {
          name: i.id + ".adsUEditorPlacementCustomizationCarouselAssetSelector",
        },
      );
    ((l.getMediaLoadObjectList = c),
      (l.shouldHideLinkSelector = g),
      (l.adsUEditorPlacementCustomizationCarouselAssetSelector = h));
  },
  98,
);
