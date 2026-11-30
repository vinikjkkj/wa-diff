__d(
  "AdsCreativeFlexMediaPickerUtils",
  [
    "AdsAutomatedAdSpecMutationReason",
    "AdsAutomatedAdSpecMutationUseCaseName",
    "AdsCreativeFlexConstants",
    "AdsCreativeFlexDataProvider",
    "AdsCreativeFlexLoggingUtils",
    "AdsCreativeFlexTypes",
    "AdsCreativeFlexWHMediaUtils",
    "AdsRelatedMediaGroupingUtils",
    "AdsUEditorAdgroupSetCreativeFlexRelatedMediaSpecAction",
    "adsAutomatedAdSpecMutation",
    "immutable",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return e.isDefaultSelected === !1 ||
        e.selection === o("AdsCreativeFlexTypes").RelatedMediaSelection.OPT_OUT
        ? o("AdsCreativeFlexTypes").RelatedMediaSelection.OPT_OUT
        : o("AdsCreativeFlexTypes").RelatedMediaSelection.OPT_IN;
    }
    var s = "CreativeFlexGbmDropRanker";
    function u(e, t, n) {
      var a,
        i = (a = r("qex")._("5590")) != null ? a : 0;
      if (i <= 0) return !0;
      var l = 0,
        u = 0;
      if (
        (t.forEach(function (e) {
          e.ranker === s &&
            e.rank_score != null &&
            ((l += e.rank_score), (u += 1));
        }),
        u === 0)
      )
        return !0;
      var c = l / u;
      return c < i
        ? (o("AdsCreativeFlexLoggingUtils").logDefaultOnBelowRankerThreshold(
            e,
            t,
            c,
            i,
            n,
          ),
          !1)
        : !0;
    }
    function c(t, n, a, l, s) {
      var c, m;
      s === void 0 && (s = "media_picker_mvp");
      var p = d(a),
        _ = p.reduce(function (e, t) {
          return e.concat(t);
        }, []),
        f = r("AdsCreativeFlexDataProvider")(),
        g = f.pendingV2IRelatedMediaMap,
        h = f.pendingWHRelatedMediaMap,
        y =
          t.length > 0 && (c = h == null ? void 0 : h.get(String(t[0]))) != null
            ? c
            : null,
        C =
          t.length > 0 && (m = g == null ? void 0 : g.get(String(t[0]))) != null
            ? m
            : null,
        b =
          y != null || C != null
            ? (y != null ? y : r("immutable").OrderedMap()).merge(
                C != null ? C : r("immutable").OrderedMap(),
              )
            : null,
        v = o(
          "AdsRelatedMediaGroupingUtils",
        ).isInRelatedMediaGroupingExperiment(),
        S =
          !v && b != null && b.size > 0
            ? o("AdsCreativeFlexWHMediaUtils").mergeRecommendedWithCachedWH(
                _,
                b,
              )
            : _,
        R = o("AdsRelatedMediaGroupingUtils").isRelatedMediaGroupingQEEnabled(
          !0,
        )
          ? S
          : S.slice(
              0,
              o("AdsCreativeFlexConstants").RELATED_MEDIA_DEFAULT_COUNT,
            );
      return !R.some(function (t) {
        return e(t) !== o("AdsCreativeFlexTypes").RelatedMediaSelection.OPT_OUT;
      }) || !u(t[0], R, s)
        ? !1
        : (o("adsAutomatedAdSpecMutation").maybeHandleAutomatedAdSpecMutation(
            !0,
            {
              useCaseName: r("AdsAutomatedAdSpecMutationUseCaseName")
                .ADS_ADGROUP_SET_CREATIVE_FLEX_RELATED_MEDIA_DEFAULT_ON_MEDIA_PICKER,
              adgroupIDs: [].concat(t),
              mutationFn: function () {
                r(
                  "AdsUEditorAdgroupSetCreativeFlexRelatedMediaSpecAction",
                ).dispatch(
                  {
                    adgroupIDs: t,
                    hostID: n,
                    relatedMediaMap: r("immutable").OrderedMap(
                      R.map(function (t) {
                        return [
                          t.id,
                          babelHelpers.extends({}, t, { selection: e(t) }),
                        ];
                      }),
                    ),
                    actionCategory: o("AdsCreativeFlexTypes").ActionCategory
                      .DEFAULT_ON,
                  },
                  {
                    line: "166",
                    module: "AdsCreativeFlexMediaPickerUtils.js",
                    moduleID: i.id,
                  },
                );
              },
              reasons: new Set([
                r("AdsAutomatedAdSpecMutationReason").PRODUCT_DEFAULTING,
              ]),
            },
          ),
          R.length > 0 &&
            o("AdsCreativeFlexLoggingUtils").logCreativeRelaxationDefaultOn(
              t[0],
              p,
              l != null ? l : !1,
              s,
              y,
              !1,
            ),
          !0);
    }
    function d(e) {
      if (e.hasValueWithoutError()) {
        var t = e.getValueEnforcing();
        return t != null ? t : r("immutable").OrderedMap();
      }
      return r("immutable").OrderedMap();
    }
    ((l.getCreativeFlexDefaultOnSelection = e),
      (l.meetsRankerDefaultOnThreshold = u),
      (l.dispatchCreativeFlexDefaultOn = c));
  },
  98,
);
