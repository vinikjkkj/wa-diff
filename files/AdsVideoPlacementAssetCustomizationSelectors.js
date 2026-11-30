__d(
  "AdsVideoPlacementAssetCustomizationSelectors",
  [
    "AdsAPIObjectives",
    "AdsAdgroupRecordAccessors",
    "AdsAssetFeedFieldUtils",
    "AdsAssetFeedUtils",
    "AdsAssetFeedVideoAssetsUtils",
    "AdsBulkValueUtils",
    "AdsMixedValue",
    "AdsPlacementAssetCustomizationSelectors",
    "AdsPlacementAssetCustomizationTypes",
    "AdsPlacementAssetTargetingRuleUtils",
    "AdsPlacementAssetUtils",
    "AdsPlacementAssetValidationUtils",
    "AdsUEditorSelectors",
    "AdsVideoAssetSelectors",
    "AdsVideoPlacementAssetSelectorSelectors",
    "FBLogger",
    "LoadObject",
    "PlacementAssetCustomizationTypes",
    "adsCreateSelector",
    "adsUEditorAccountSelector",
    "adsUEditorAdPlainObjectsForSelectedAdgroupsSelector",
    "adsUEditorODAXTranslatedObjectivesForSelectedAdgroupsSelector",
    "adsUEditorPlacementCustomizationCanUseMixedFormatsSelector",
    "adsUEditorPlacementCustomizationDefaultCoverageSelector",
    "err",
    "firstx",
    "immutable",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = o("AdsUEditorSelectors").adgroup.bulkByAccessor(
        r("AdsAdgroupRecordAccessors").creative.asset_feed_spec
          .asset_customization_rules.get,
      ),
      d = (u = r("adsCreateSelector"))(
        [c, (e = o("AdsVideoAssetSelectors")).assetFeedVideoListSelector],
        function (t, n) {
          if (t instanceof r("AdsMixedValue") || !n) return null;
          var e = o(
              "AdsPlacementAssetTargetingRuleUtils",
            ).targetingRuleByFieldsTypeFromTargetingRules(
              o("AdsBulkValueUtils").getUniformValue(t, null),
              "video_label",
            ),
            a = o(
              "AdsPlacementAssetTargetingRuleUtils",
            ).targetingRulesToLabelsList(e, "video_label"),
            i = o(
              "AdsPlacementAssetTargetingRuleUtils",
            ).targetingRulesToLabelsPlacementListsMap(e, "video_label"),
            l = o("AdsAssetFeedFieldUtils").getAssetMapForLabels(
              n,
              "adlabels",
              a,
            ),
            s = l.map(function (e) {
              return r("nullthrows")(
                o("AdsAssetFeedFieldUtils").getAssetFieldStringValue(
                  e,
                  "video_id",
                ),
              );
            });
          return {
            labels: a,
            placementsByLabel: i,
            videoIDsByLabel: s,
            videoAssetsByLabel: l,
          };
        },
        { name: i.id + ".assetFeedAdgroupInfoSelector" },
      ),
      m = u(
        [
          (s = o("AdsPlacementAssetCustomizationSelectors"))
            .candidateAssetGroupSelector,
          r("adsUEditorPlacementCustomizationCanUseMixedFormatsSelector"),
        ],
        function (t, n) {
          if (t == null) return null;
          var e = o(
            "AdsPlacementAssetUtils",
          ).getFilteredVideoSupportedAssetGroups(t.assetGroups, n);
          return o(
            "AdsPlacementAssetCustomizationTypes",
          ).sortAssetGroupsByPreferredOrder(e);
        },
        { name: i.id + ".assetGroupsSelector" },
      );
    function p(e, t, n, a, i, l, s) {
      if (!t) return null;
      var u = o("AdsBulkValueUtils").getUniformValue(
          e,
          r("AdsAPIObjectives").NONE,
        ),
        c = r("nullthrows")(t).placementsByLabel,
        d = c.filter(function (e) {
          return e.isEmpty();
        });
      if (!d.isEmpty() && i != null) {
        var m = r("firstx")(d.keys()),
          p = o("AdsPlacementAssetUtils").getFilteredVideoSupportedAssetGroups(
            i,
            s,
          );
        c = c.set(
          m,
          o("AdsPlacementAssetUtils").getPlacementsFromAssetGroups(p),
        );
      }
      return t.videoIDsByLabel
        .map(function (e, t) {
          var i = n.get(e),
            s = c.get(t);
          if (!i || c.isEmpty() || s == null) return r("immutable").List();
          var d = a(i, s, u, l.capabilities);
          return o("AdsPlacementAssetUtils").getAssetGroupsFromPlacements(d);
        })
        .filter(function (e) {
          return e.size !== 0;
        });
    }
    var _ = u(
        [
          r("adsUEditorODAXTranslatedObjectivesForSelectedAdgroupsSelector"),
          d,
          e.videoInfoMapSelector,
          s.candidateAssetGroupSelector,
          r("adsUEditorPlacementCustomizationDefaultCoverageSelector"),
          r("adsUEditorAccountSelector"),
          r("adsUEditorPlacementCustomizationCanUseMixedFormatsSelector"),
        ],
        function (t, n, r, o, a, i, l) {
          return p(
            t,
            n,
            r,
            function (e, t, n, r) {
              return t;
            },
            a,
            i,
            l,
          );
        },
        { name: i.id + ".assetGroupsByAssetSelector" },
      ),
      f = u(
        [
          o("AdsVideoPlacementAssetSelectorSelectors")
            .adsUEditorAdgroupVideoNonAssetFeedValidAssetGroupsByAssetSelector,
          r("adsUEditorODAXTranslatedObjectivesForSelectedAdgroupsSelector"),
          d,
          e.videoInfoMapSelector,
          r("adsUEditorPlacementCustomizationDefaultCoverageSelector"),
          r("adsUEditorAccountSelector"),
          r("adsUEditorPlacementCustomizationCanUseMixedFormatsSelector"),
        ],
        function (t, n, r, a, i, l, s) {
          return r == null
            ? t
            : p(
                n,
                r,
                a,
                o("AdsPlacementAssetValidationUtils")
                  .getPlacementsCompatibleWithVideo,
                i,
                l,
                s,
              );
        },
        { name: i.id + ".validAssetGroupsByAssetSelector" },
      ),
      g = u(
        [d, s.candidateAssetGroupSelector, e.videoAssetsSelector, f],
        function (t, n, o, a) {
          return o.isLoading()
            ? r("LoadObject").loading(r("LoadObject").forwardMetadata(o, i.id))
            : o.isEmpty() || !t || t.labels.size === 0 || !n || !a
              ? r("LoadObject").withValue(!1, { creatorModuleID: i.id })
              : r("LoadObject").withValue(!0, { creatorModuleID: i.id });
        },
        {
          name:
            i.id + ".adsUEditorAdgroupVideoPACCanRenderFromAssetFeedSelector",
        },
      ),
      h = u(
        [
          r("adsUEditorAccountSelector"),
          g,
          r("adsUEditorAdPlainObjectsForSelectedAdgroupsSelector"),
          d,
          s.candidateAssetGroupSelector,
          e.videoAssetsSelector,
          f,
          _,
          s.adsUEditorPACBodyAssetInfoByMediaAssetLabel,
          s.adsUEditorPACCustomizedVideoAssetLabelSelector,
          m,
          s.adsUEditorPACHeadlineAssetInfoByMediaAssetLabel,
          s.adsUEditorPACUrlAssetInfoByMediaAssetLabel,
          s.adsUEditorPACInteractivePollVideoAssetLabelSelector,
        ],
        function (t, n, a, l, s, u, c, d, m, p, _, f, g, h) {
          var e;
          if (u.isLoading() || n.isLoading() || a.length === 0)
            return r("LoadObject").loading({ creatorModuleID: i.id });
          if (
            !n.getValueEnforcing() ||
            u.isEmpty() ||
            !l ||
            l.labels.size === 0 ||
            !s ||
            !c ||
            !d ||
            !_
          ) {
            var y = r("err")(
              "Not eligible to render placement asset selector from asset feed",
            );
            return r("LoadObject").withError(y, { creatorModuleID: i.id });
          }
          var C = u.getValueEnforcing(),
            b = l.videoAssetsByLabel
              .map(function (e) {
                var t = o("AdsAssetFeedFieldUtils").getAssetFieldStringValue(
                  e,
                  "video_id",
                );
                if (t != null) {
                  var n = C.get(t);
                  if ((n == null ? void 0 : n.format) !== "video")
                    throw r("FBLogger")("am_feature_pac").mustfixThrow(
                      "[PAC] Asset must be video",
                    );
                  var a = babelHelpers.extends({}, n),
                    i = e.get("thumbnail_url");
                  return (
                    typeof i == "string" &&
                      ((a.thumbnailUrl = i),
                      (a.thumbnailSource = o(
                        "AdsAssetFeedVideoAssetsUtils",
                      ).getVideoThumbnailSource(e))),
                    a
                  );
                }
              })
              .filter(Boolean),
            v = r("firstx")(a).adgroup,
            S = o("AdsAssetFeedUtils").isDLOAdgroupFromRecord(v),
            R =
              (e = v.creative) == null || (e = e.asset_feed_spec) == null
                ? void 0
                : e.videos,
            L = S && R != null && R.length > 1;
          return r("LoadObject").withValue(
            {
              accountID: t.account_id,
              adgroupIDs: a.map(function (e) {
                return e.adgroup.id;
              }),
              assets: b,
              assetGroups: _,
              basePlacementGroup: null,
              bodyInfoByAssetLabel: m,
              campaignIDs: a.map(function (e) {
                return e.campaign.id;
              }),
              customizationPlacementGroups: [],
              customizedAssetLabels: p,
              assetsPlacements: l.placementsByLabel,
              placementAssetCustomizationType: o(
                "PlacementAssetCustomizationTypes",
              ).PAC_PHASE_2,
              labels: l.labels,
              validAssetGroupsByAsset: c,
              assetGroupsByAsset: d,
              hasLanguageSpecificMedia: L,
              headlineInfoByAssetLabel: f,
              urlInfoByAssetLabel: g,
              interactivePollAssetLabels: h,
            },
            { creatorModuleID: i.id },
          );
        },
        { name: i.id + ".adsUEditorAdgroupVideoPACAssetFeedSelector" },
      );
    ((l.assetFeedAdgroupInfoSelector = d),
      (l.assetGroupsSelector = m),
      (l.assetGroupsByAssetSelector = _),
      (l.validAssetGroupsByAssetSelector = f),
      (l.adsUEditorAdgroupVideoPACCanRenderFromAssetFeedSelector = g),
      (l.adsUEditorAdgroupVideoPACAssetFeedSelector = h));
  },
  98,
);
