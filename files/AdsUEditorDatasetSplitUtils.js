__d(
  "AdsUEditorDatasetSplitUtils",
  [
    "AdsAPIObjectives",
    "AdsPromotedObjectTypes",
    "AdsUEditorDatasetSplitLightweightUtils",
    "SignalsOptimizationSourceContainer",
    "SignalsStatusEnum",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e, t) {
      var n = new Map();
      try {
        e == null ||
          e.forEach(function (e) {
            var o = e.dataset;
            if (o != null && !(t != null && o.dataset_type !== t)) {
              var a = o.dataset_id,
                i = o.is_unavailable,
                l = o.last_fired_time,
                s = o.name,
                u = o.retailer_business_name;
              if (a != null && s != null) {
                var c,
                  d = new (r("SignalsOptimizationSourceContainer"))(
                    a,
                  ).fromPixelRawData({
                    id: a,
                    isUnavailable: !!i,
                    lastFiredTime:
                      (c = l == null ? void 0 : l.toString()) != null ? c : "",
                    name: s,
                    serverLastFiredTime: "",
                  });
                ((d.bizAccountOwnerName = u), n.set(a, d));
              }
            }
          });
      } catch (e) {
        return new Map();
      }
      return n;
    }
    function u(e, t) {
      return e.mergeWith(function (e, t) {
        var n,
          r = e.clone();
        return (
          (r.id = t.id),
          (r.isUnavailable = t.isUnavailable),
          (r.lastFiredTime = t.lastFiredTime),
          (r.name = t.name),
          (r.bizAccountOwnerName =
            (n = t.bizAccountOwnerName) != null ? n : e.bizAccountOwnerName),
          r
        );
      }, r("immutable").Map(t));
    }
    function c(e) {
      return (
        e === r("AdsPromotedObjectTypes").PIXEL ||
        e === r("AdsPromotedObjectTypes").WEB_AND_APP ||
        e === r("AdsPromotedObjectTypes").MOBILE_APP ||
        e === r("AdsPromotedObjectTypes").WEBSITE ||
        e === r("AdsPromotedObjectTypes").WEBSITE_AND_IN_STORE
      );
    }
    function d(e, t) {
      return !(
        !o(
          "AdsUEditorDatasetSplitLightweightUtils",
        ).isDatasetSplitAccountEligible() ||
        !c(e) ||
        t == null ||
        t.length <= 0
      );
    }
    function m(e, t, n) {
      if (e == null) return null;
      var r = d(t, n);
      if (!r) return null;
      var o =
        n == null
          ? void 0
          : n.find(function (t) {
              var n = t.dataset;
              return (n == null ? void 0 : n.dataset_id) === e;
            });
      return o == null ? null : o;
    }
    function p(e, t, n) {
      if (
        !o(
          "AdsUEditorDatasetSplitLightweightUtils",
        ).isDatasetSplitAccountEligible() ||
        e == null
      )
        return null;
      if (
        t === o("AdsAPIObjectives").LINK_CLICKS ||
        t === o("AdsAPIObjectives").OUTCOME_AWARENESS
      ) {
        var r =
          n == null
            ? void 0
            : n.find(function (t) {
                var n = t.dataset;
                return (n == null ? void 0 : n.dataset_id) === e;
              });
        return r;
      }
      return null;
    }
    function _(e, t) {
      var n = e ? e.asMutable() : r("immutable").List().asMutable(),
        o = e
          ? new Set(
              e.map(function (e) {
                return e.id;
              }),
            )
          : new Set();
      for (var a of t.entries()) {
        var i,
          l = a[0],
          s = a[1];
        o.has(l) ||
          n.push({
            id: l,
            cluster: { app: null, dataSetID: l, pixelID: l },
            name: (i = s.name) != null ? i : "",
            displayID: s.id,
            status: r("SignalsStatusEnum").ACTIVE,
            isDatasetSplit: !0,
          });
      }
      return n.asImmutable();
    }
    function f(e, t, n, r) {
      if (
        !o(
          "AdsUEditorDatasetSplitLightweightUtils",
        ).isDatasetSplitAccountEligible()
      )
        return null;
      if (
        (t === o("AdsAPIObjectives").LINK_CLICKS ||
          t === o("AdsAPIObjectives").OUTCOME_AWARENESS) &&
        r !== "" &&
        e != null
      ) {
        var a = p(e, t, n);
        return a;
      }
      return null;
    }
    function g(e, t) {
      var n = o(
          "AdsUEditorDatasetSplitLightweightUtils",
        ).extractFilterPairsFromPixelSplits(e, t),
        r = o(
          "AdsUEditorDatasetSplitLightweightUtils",
        ).getMatchingAppDatasetSplitIdsByFilterPairs(n, t);
      return r.length > 0 ? r[0] : null;
    }
    function h(e, t) {
      var n = o(
          "AdsUEditorDatasetSplitLightweightUtils",
        ).extractFilterPairsFromPixelSplits(e, t),
        r = o(
          "AdsUEditorDatasetSplitLightweightUtils",
        ).getMatchingOfflineDatasetSplitIdsByFilterPairs(n, t);
      return r.length > 0 ? r[0] : null;
    }
    function y(e) {
      if (
        !o(
          "AdsUEditorDatasetSplitLightweightUtils",
        ).isDatasetSplitAccountEligible()
      )
        return {
          datasetSplitPixelMap: r("immutable").Map(),
          datasetSplitOfflineMap: r("immutable").Map(),
        };
      var t = e != null && e.hasValue() ? e.getValue() : [];
      return {
        datasetSplitPixelMap: r("immutable").Map(s(t, "PIXEL")),
        datasetSplitOfflineMap: r("immutable").Map(s(t, "OFFLINE")),
      };
    }
    function C(e, t, n) {
      return e === r("AdsAPIObjectives").LINK_CLICKS ||
        e === r("AdsAPIObjectives").OUTCOME_AWARENESS
        ? n
        : e === r("AdsAPIObjectives").OUTCOME_SALES
          ? o("AdsUEditorDatasetSplitLightweightUtils").getPixelDatasetSplitIds(
              t,
            )
          : null;
    }
    function b(e, t) {
      var n = new Map(),
        r = new Set(),
        o = new Set(e);
      t.forEach(function (e) {
        var t;
        (t = e.dataset_splits) == null ||
          t.forEach(function (e) {
            var t = e.filter_value,
              a = e.id;
            a != null && t != null && (n.set(a, t), o.has(a) && r.add(t));
          });
      });
      var a = new Map();
      return (
        e.forEach(function (e) {
          var t;
          a.set(e, (t = n.get(e)) != null ? t : "");
        }),
        t.forEach(function (e) {
          var t,
            n,
            o,
            i = (t = e.dataset) == null ? void 0 : t.dataset_id;
          if (i != null) {
            var l =
              (n =
                (o = e.dataset_splits) == null
                  ? void 0
                  : o.filter(function (e) {
                      return e.filter_value != null && r.has(e.filter_value);
                    })) != null
                ? n
                : [];
            if (l.length > 0) {
              var s = l
                .map(function (e) {
                  return e.filter_value;
                })
                .filter(Boolean);
              s.length > 0 && a.set(i, s.join(", "));
            }
          }
        }),
        a.size > 0 ? a : void 0
      );
    }
    function v(e, t, n) {
      return e == null || t == null || t.length === 0
        ? null
        : o(
            "AdsUEditorDatasetSplitLightweightUtils",
          ).getMatchingAppAndOfflineSplitIDs(t, n);
    }
    ((l.extractFilterPairsByDatasetId = (e = o(
      "AdsUEditorDatasetSplitLightweightUtils",
    )).extractFilterPairsByDatasetId),
      (l.extractFilterPairsFromPixelSplits =
        e.extractFilterPairsFromPixelSplits),
      (l.getMatchingAppAndOfflineSplitIDs = e.getMatchingAppAndOfflineSplitIDs),
      (l.getMatchingAppDatasetSplitIdsByFilterPairs =
        e.getMatchingAppDatasetSplitIdsByFilterPairs),
      (l.getMatchingOfflineDatasetSplitIdsByFilterPairs =
        e.getMatchingOfflineDatasetSplitIdsByFilterPairs),
      (l.getPixelDatasetSplitIds = e.getPixelDatasetSplitIds),
      (l.isDatasetSplitAccountEligible = e.isDatasetSplitAccountEligible),
      (l.getFilterPairKey = e.getFilterPairKey),
      (l.getDatasetSplitContainerMap = s),
      (l.mergeDatasetSplitContainers = u),
      (l.isDatasetEligible = d),
      (l.getMatchingDatasetSplits = m),
      (l.getMatchingDatasetSplitsWithObjective = p),
      (l.updateSourcesWithDatasetsFor3PSO = _),
      (l.getMatchingDatasetSplit = f),
      (l.getMatchingAppDatasetSplitIdFromPixelSplits = g),
      (l.getMatchingOfflineDatasetSplitIdFromPixelSplits = h),
      (l.getDatasetSplitMaps = y),
      (l.getDatasetSplitIdsByObjective = C),
      (l.buildDatasetSplitLabelMap = b),
      (l.resolveMatchingSplitIDs = v));
  },
  98,
);
