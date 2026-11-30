__d(
  "PerformanceSummaryLoggingUtils",
  [
    "$InternalEnum",
    "AdsInterfacesLogger",
    "PerformanceSummaryFunnelContextUtils",
    "SYDActionTypesEnum",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (e = n("$InternalEnum")).Mirrored([
        "CallToAction",
        "ChangeActiveMetric",
        "ChangeSelectedMetrics",
        "Condense",
        "Customize",
        "Expand",
        "Navigate",
        "SeeAll",
        "Edit",
        "CopyPrompt",
      ]),
      u = e.Mirrored([
        "LineChart",
        "LineChartRenderGeo",
        "LineChartRenderVega",
        "MultipleObjectives",
        "NoData",
        "MultipleAttributions",
        "IsDraft",
        "HoverCard",
      ]),
      c = e({
        Fallback: "fallback",
        Initial: "initial",
        StateChange: "state_change",
      });
    function d(e) {
      return e ? u.LineChart : u.NoData;
    }
    var m = e({ Geo: "geo", Vega: "vega" });
    function p(e) {
      return e ? m.Vega : m.Geo;
    }
    function _(e) {
      var t,
        n,
        a = e.accountID,
        i = e.draftCount,
        l = e.enabledWidgetNames,
        s = e.eventSource,
        u = e.objectIDs,
        c = e.objectLevel,
        d = e.pane,
        m = e.publishedCount,
        p = u.length,
        _ = a == null ? {} : ((t = {}), (t.ad_account_id = a), t),
        f = JSON.stringify({
          selection_mode: o(
            "PerformanceSummaryFunnelContextUtils",
          ).getPerformanceSummarySelectionMode(p, m + i),
          published_count: m,
          draft_count: i,
          enabled_widget_names: l,
          enabled_widget_count: l.length,
        });
      r("AdsInterfacesLogger").log({
        eventCategory: "performance_summary",
        eventName: "performance_summary.page_impression",
        data: babelHelpers.extends(
          {},
          _,
          ((n = {}),
          (n.event_source = s),
          (n.object_level = c),
          (n.object_ids = u),
          (n.item_count = p),
          (n.selected_pane = d),
          (n.metadata = f),
          n),
        ),
      });
    }
    function f(e) {
      var t,
        n,
        o,
        a = e.accountID,
        i = e.availablePanes,
        l = e.eventType,
        s = e.objectLevel,
        u = e.previousPane,
        c = e.selectedPane,
        d = u == null ? {} : ((t = {}), (t.previous_view_type = u), t);
      r("AdsInterfacesLogger").log({
        eventCategory: "performance_summary",
        eventName: "performance_summary.pane_state_impression",
        data: babelHelpers.extends(
          ((n = {}),
          (n.ad_account_id = a),
          (n.account_insights_available_tabs = i),
          (n.custom_event_type = l),
          (n.object_level = s),
          n),
          d,
          ((o = {}), (o.selected_pane = c), o),
        ),
      });
    }
    function g(e) {
      var t,
        n,
        a = e.accountID,
        i = e.draftCount,
        l = e.eventSource,
        s = e.objectIDs,
        u = e.objectLevel,
        c = e.publishedCount,
        d = c + i,
        m = a == null ? {} : ((t = {}), (t.ad_account_id = a), t),
        p = JSON.stringify({
          selection_mode: o(
            "PerformanceSummaryFunnelContextUtils",
          ).getPerformanceSummarySelectionMode(s.length, d),
          effective_count: d,
        });
      r("AdsInterfacesLogger").log({
        eventCategory: "user_action",
        eventName: "ads_manager_insights_tray_render",
        data: babelHelpers.extends(
          {},
          m,
          ((n = {}),
          (n.event_source = l),
          (n.object_level = u),
          (n.object_ids = s),
          (n.item_count = s.length),
          (n.metadata = p),
          n),
        ),
      });
    }
    function h(e) {
      var t;
      r("AdsInterfacesLogger").log({
        eventCategory: "performance_summary",
        eventName: "performance_summary.flex_group_impression",
        data: ((t = {}), (t.flex_group = e), t),
      });
    }
    function y(e, t, n) {
      var o;
      r("AdsInterfacesLogger").log({
        eventCategory: "performance_summary",
        eventName: "performance_summary.impression",
        data: babelHelpers.extends(
          {},
          t,
          ((o = {}), (o.component_name = e), (o.object_ids = n), o),
        ),
      });
    }
    function C(e, t, n) {
      var o,
        a = e ? u.LineChartRenderVega : u.LineChartRenderGeo;
      r("AdsInterfacesLogger").log({
        eventCategory: "performance_summary",
        eventName: "performance_summary.impression",
        data:
          ((o = {}),
          (o.custom_event_type = a),
          (o.duration = Math.round(t)),
          (o.experiment_variant = p(e)),
          (o.message_id = n),
          o),
      });
    }
    function b(e, t) {
      var n;
      r("AdsInterfacesLogger").log({
        eventCategory: "performance_summary",
        eventName: "performance_summary.error",
        data:
          ((n = {}),
          (n.component_name = e),
          (n.message = t.message),
          (n.stack_trace = t.stack),
          n),
      });
    }
    function v(e, t, n, o, a) {
      var i;
      r("AdsInterfacesLogger").log({
        eventCategory: "performance_summary",
        eventName: "performance_summary.click",
        data: babelHelpers.extends(
          {},
          o,
          ((i = {}),
          (i.component_name = e),
          (i.custom_event_type = t),
          (i.action_type = n
            ? r("SYDActionTypesEnum").VALUABLE
            : r("SYDActionTypesEnum").NEUTRAL),
          (i.object_ids = a),
          i),
        ),
      });
    }
    ((l.PerformanceSummaryEventTypesEnum = s),
      (l.PerformanceSummaryInsightsImpressionEventTypesEnum = u),
      (l.PerformanceSummaryPaneStateEventTypesEnum = c),
      (l.getLineChartImpressionEventType = d),
      (l.PerformanceSummaryLineChartRendererVariantEnum = m),
      (l.getLineChartRendererVariant = p),
      (l.logPageImpression = _),
      (l.logPaneStateImpression = f),
      (l.logTrayRender = g),
      (l.logFlexVerticalImpression = h),
      (l.logImpression = y),
      (l.logChartRenderTiming = C),
      (l.logError = b),
      (l.logClick = v));
  },
  98,
);
