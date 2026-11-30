__d(
  "AdsVideoPlacementAssetSelectorSelectors",
  [
    "AdsAPIObjectives",
    "AdsAdgroupRecordAccessors",
    "AdsBulkValueUtils",
    "AdsImageIDClasses",
    "AdsImageInfoStore",
    "AdsLoadState_LEGACY",
    "AdsMixedValue",
    "AdsPlacementAssetCustomizationSelectors",
    "AdsPlacementAssetCustomizationTypes",
    "AdsPlacementAssetUtils",
    "AdsPlacementAssetValidationUtils",
    "AdsUEditorSelectors",
    "AdsVideoStore",
    "LoadObject",
    "PlacementAssetCustomizationTypes",
    "adsCreateMapSelector",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsUEditorAccountSelector",
    "adsUEditorAdPlainObjectsForSelectedAdgroupsSelector",
    "adsUEditorODAXTranslatedObjectivesForSelectedAdgroupsSelector",
    "adsUEditorPlacementCustomizationCanUseMixedFormatsSelector",
    "err",
    "firstx",
    "immutable",
    "isFalsey",
    "isTruthy",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m = r("immutable").Map(),
      p = (d = o("AdsUEditorSelectors")).adgroup.bulkByAccessor(
        (e = r("AdsAdgroupRecordAccessors")).creative.object_story_spec
          .video_data.video_id.get,
      ),
      _ = d.adgroup.bulkByAccessor(
        e.creative.object_story_spec.video_data.image_url.get,
      ),
      f = d.adgroup.bulkByAccessor(
        e.creative.object_story_spec.video_data.image_hash.get,
      ),
      g = d.adgroup.bulkByAccessor(
        e.creative.object_story_spec.video_data.caption_ids.get,
      ),
      h = d.adgroup.bulkByAccessor(e.creative.platform_customizations.get),
      y = r("adsCreateStoreSelector")(
        [r("AdsVideoStore")],
        function (t) {
          return r("isFalsey")(t) ? null : r("AdsVideoStore").get(t);
        },
        { name: i.id + ".videoInfoStoreSelector" },
      ),
      C = (u = r("adsCreateSelector"))(
        [p, h],
        function (t, n) {
          if (
            o("AdsBulkValueUtils").isNullValue(t) ||
            t instanceof r("AdsMixedValue")
          )
            return null;
          var e = o("AdsBulkValueUtils").getUniformValue(t, null),
            a = n
              .getValues()
              .map(function (e) {
                return e != null &&
                  e.instagram != null &&
                  e.instagram.video_id != null
                  ? e.instagram.video_id
                  : null;
              })
              .filter(function (e, t, n) {
                return n.indexOf(e) === t;
              });
          if (a.length > 1) return null;
          var i = a.length === 0 ? null : a[0];
          return { baseVideoID: e, instagramCustomizationVideoID: i };
        },
        { name: i.id + ".platformVideoIDsSelector" },
      ),
      b = r("adsCreateStoreSelector")(
        [r("AdsImageInfoStore")],
        function (t) {
          return r("AdsImageInfoStore").getFullSizeURL(t);
        },
        { name: i.id + ".imageURLStoreSelector" },
      ),
      v = u(
        [(c = r("adsUEditorAccountSelector")), f],
        function (t, n) {
          var e = o("AdsBulkValueUtils").getUniformValue(n, null);
          return r("isTruthy")(e)
            ? [
                o("AdsImageIDClasses").AdsImageID.fromAcountAndHash(
                  t.account_id,
                  e,
                ),
              ]
            : [];
        },
        { name: i.id + ".imageIDsFromHashSelector" },
      ),
      S = r("adsCreateMapSelector")(v, b, i.id + ".imageURLMapSelector"),
      R = u(
        [C],
        function (t) {
          var e = [];
          return (
            t &&
              t.baseVideoID != null &&
              t.baseVideoID !== "" &&
              e.push(t.baseVideoID),
            t &&
              t.instagramCustomizationVideoID != null &&
              t.instagramCustomizationVideoID !== "" &&
              e.push(t.instagramCustomizationVideoID),
            e
          );
        },
        { name: i.id + ".videoIDsSelector" },
      ),
      L = r("adsCreateMapSelector")(R, y, i.id + ".videoInfoMapSelector"),
      E = u(
        [
          c,
          S,
          h,
          C,
          g,
          L,
          f,
          _,
          r("adsUEditorAdPlainObjectsForSelectedAdgroupsSelector"),
        ],
        function (t, n, a, l, s, u, c, d, m) {
          if (l == null)
            return r("LoadObject").empty({ creatorModuleID: i.id });
          var e =
              l.baseVideoID != null && l.baseVideoID !== ""
                ? u.get(l.baseVideoID)
                : null,
            p =
              l.instagramCustomizationVideoID != null &&
              l.instagramCustomizationVideoID !== ""
                ? u.get(l.instagramCustomizationVideoID)
                : null;
          if (
            (e && e.loadState !== r("AdsLoadState_LEGACY").LOADED) ||
            (p && p.loadState !== r("AdsLoadState_LEGACY").LOADED)
          ) {
            var _ = e == null ? void 0 : e.error;
            return e &&
              e.loadState === r("AdsLoadState_LEGACY").ERROR &&
              _ != null
              ? r("LoadObject").withError(_, { creatorModuleID: i.id })
              : r("LoadObject").loading({ creatorModuleID: i.id });
          }
          var f = null;
          if (m && m.length > 0) {
            var g,
              h = r("firstx")(m).adgroup;
            f =
              (g = h.creative) == null ||
              (g = g.object_story_spec) == null ||
              (g = g.video_data) == null
                ? void 0
                : g.video_thumbnail_source;
          }
          var y;
          if (e) {
            var C = o("AdsBulkValueUtils").getUniformValue(c, null),
              b = o("AdsBulkValueUtils").getUniformValue(d, null);
            if (r("isFalsey")(b) && r("isTruthy")(C)) {
              var v = o("AdsImageIDClasses").AdsImageID.fromAcountAndHash(
                  t.account_id,
                  C,
                ),
                S = n.get(v);
              if (S != null && S.isLoading())
                return r("LoadObject").loading({ creatorModuleID: i.id });
              S != null &&
                S.hasValue() &&
                (b = S == null ? void 0 : S.getValueEnforcing());
            }
            var R = o("AdsBulkValueUtils").getUniformValue(s, null);
            (R != null &&
              R instanceof r("immutable").List &&
              (R = R.map(String).toArray()),
              (y = {
                captionIDs: R || [],
                format: "video",
                thumbnailUrl: b,
                thumbnailSource: f,
                video: e,
              }));
          }
          var L;
          if (p) {
            var E = null,
              k = null,
              I,
              T = o("AdsBulkValueUtils").getUniformValue(a, null);
            (T != null &&
              T.instagram != null &&
              ((E = T.instagram.image_url),
              (k = T.instagram.thumbnail_source),
              (I = T.instagram.caption_ids)),
              I != null &&
                I instanceof r("immutable").List &&
                (I = I.map(String).toArray()),
              (L = {
                captionIDs: I || [],
                format: "video",
                thumbnailUrl: E,
                video: p,
                thumbnailSource: k,
              }));
          }
          return r("LoadObject").withValue(
            { baseVideo: y, instagramCustomizationVideo: L },
            { creatorModuleID: i.id },
          );
        },
        { name: i.id + ".adsUEditorAdgroupVideosSelector" },
      ),
      k = u(
        [
          r("adsUEditorODAXTranslatedObjectivesForSelectedAdgroupsSelector"),
          (s = o("AdsPlacementAssetCustomizationSelectors"))
            .candidateAssetGroupSelector,
          s.adsUEditorAdgroupPlacementAssetCustomizationTypeSelector,
          s.pacConfigSelector,
          C,
          L,
          c,
          r("adsUEditorPlacementCustomizationCanUseMixedFormatsSelector"),
        ],
        function (t, n, a, l, s, u, c, d) {
          if (s == null)
            return r("LoadObject").empty({ creatorModuleID: i.id });
          var e = a === o("PlacementAssetCustomizationTypes").PAC_PHASE_1,
            m = a === o("PlacementAssetCustomizationTypes").PAC_PHASE_2,
            p = [];
          (s.baseVideoID != null &&
            s.baseVideoID !== "" &&
            p.push(l.basePlacementGroup),
            ((s.instagramCustomizationVideoID != null &&
              s.instagramCustomizationVideoID !== "") ||
              e) &&
              l.customizationPlacementGroups.length > 0 &&
              p.push(l.customizationPlacementGroups[0]));
          var _, f, g;
          if (m && p.length === 1 && n != null) {
            _ = o(
              "AdsPlacementAssetUtils",
            ).getFilteredVideoSupportedAssetGroups(n.assetGroups, d);
            var h = s.baseVideoID != null ? u.get(s.baseVideoID) : null,
              y;
            if (h) {
              var C, b, v;
              ((y = _.filter(function (e) {
                var n = o("AdsPlacementAssetUtils").getPlacementsFromAssetGroup(
                    e,
                  ),
                  a = o("AdsBulkValueUtils").getUniformValue(
                    t,
                    r("AdsAPIObjectives").NONE,
                  ),
                  i = o(
                    "AdsPlacementAssetValidationUtils",
                  ).getPlacementsCompatibleWithVideo(
                    h,
                    r("nullthrows")(n),
                    a,
                    c.capabilities,
                  );
                return i.size === n.size;
              })),
                (f = (v = r("immutable")).Map(
                  ((C = {}), (C[p[0]] = v.List(y)), C),
                )),
                (g = v.Map(((b = {}), (b[p[0]] = v.List(_)), b))));
            }
          }
          return r("LoadObject").withValue(
            {
              assetGroups: o(
                "AdsPlacementAssetCustomizationTypes",
              ).sortAssetGroupsByPreferredOrder(_ || []),
              placementAssetCustomizationType: a,
              labels: r("immutable").List(p),
              validAssetGroupsByAsset: f || r("immutable").Map(),
              assetGroupsByAsset: g || r("immutable").Map(),
            },
            { creatorModuleID: i.id },
          );
        },
        { name: i.id + ".nonAssetFeedAdgroupInfoSelector" },
      ),
      I = u(
        [k],
        function (t) {
          if (t.isEmpty()) return m;
          var e = t.getValueEnforcing();
          return e.validAssetGroupsByAsset;
        },
        {
          name:
            i.id +
            ".adsUEditorAdgroupVideoNonAssetFeedValidAssetGroupsByAssetSelector",
        },
      ),
      T = u(
        [k, E],
        function (t, n) {
          if (n.isLoading() || t.isLoading())
            return r("LoadObject").loading({ creatorModuleID: i.id });
          if (n.isEmpty() || t.isEmpty())
            return r("LoadObject").withValue(!1, { creatorModuleID: i.id });
          if (n.hasError())
            return r("LoadObject").withError(n.getErrorEnforcing(), {
              creatorModuleID: i.id,
            });
          var e = n.getValueEnforcing(),
            o = e.baseVideo;
          return o == null
            ? r("LoadObject").withValue(!1, { creatorModuleID: i.id })
            : r("LoadObject").withValue(!0, { creatorModuleID: i.id });
        },
        {
          name:
            i.id +
            ".adsUEditorAdgroupVideoPACCanRenderFromNonAssetFeedSelector",
        },
      ),
      D = u(
        [
          c,
          T,
          r("adsUEditorAdPlainObjectsForSelectedAdgroupsSelector"),
          k,
          s.pacConfigSelector,
          E,
        ],
        function (t, n, a, l, s, u) {
          if (n.isLoading() || u.isLoading() || l.isLoading())
            return r("LoadObject").loading({ creatorModuleID: i.id });
          if (u.hasError())
            return r("LoadObject").withError(u.getErrorEnforcing(), {
              creatorModuleID: i.id,
            });
          if (!n.getValueEnforcing() || u.isEmpty() || l.isEmpty())
            return r("LoadObject").withError(
              r("err")(
                "Not eligible to render placement asset selector from non asset feed",
              ),
              { creatorModuleID: i.id },
            );
          var e = t.account_id,
            c = u.getValueEnforcing(),
            d = c.baseVideo;
          if (d == null)
            return r("LoadObject").withError(
              r("err")(
                "An initial video must be selected to use the placement asset selector",
              ),
              { creatorModuleID: i.id },
            );
          var m = {};
          return (
            d && (m[s.basePlacementGroup] = d),
            c.instagramCustomizationVideo &&
              (m[
                o(
                  "AdsPlacementAssetCustomizationTypes",
                ).AdsPlacementAssetGroups.INSTAGRAM
              ] = c.instagramCustomizationVideo),
            r("LoadObject").withValue(
              babelHelpers.extends(
                {
                  accountID: e,
                  adgroupIDs: a.map(function (e) {
                    return e.adgroup.id;
                  }),
                  campaignIDs: a.map(function (e) {
                    return e.campaign.id;
                  }),
                  assets: r("immutable").Map(m),
                },
                l.getValueEnforcing(),
                {
                  basePlacementGroup: s.basePlacementGroup,
                  customizationPlacementGroups: s.customizationPlacementGroups,
                },
              ),
              { creatorModuleID: i.id },
            )
          );
        },
        { name: i.id + ".adsUEditorAdgroupVideoPACNonAssetFeedSelector" },
      );
    ((l.adsUEditorAdgroupVideosSelector = E),
      (l.nonAssetFeedAdgroupInfoSelector = k),
      (l.adsUEditorAdgroupVideoNonAssetFeedValidAssetGroupsByAssetSelector = I),
      (l.adsUEditorAdgroupVideoPACCanRenderFromNonAssetFeedSelector = T),
      (l.adsUEditorAdgroupVideoPACNonAssetFeedSelector = D));
  },
  98,
);
