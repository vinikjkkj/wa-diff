__d(
  "AdsMidFlightRecommendationLoggingUtils",
  [
    "AdsInterfacesLogger",
    "AdsPerformanceSummaryTypes",
    "PerformanceSummaryLoggingUtils",
    "SYDEventTypesEnum",
    "SYDUnifiedLoggingUtils",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (e || (e = o("react"))).useEffect;
    function u(e) {
      r("AdsInterfacesLogger").log({
        eventCategory: "midflight_recommendations",
        eventName: "midflight_click",
        data: e,
      });
    }
    function c(e) {
      r("AdsInterfacesLogger").log({
        eventCategory: "midflight_recommendations",
        eventName: "midflight_load",
        data: e,
      });
    }
    function d(e) {
      r("AdsInterfacesLogger").log({
        eventCategory: "midflight_recommendations",
        eventName: "midflight_visible",
        data: e,
      });
    }
    function m(e, t, n, r, o) {
      var a = {
        component_name: e,
        custom_event_type: "drop_off",
        event_source: t,
        message_id: n,
        message: r,
        www_request_id: o,
      };
      u(a);
    }
    function p(e, t, n, r, o, a) {
      var i = {
        component_name: e,
        custom_event_type: "drop_off",
        event_source: t,
        recommendation_type: n,
        recommendation_hash_string: r,
        message_id: o,
        message: a,
      };
      u(i);
    }
    function _(e, t, n, r, o) {
      var a = {
        component_name: e,
        custom_event_type: "impression",
        event_source: t,
        message_id: n,
        message: r,
        www_request_id: o,
      };
      c(a);
    }
    function f(e, t, n) {
      var r = { hash: n };
      y("learn_more", t, e, JSON.stringify(r));
    }
    function g(e, t) {
      var n;
      switch (t) {
        case "account_overview":
        case "guidance_hub_v3":
          o("SYDUnifiedLoggingUtils").logClick(
            "GuidanceHubV3",
            r("SYDEventTypesEnum").CallToAction,
            !0,
            e,
            ((n = {}),
            (n.message = "potential_duplicate_event_open_resolution"),
            n),
          );
          break;
        case "performance_summary":
          o("PerformanceSummaryLoggingUtils").logClick(
            o("AdsPerformanceSummaryTypes").PerformanceSummaryWidgetNamesEnum
              .Recommendations,
            o("PerformanceSummaryLoggingUtils").PerformanceSummaryEventTypesEnum
              .CallToAction,
            !0,
            { message_id: e },
          );
          break;
        default:
          break;
      }
    }
    function h(e, t, n, r, o, a) {
      (y(
        "open_resolution",
        P(t, "account_row"),
        e,
        JSON.stringify({ cta_level: r, hash: n, recommendation_source: t }),
        o,
        a,
      ),
        g(e, t));
    }
    function y(e, t, n, r, o, a) {
      var i = {
        component_name: e,
        custom_event_type: "navigation",
        event_source: t,
        message_id: n,
        message: r,
        www_request_id: o,
        button_type: a,
      };
      u(i);
    }
    function C(e, t, n, r) {
      var o = {
        component_name: e,
        custom_event_type: "error",
        event_source: t,
        message_id: n,
        message: r,
      };
      c(o);
    }
    function b(e, t, n, r, o) {
      var a = {
        component_name: "pause_and_publish",
        custom_event_type: "resolution",
        event_source: e,
        message_id: t,
        message: n,
        www_request_id: r,
        recommendation_hash_string: o,
      };
      u(a);
    }
    function v(e, t, n, r, o) {
      var a = {
        component_name: "pause_and_publish",
        custom_event_type: "resolution",
        event_source: e,
        recommendation_type: t,
        recommendation_hash_string: n,
        message_id: r,
        message: o,
      };
      u(a);
    }
    function S(e, t, n, r, o) {
      var a = {
        component_name: "pause_and_publish",
        custom_event_type: "resolution",
        event_source: e,
        message_id: n,
        current_action_ads_count: t,
        message: r,
        www_request_id: o,
      };
      u(a);
    }
    function R(e, t, n, r, o) {
      u({
        component_name: "batch_resolution_flow",
        custom_event_type: "resolution",
        event_source: e,
        recommendation_type: t,
        recommendation_hash_string: n,
        current_action_ads_count: r,
        message: o,
      });
    }
    function L(e, t, n, r, o) {
      u({
        component_name: "modal",
        custom_event_type: "resolution",
        button_type: "duplicate_as_draft",
        event_source: e,
        recommendation_type: t,
        recommendation_hash_string: n,
        current_action_ads_count: r,
        message: o,
      });
    }
    function E(e, t, n, r, o, a, i) {
      c({
        component_name: "batch_resolution_flow",
        custom_event_type: "impression",
        event_source: e,
        recommendation_type: t,
        recommendation_hash_string: n,
        current_action_ads_count: r,
        message: o,
        www_request_id: a,
        view_type: i,
      });
    }
    function k(e, t, n, r) {
      var o = {
        component_name: "one_click_resolution",
        custom_event_type: "edit",
        event_source: e,
        message_id: t,
        message: n,
        www_request_id: r,
      };
      u(o);
    }
    function I(e, t) {
      var n = {
        component_name: "guidance_card",
        custom_event_type: "navigation",
        event_source: e,
        message: t,
      };
      u(n);
    }
    function T(e, t, n) {
      var r = {
        component_name: e,
        custom_event_type: "navigation",
        event_source: "resolution_view",
        message_id: n,
        message: t,
      };
      u(r);
    }
    function D(e, t) {
      u({
        component_name: "select_all",
        custom_event_type: "edit",
        event_source: e,
        message: t,
      });
    }
    function x(e, t) {
      u({
        component_name: "select_single",
        custom_event_type: "edit",
        event_source: e,
        message: t,
      });
    }
    function $(e, t, n, r) {
      s(
        function () {
          _(e, t, n, r);
        },
        [e, t, r, n],
      );
    }
    function P(e, t) {
      switch (e) {
        case "performance_summary":
          return "performance_summary";
        case "delivery_column":
          return "delivery_column";
        case "anomaly_detection_inspect_side_panel":
          return "anomaly_detection_inspect_side_panel";
        case "anomaly_detection_hovercard":
          return "anomaly_detection_hovercard";
        case "actions_column":
        case "recommendation_column":
          return "recommendation_column";
        case "os_score_hovercard":
        case "ads_manager_table":
          return "ads_manager_table";
        case "account_overview":
        case "guidance_hub_v3":
          return "start_your_day";
        default:
          return t;
      }
    }
    function N(e) {
      u(
        babelHelpers.extends({}, e, {
          custom_event_type: "navigation",
          event_source: "delivery_column",
          component_name: "delivery_column",
        }),
      );
    }
    function M(e) {
      u(
        babelHelpers.extends({}, e, {
          custom_event_type: "navigation",
          event_source: "delivery_column",
        }),
      );
    }
    function w(e, t) {
      u({
        component_name: "toggle",
        custom_event_type: "edit",
        event_source: e,
        message: t,
      });
    }
    function A(e, t) {
      u({
        component_name: "data_source",
        custom_event_type: "navigation",
        recommendation_type: e,
        message: t,
      });
    }
    ((l.logDropOff = m),
      (l.logDropOffWithRecommendationType = p),
      (l.logImpression = _),
      (l.logLearnMoreClick = f),
      (l.logGuidanceCardCTAClick = h),
      (l.logNavigation = y),
      (l.logLoadingError = C),
      (l.logPublish = b),
      (l.logPublishWithRecommendationType = v),
      (l.logPublishWithAdCount = S),
      (l.logBatchResolutionPublish = R),
      (l.logBatchResolutionDuplicateAsDraft = L),
      (l.logBatchResolutionImpression = E),
      (l.logOCREditSectionClick = k),
      (l.logLineClampToggle = I),
      (l.logFilterCardToggle = T),
      (l.logGuidanceModalSelectAll = D),
      (l.logGuidanceModalSelectSingle = x),
      (l.useMidFlightImpressionLogger = $),
      (l.getEventSourceFromRecommendationSource = P),
      (l.logDeliveryColumnInteraction = N),
      (l.logHoverCardCTAClick = M),
      (l.logGuidanceModalInclude = w),
      (l.logDataSourceClick = A));
  },
  98,
);
