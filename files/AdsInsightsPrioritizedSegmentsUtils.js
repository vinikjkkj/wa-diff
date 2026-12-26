__d(
  "AdsInsightsPrioritizedSegmentsUtils",
  [
    "AdsDataAtom",
    "AdsMgmt2026H2CPExperimentUtils",
    "AdsMgmtTableRowType",
    "AdsObjectTypes",
    "AdsPEGroupConstants",
    "AdsPEListStore",
    "BinaryIndexedTree",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = [],
      u = 1,
      c = 2;
    function d(e, t) {
      return e == null
        ? null
        : t == null || t.length === 0
          ? e
          : [].concat(
              e,
              t.filter(function (t) {
                return !e.includes(t);
              }),
            );
    }
    var m = {
      monitorFlaggedIDs: void 0,
      prioritizedCollapsedKeys: void 0,
      prioritizedHighlightIDs: void 0,
    };
    function p(e) {
      var t = e.campaignGroupPage,
        n = e.campaignPage,
        a = e.isGroupingRendering,
        i = e.objectType,
        l = e.prioritizedData,
        s =
          i === r("AdsObjectTypes").CAMPAIGN_GROUP &&
          t === 0 &&
          l.enabled &&
          !a &&
          o(
            "AdsMgmt2026H2CPExperimentUtils",
          ).getShouldRenderNeedsAttentionSection(l.isBetaFeatureVisible);
      if (s)
        return {
          monitorFlaggedIDs: l.monitorFlaggedIDs,
          prioritizedCollapsedKeys: l.collapsedKeys,
          prioritizedHighlightIDs: d(l.ids, l.monitorFlaggedIDs),
        };
      var u = l.monitorFlaggedCampaignIDs;
      return i === r("AdsObjectTypes").CAMPAIGN &&
        n === 0 &&
        l.enabled &&
        !a &&
        u != null &&
        u.length > 0 &&
        o(
          "AdsMgmt2026H2CPExperimentUtils",
        ).getShouldRenderNeedsAttentionSection(l.isBetaFeatureVisible) &&
        o("AdsMgmt2026H2CPExperimentUtils").getShouldShowMonitorAgentReport()
        ? {
            monitorFlaggedIDs: u,
            prioritizedCollapsedKeys: l.collapsedKeys,
            prioritizedHighlightIDs: u,
          }
        : m;
    }
    function _(t, n) {
      var o,
        a = t.prioritizedHighlightIDs;
      if (a == null) return null;
      (e || (e = r("AdsDataAtom"))).isDispatching() &&
        (e || (e = r("AdsDataAtom"))).waitFor([
          r("AdsPEListStore").getDispatchToken(),
        ]);
      var i = t.breakdowns.length === 0 ? u : c;
      return f(
        r("AdsPEListStore").getIDsWithNulls(t),
        a,
        (o = t.prioritizedCollapsedKeys) != null ? o : [],
        i,
        n,
        t.monitorFlaggedIDs,
      );
    }
    function f(e, t, n, a, i, l) {
      var u = new Set(t),
        c = new Set(l != null ? l : []),
        d =
          l == null
            ? o("AdsPEGroupConstants").PRIORITIZED_HIGHLIGHTS_MAX
            : o("AdsPEGroupConstants").PRIORITIZED_HIGHLIGHTS_MAX_WITH_MONITORS,
        m = new Set();
      for (var p of e) p != null && c.has(p) && m.size < d && m.add(p);
      for (var _ of e)
        _ != null && !m.has(_) && u.has(_) && m.size < d && m.add(_);
      var f = [],
        g = [];
      for (var h of e) h != null && (m.has(h) ? f.push(h) : g.push(h));
      if (
        (f.length === 0 && g.length === 0) ||
        (f.length === 0 && t.length > 0)
      )
        return null;
      var y = function (t, l) {
          var e = {
              breakdownKey: "unit",
              breakdowns: s,
              filter: void 0,
              groupKey: t,
              groupType: null,
              groupObjectCount: l.length,
              rowType: o("AdsMgmtTableRowType").GROUP_HEADER,
            },
            u = [],
            c = r("BinaryIndexedTree").empty(0);
          return (
            n.includes(t) ||
              ((c = r("BinaryIndexedTree").uniform(l.length, a)),
              (u = l.map(function (e, t) {
                var n = i(e);
                return (c.set(t, n.rows.length), n);
              }))),
            { header: e, objectEntries: u, tree: c }
          );
        },
        C = [y(o("AdsPEGroupConstants").NEEDS_ATTENTION_GROUP_KEY, f)];
      return (
        g.length > 0 &&
          C.push(y(o("AdsPEGroupConstants").REST_OF_CAMPAIGNS_GROUP_KEY, g)),
        C
      );
    }
    ((l.unionMonitorFlaggedIDs = d),
      (l.getPrioritizedViewFields = p),
      (l.maybeBuildPrioritizedSegments = _),
      (l.buildPrioritizedSegments = f));
  },
  98,
);
