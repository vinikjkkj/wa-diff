__d(
  "AdsPFRGuidanceUnifiedEventLoggerUtils",
  [
    "AdsGuidanceUnifiedEventsChannel",
    "AdsGuidanceUnifiedEventsEvent",
    "AdsGuidanceUnifiedEventsLoggingUtils",
    "AdsGuidanceUnifiedEventsSurface",
    "AdsInlineTaggingLoggingUtils",
    "AdsPERouterHelper",
    "AdsUEditorPreflightRecommendationCIBGatingUtils",
    "CurrentAdAccount",
    "FBLogger",
    "md5",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "creation_and_editing";
    function s(t) {
      var n,
        a,
        i,
        l,
        s,
        u,
        c,
        d,
        m,
        p,
        _ = r("AdsPERouterHelper").isInitialized()
          ? r("AdsPERouterHelper").getRouteBuilder().getCurrentParams()
          : null;
      o("AdsGuidanceUnifiedEventsLoggingUtils").logGuidanceEvent({
        adObjectIDs: t.adObjectIDs,
        adObjectLevel: t.adObjectLevel,
        recommendationName: t.recommendationName,
        recommendationHash:
          (n =
            (a = t.recommendationHash) != null
              ? a
              : r("md5").apply(
                  void 0,
                  t.adObjectIDs.concat([String(t.recommendationName)]),
                )) != null
            ? n
            : "",
        message: t.message,
        wwwRequestID: t.wwwRequestID,
        qe_exposures: t.qe_exposures,
        component: t.component,
        widget: t.widget,
        adAccountID:
          (i =
            (l = _ == null ? void 0 : _.act) != null
              ? l
              : r("CurrentAdAccount").getID()) != null
            ? i
            : "0",
        recommendationSource:
          (s = _ == null ? void 0 : _.recommendation_source) != null
            ? s
            : "unspecified",
        surface: "ads_manager",
        recommendationType:
          (u = t.recommendationType) != null ? u : "pre_flight_recommendation",
        logLevel: "info",
        eventCategory: "impression",
        channel:
          (c = r("AdsGuidanceUnifiedEventsChannel").cast(
            (d = t.channel) != null ? d : e,
          )) != null
            ? c
            : "creation_and_editing",
        event:
          (m = r("AdsGuidanceUnifiedEventsEvent").cast(
            (p = t.event) != null ? p : "guidance_card_implicit_impression",
          )) != null
            ? m
            : "guidance_card_implicit_impression",
        featureVariant: t.featureVariant,
        account_os: t.account_os,
        os_lift: t.os_lift,
        os_version: t.os_version,
        os_score_map: t.os_score_map,
        frameworkCoverage: t.frameworkCoverage,
      });
    }
    function u(t) {
      var n,
        a,
        i,
        l,
        s,
        u,
        c,
        d,
        m,
        p,
        _ = r("AdsPERouterHelper").isInitialized()
          ? r("AdsPERouterHelper").getRouteBuilder().getCurrentParams()
          : null;
      o("AdsGuidanceUnifiedEventsLoggingUtils").logGuidanceEvent({
        adObjectIDs: t.adObjectIDs,
        adObjectLevel: t.adObjectLevel,
        recommendationName: t.recommendationName,
        recommendationHash:
          (n =
            (a = t.recommendationHash) != null
              ? a
              : r("md5").apply(
                  void 0,
                  t.adObjectIDs.concat([String(t.recommendationName)]),
                )) != null
            ? n
            : "",
        message: t.message,
        wwwRequestID: t.wwwRequestID,
        component: t.component,
        widget: t.widget,
        adAccountID:
          (i =
            (l = _ == null ? void 0 : _.act) != null
              ? l
              : r("CurrentAdAccount").getID()) != null
            ? i
            : "0",
        recommendationSource:
          (s = _ == null ? void 0 : _.recommendation_source) != null
            ? s
            : "unspecified",
        surface: "ads_manager",
        recommendationType:
          (u = t.recommendationType) != null ? u : "pre_flight_recommendation",
        logLevel: "info",
        eventCategory: "rec_interaction",
        channel:
          (c = r("AdsGuidanceUnifiedEventsChannel").cast(
            (d = t.channel) != null ? d : e,
          )) != null
            ? c
            : "creation_and_editing",
        featureVariant: t.featureVariant,
        event:
          (m = r("AdsGuidanceUnifiedEventsEvent").cast(
            (p = t.event) != null ? p : "generic_interaction",
          )) != null
            ? m
            : "generic_interaction",
        account_os: t.account_os,
        os_lift: t.os_lift,
        os_version: t.os_version,
        os_score_map: t.os_score_map,
      });
    }
    function c(t) {
      var n,
        a,
        i,
        l,
        s,
        u,
        c,
        d,
        m,
        p = r("AdsPERouterHelper").isInitialized()
          ? r("AdsPERouterHelper").getRouteBuilder().getCurrentParams()
          : null;
      o("AdsGuidanceUnifiedEventsLoggingUtils").logGuidanceEvent({
        adObjectIDs: t.adObjectIDs,
        adObjectLevel: t.adObjectLevel,
        recommendationName: t.recommendationName,
        recommendationHash:
          (n =
            (a = t.recommendationHash) != null
              ? a
              : r("md5").apply(
                  void 0,
                  t.adObjectIDs.concat([String(t.recommendationName)]),
                )) != null
            ? n
            : "",
        message: t.message,
        wwwRequestID: t.wwwRequestID,
        component: t.component,
        widget: t.widget,
        adAccountID:
          (i =
            (l = p == null ? void 0 : p.act) != null
              ? l
              : r("CurrentAdAccount").getID()) != null
            ? i
            : "0",
        recommendationSource:
          (s = p == null ? void 0 : p.recommendation_source) != null
            ? s
            : "unspecified",
        surface: "ads_manager",
        recommendationType: "pre_flight_recommendation",
        logLevel: "info",
        eventCategory: "experiment_exposure",
        channel:
          (u = r("AdsGuidanceUnifiedEventsChannel").cast(
            (c = t.channel) != null ? c : e,
          )) != null
            ? u
            : "creation_and_editing",
        featureVariant: t.featureVariant,
        event:
          (d = r("AdsGuidanceUnifiedEventsEvent").cast(
            (m = t.event) != null
              ? m
              : t.gk_exposures != null
                ? "gk_exposure"
                : "qe_exposure",
          )) != null
            ? d
            : t.gk_exposures != null
              ? "gk_exposure"
              : "qe_exposure",
        gk_exposures: t.gk_exposures,
        qe_exposures: t.qe_exposures,
        account_os: t.account_os,
        os_lift: t.os_lift,
        os_version: t.os_version,
        os_score_map: t.os_score_map,
      });
    }
    function d(t) {
      var n,
        a,
        i,
        l,
        s,
        u,
        c,
        d,
        m,
        p,
        _ = r("AdsPERouterHelper").isInitialized()
          ? r("AdsPERouterHelper").getRouteBuilder().getCurrentParams()
          : null;
      o("AdsGuidanceUnifiedEventsLoggingUtils").logGuidanceEvent({
        adObjectIDs: t.adObjectIDs,
        adObjectLevel: t.adObjectLevel,
        recommendationName: t.recommendationName,
        recommendationHash:
          (n =
            (a = t.recommendationHash) != null
              ? a
              : r("md5").apply(
                  void 0,
                  t.adObjectIDs.concat([String(t.recommendationName)]),
                )) != null
            ? n
            : "",
        message: t.message,
        wwwRequestID: t.wwwRequestID,
        component: t.component,
        widget: t.widget,
        adAccountID:
          (i =
            (l = _ == null ? void 0 : _.act) != null
              ? l
              : r("CurrentAdAccount").getID()) != null
            ? i
            : "0",
        recommendationSource:
          (s = _ == null ? void 0 : _.recommendation_source) != null
            ? s
            : "unspecified",
        surface: "ads_manager",
        recommendationType:
          (u = t.recommendationType) != null ? u : "pre_flight_recommendation",
        logLevel: "info",
        eventCategory: "click_through",
        channel:
          (c = r("AdsGuidanceUnifiedEventsChannel").cast(
            (d = t.channel) != null ? d : e,
          )) != null
            ? c
            : "creation_and_editing",
        featureVariant: t.featureVariant,
        event:
          (m = r("AdsGuidanceUnifiedEventsEvent").cast(
            (p = t.event) != null ? p : "manual_resolution_start",
          )) != null
            ? m
            : "manual_resolution_start",
        account_os: t.account_os,
        os_lift: t.os_lift,
        os_version: t.os_version,
        os_score_map: t.os_score_map,
      });
    }
    function m(t) {
      var n,
        a,
        i,
        l,
        s,
        u,
        c,
        d = r("AdsPERouterHelper").isInitialized()
          ? r("AdsPERouterHelper").getRouteBuilder().getCurrentParams()
          : null;
      o("AdsGuidanceUnifiedEventsLoggingUtils").logGuidanceEvent({
        adObjectIDs: t.adObjectIDs,
        adObjectLevel: t.adObjectLevel,
        recommendationName: t.recommendationName,
        recommendationHash:
          (n =
            (a = t.recommendationHash) != null
              ? a
              : r("md5").apply(
                  void 0,
                  t.adObjectIDs.concat([String(t.recommendationName)]),
                )) != null
            ? n
            : "",
        message: t.message,
        wwwRequestID: t.wwwRequestID,
        component: t.component,
        widget: t.widget,
        adAccountID:
          (i =
            (l = d == null ? void 0 : d.act) != null
              ? l
              : r("CurrentAdAccount").getID()) != null
            ? i
            : "0",
        recommendationSource:
          (s = d == null ? void 0 : d.recommendation_source) != null
            ? s
            : "unspecified",
        surface: "ads_manager",
        recommendationType: "pre_flight_recommendation",
        logLevel: "error",
        eventCategory: "error",
        channel:
          (u = r("AdsGuidanceUnifiedEventsChannel").cast(
            (c = t.channel) != null ? c : e,
          )) != null
            ? u
            : "creation_and_editing",
        featureVariant: t.featureVariant,
        event: "resolution_error",
        account_os: t.account_os,
        os_lift: t.os_lift,
        os_version: t.os_version,
        os_score_map: t.os_score_map,
      });
    }
    function p(t) {
      var n,
        a,
        i,
        l,
        s,
        u,
        c,
        d,
        m = r("AdsPERouterHelper").isInitialized()
          ? r("AdsPERouterHelper").getRouteBuilder().getCurrentParams()
          : null;
      o("AdsGuidanceUnifiedEventsLoggingUtils").logGuidanceEvent({
        adObjectIDs: t.adObjectIDs,
        adObjectLevel: t.adObjectLevel,
        recommendationName: t.recommendationName,
        recommendationHash:
          (n =
            (a = t.recommendationHash) != null
              ? a
              : r("md5").apply(
                  void 0,
                  t.adObjectIDs.concat([String(t.recommendationName)]),
                )) != null
            ? n
            : "",
        message: t.message,
        wwwRequestID: t.wwwRequestID,
        featureVariant: t.featureVariant,
        qe_exposures: t.qe_exposures,
        component: t.component,
        widget: t.widget,
        event: t.event,
        logLevel: (i = t.logLevel) != null ? i : "info",
        eventCategory: t.eventCategory,
        channel:
          (l = r("AdsGuidanceUnifiedEventsChannel").cast(
            (s = t.channel) != null ? s : e,
          )) != null
            ? l
            : "creation_and_editing",
        adAccountID:
          (u =
            (c = m == null ? void 0 : m.act) != null
              ? c
              : r("CurrentAdAccount").getID()) != null
            ? u
            : "0",
        recommendationSource:
          (d = m == null ? void 0 : m.recommendation_source) != null
            ? d
            : "unspecified",
        surface: "ads_manager",
        recommendationType: "pre_flight_recommendation",
        client_latency: t.client_latency,
        account_os: t.account_os,
        os_lift: t.os_lift,
        os_version: t.os_version,
        os_score_map: t.os_score_map,
      });
    }
    function _(e) {
      var t,
        n,
        o =
          (t =
            (n = e.recommendationHash) != null
              ? n
              : r("md5").apply(
                  void 0,
                  e.adObjectIDs.concat([String(e.recommendationName)]),
                )) != null
            ? t
            : "";
      if (e.channel === "duplication_upgrade" && typeof e.message == "string") {
        var a = JSON.parse(e.message);
        if (a.originalAdObjectIDs != null) {
          var i;
          o =
            (i = r("md5").apply(
              void 0,
              a.originalAdObjectIDs.concat([String(e.recommendationName)]),
            )) != null
              ? i
              : "";
        }
      }
      return o;
    }
    function f(t) {
      var n,
        a,
        i,
        l,
        s,
        u,
        c,
        d,
        m = r("AdsPERouterHelper").isInitialized()
          ? r("AdsPERouterHelper").getRouteBuilder().getCurrentParams()
          : null,
        p = _(t);
      o("AdsGuidanceUnifiedEventsLoggingUtils").logGuidanceEvent({
        adObjectIDs: t.adObjectIDs,
        adObjectLevel: t.adObjectLevel,
        recommendationName: t.recommendationName,
        recommendationHash: p,
        message: t.message,
        wwwRequestID: t.wwwRequestID,
        component: t.component,
        widget: t.widget,
        adAccountID:
          (n =
            (a = m == null ? void 0 : m.act) != null
              ? a
              : r("CurrentAdAccount").getID()) != null
            ? n
            : "0",
        recommendationSource:
          (i = m == null ? void 0 : m.recommendation_source) != null
            ? i
            : "unspecified",
        surface: "ads_manager",
        recommendationType:
          (l = t.recommendationType) != null ? l : "pre_flight_recommendation",
        logLevel: "info",
        eventCategory: "adoption",
        channel:
          (s = r("AdsGuidanceUnifiedEventsChannel").cast(
            (u = t.channel) != null ? u : e,
          )) != null
            ? s
            : "creation_and_editing",
        featureVariant: t.featureVariant,
        event:
          (c = r("AdsGuidanceUnifiedEventsEvent").cast(
            (d = t.event) != null ? d : "manual_resolution",
          )) != null
            ? c
            : "manual_resolution",
        account_os: t.account_os,
        os_lift: t.os_lift,
        os_version: t.os_version,
        os_score_map: t.os_score_map,
      });
    }
    function g(t) {
      var n,
        a,
        i,
        l,
        s,
        u,
        c,
        d,
        m,
        p,
        _,
        f = r("AdsPERouterHelper").isInitialized()
          ? r("AdsPERouterHelper").getRouteBuilder().getCurrentParams()
          : null;
      (o("AdsGuidanceUnifiedEventsLoggingUtils").logGuidanceEvent({
        adObjectIDs: t.adObjectIDs,
        adObjectLevel: t.adObjectLevel,
        recommendationName: t.recommendationName,
        recommendationHash:
          (n =
            (a = t.recommendationHash) != null
              ? a
              : r("md5").apply(
                  void 0,
                  t.adObjectIDs.concat([String(t.recommendationName)]),
                )) != null
            ? n
            : "",
        message: t.message,
        wwwRequestID: t.wwwRequestID,
        component: t.component,
        widget: t.widget,
        adAccountID:
          (i =
            (l = f == null ? void 0 : f.act) != null
              ? l
              : r("CurrentAdAccount").getID()) != null
            ? i
            : "0",
        recommendationSource:
          (s = f == null ? void 0 : f.recommendation_source) != null
            ? s
            : "unspecified",
        surface: "ads_manager",
        recommendationType: "pre_flight_recommendation",
        logLevel: "info",
        eventCategory: "dismissal",
        channel:
          (u = r("AdsGuidanceUnifiedEventsChannel").cast(
            (c = t.channel) != null ? c : e,
          )) != null
            ? u
            : "creation_and_editing",
        featureVariant: t.featureVariant,
        event:
          (d = r("AdsGuidanceUnifiedEventsEvent").cast(
            (m = t.event) != null ? m : "manual_resolution_flow_abandon",
          )) != null
            ? d
            : "manual_resolution_flow_abandon",
        account_os: t.account_os,
        os_lift: t.os_lift,
        os_version: t.os_version,
        os_score_map: t.os_score_map,
      }),
        o("AdsInlineTaggingLoggingUtils").logPreflightRecommendationDismissal({
          adObjectIDs: t.adObjectIDs,
          adObjectLevel: t.adObjectLevel,
          channel:
            (p = r("AdsGuidanceUnifiedEventsChannel").cast(
              (_ = t.channel) != null ? _ : e,
            )) != null
              ? p
              : "creation_and_editing",
          recommendationName: t.recommendationName,
          component: t.component,
          widget: t.widget,
        }));
    }
    function h(t) {
      var n,
        a,
        i,
        l,
        s,
        u,
        c,
        d,
        m = r("AdsPERouterHelper").isInitialized()
          ? r("AdsPERouterHelper").getRouteBuilder().getCurrentParams()
          : null;
      o("AdsGuidanceUnifiedEventsLoggingUtils").logGuidanceEvent({
        adObjectIDs: t.adObjectIDs,
        adObjectLevel: t.adObjectLevel,
        recommendationName: t.recommendationName,
        recommendationHash:
          (n =
            (a = t.recommendationHash) != null
              ? a
              : r("md5").apply(
                  void 0,
                  t.adObjectIDs.concat([String(t.recommendationName)]),
                )) != null
            ? n
            : "",
        message: t.message,
        wwwRequestID: t.wwwRequestID,
        component: t.component,
        widget: t.widget,
        adAccountID:
          (i =
            (l = m == null ? void 0 : m.act) != null
              ? l
              : r("CurrentAdAccount").getID()) != null
            ? i
            : "0",
        recommendationSource:
          (s = m == null ? void 0 : m.recommendation_source) != null
            ? s
            : "unspecified",
        surface:
          (u = r("AdsGuidanceUnifiedEventsSurface").cast(t.surface)) != null
            ? u
            : "ads_manager",
        recommendationType: "pre_flight_recommendation",
        logLevel: "info",
        eventCategory: "retrieval",
        channel:
          (c = r("AdsGuidanceUnifiedEventsChannel").cast(
            (d = t.channel) != null ? d : e,
          )) != null
            ? c
            : "creation_and_editing",
        featureVariant: t.featureVariant,
        event: "rec_retrieve",
        account_os: t.account_os,
        os_lift: t.os_lift,
        os_version: t.os_version,
        os_score_map: t.os_score_map,
      });
    }
    function y(t) {
      var n,
        a,
        i,
        l,
        s,
        u,
        c,
        d,
        m = r("AdsPERouterHelper").isInitialized()
          ? r("AdsPERouterHelper").getRouteBuilder().getCurrentParams()
          : null;
      o("AdsGuidanceUnifiedEventsLoggingUtils").logGuidanceEvent({
        adObjectIDs: t.adObjectIDs,
        adObjectLevel: t.adObjectLevel,
        recommendationName: t.recommendationName,
        recommendationHash:
          (n =
            (a = t.recommendationHash) != null
              ? a
              : r("md5").apply(
                  void 0,
                  t.adObjectIDs.concat([String(t.recommendationName)]),
                )) != null
            ? n
            : "",
        message: t.message,
        wwwRequestID: t.wwwRequestID,
        component: t.component,
        widget: t.widget,
        featureVariant: t.featureVariant,
        adAccountID:
          (i =
            (l = m == null ? void 0 : m.act) != null
              ? l
              : r("CurrentAdAccount").getID()) != null
            ? i
            : "0",
        recommendationSource:
          (s = m == null ? void 0 : m.recommendation_source) != null
            ? s
            : "unspecified",
        surface: "ads_manager",
        recommendationType: "pre_flight_recommendation",
        logLevel: "error",
        eventCategory: "error",
        channel:
          (u = r("AdsGuidanceUnifiedEventsChannel").cast(
            (c = t.channel) != null ? c : e,
          )) != null
            ? u
            : "creation_and_editing",
        event:
          (d = r("AdsGuidanceUnifiedEventsEvent").cast(t.event)) != null
            ? d
            : "resolution_error",
        account_os: t.account_os,
        os_lift: t.os_lift,
        os_version: t.os_version,
        os_score_map: t.os_score_map,
      });
    }
    function C(t) {
      var n,
        a,
        i,
        l,
        s,
        u,
        c,
        d,
        m,
        p,
        _ = r("AdsPERouterHelper").isInitialized()
          ? r("AdsPERouterHelper").getRouteBuilder().getCurrentParams()
          : null;
      (o("AdsGuidanceUnifiedEventsLoggingUtils").logGuidanceEvent({
        adObjectIDs: t.adObjectIDs,
        adObjectLevel: t.adObjectLevel,
        recommendationName: t.recommendationName,
        recommendationHash:
          (n =
            (a = t.recommendationHash) != null
              ? a
              : r("md5").apply(
                  void 0,
                  t.adObjectIDs.concat([String(t.recommendationName)]),
                )) != null
            ? n
            : "",
        message: t.message,
        wwwRequestID: t.wwwRequestID,
        qe_exposures: t.qe_exposures,
        component: t.component,
        widget: t.widget,
        adAccountID:
          (i =
            (l = _ == null ? void 0 : _.act) != null
              ? l
              : r("CurrentAdAccount").getID()) != null
            ? i
            : "0",
        recommendationSource:
          (s = _ == null ? void 0 : _.recommendation_source) != null
            ? s
            : "unspecified",
        surface: "ads_manager",
        recommendationType:
          (u = t.recommendationType) != null ? u : "pre_flight_recommendation",
        logLevel: "info",
        eventCategory: "qualification",
        channel:
          (c = r("AdsGuidanceUnifiedEventsChannel").cast(
            (d = t.channel) != null ? d : e,
          )) != null
            ? c
            : "creation_and_editing",
        event: "qualification",
        featureVariant: t.featureVariant,
        account_os: t.account_os,
        os_lift: t.os_lift,
        os_version: t.os_version,
        os_score_map: t.os_score_map,
      }),
        o(
          "AdsInlineTaggingLoggingUtils",
        ).logPreflightRecommendationQualification({
          adObjectIDs: t.adObjectIDs,
          adObjectLevel: t.adObjectLevel,
          recommendationName: t.recommendationName,
          widget: t.widget,
          channel:
            (m = r("AdsGuidanceUnifiedEventsChannel").cast(
              (p = t.channel) != null ? p : e,
            )) != null
              ? m
              : "creation_and_editing",
        }));
    }
    function b(t) {
      var n,
        a,
        i,
        l,
        s,
        u,
        c,
        d = r("AdsPERouterHelper").isInitialized()
          ? r("AdsPERouterHelper").getRouteBuilder().getCurrentParams()
          : null;
      o("AdsGuidanceUnifiedEventsLoggingUtils").logGuidanceEvent({
        adObjectIDs: t.adObjectIDs,
        adObjectLevel: t.adObjectLevel,
        recommendationName: t.recommendationName,
        recommendationHash:
          (n =
            (a = t.recommendationHash) != null
              ? a
              : r("md5").apply(
                  void 0,
                  t.adObjectIDs.concat([String(t.recommendationName)]),
                )) != null
            ? n
            : "",
        message: t.message,
        wwwRequestID: t.wwwRequestID,
        component: t.component,
        widget: t.widget,
        featureVariant: t.featureVariant,
        of_input: t.input,
        adAccountID:
          (i =
            (l = d == null ? void 0 : d.act) != null
              ? l
              : r("CurrentAdAccount").getID()) != null
            ? i
            : "0",
        recommendationSource:
          (s = d == null ? void 0 : d.recommendation_source) != null
            ? s
            : "unspecified",
        surface: "ads_manager",
        recommendationType: "pre_flight_recommendation",
        logLevel: "error",
        eventCategory: "error",
        channel:
          (u = r("AdsGuidanceUnifiedEventsChannel").cast(
            (c = t.channel) != null ? c : e,
          )) != null
            ? u
            : "creation_and_editing",
        event: "shadow_logging",
        account_os: t.account_os,
        os_lift: t.os_lift,
        os_version: t.os_version,
        os_score_map: t.os_score_map,
      });
    }
    function v(e, t, n, a, i) {
      var l,
        s,
        u,
        c = r("AdsPERouterHelper").isInitialized()
          ? r("AdsPERouterHelper").getRouteBuilder().getCurrentParams()
          : null;
      o("AdsGuidanceUnifiedEventsLoggingUtils").logGuidanceEvent({
        event: "hover",
        eventCategory: "rec_interaction",
        adAccountID:
          (l =
            (s = c == null ? void 0 : c.act) != null
              ? s
              : r("CurrentAdAccount").getID()) != null
            ? l
            : "0",
        recommendationSource:
          (u = c == null ? void 0 : c.recommendation_source) != null
            ? u
            : "unspecified",
        adObjectIDs: [],
        adObjectLevel: e,
        component: n != null ? n : "header_tooltip",
        channel: "creation_and_editing",
        recommendationName: t,
        recommendationType: "pre_flight_recommendation",
        recommendationHash: "",
        surface: "ads_manager",
        message: a,
        featureVariant: i,
      });
    }
    function S(e) {
      var t = e.adObjectIDs,
        n = e.adObjectLevel,
        a = e.channel,
        i = e.component,
        l = e.qeUniverseName,
        s = e.recommendationName,
        u = e.text,
        c = "competitive_industry_benchmark_insight_impression";
      if (
        o(
          "AdsUEditorPreflightRecommendationCIBGatingUtils",
        ).isContentUsingCIBVariant(l)
      )
        try {
          var d = r("CurrentAdAccount").getID();
          o("AdsGuidanceUnifiedEventsLoggingUtils").logGuidanceEvent({
            adAccountID: d != null ? d : "0",
            adObjectIDs: t != null ? t : [],
            adObjectLevel: o(
              "AdsGuidanceUnifiedEventsLoggingUtils",
            ).convertPFRAdObjectLevel(n),
            channel: a,
            component: i,
            event: c,
            eventCategory: "insights",
            logLevel: "info",
            message: JSON.stringify({ headerText: u }),
            recommendationHash: "",
            recommendationSource: "unspecified",
            recommendationType: "pre_flight_recommendation",
            recommendationName: s,
            surface: "ads_manager",
          });
        } catch (e) {}
    }
    function R(e) {
      var t = e.adObjectIDs,
        n = e.adObjectLevel,
        a = e.channel,
        i = e.component,
        l = e.recommendationName,
        s = "competitive_industry_benchmark_insight_hover";
      try {
        var u = r("CurrentAdAccount").getID();
        o("AdsGuidanceUnifiedEventsLoggingUtils").logGuidanceEvent({
          adAccountID: u != null ? u : "0",
          adObjectIDs: t != null ? t : [],
          adObjectLevel: o(
            "AdsGuidanceUnifiedEventsLoggingUtils",
          ).convertPFRAdObjectLevel(n),
          channel: a,
          component: i,
          event: s,
          eventCategory: "insights",
          logLevel: "info",
          message: "",
          recommendationHash: "",
          recommendationSource: "unspecified",
          recommendationType: "pre_flight_recommendation",
          recommendationName: l,
          surface: "ads_manager",
        });
      } catch (e) {}
    }
    ((l.logImpression = s),
      (l.logInteraction = u),
      (l.logExposure = c),
      (l.logGuidanceCardCTAClick = d),
      (l.logGuidanceCardCTAClickException = m),
      (l.log = p),
      (l.logAdoption = f),
      (l.logDismissal = g),
      (l.logRetrieval = h),
      (l.logError = y),
      (l.logQualification = C),
      (l.logOutcomeForecasterPrediction = b),
      (l.logHover = v),
      (l.logCIBImpression = S),
      (l.logCIBTooltipHover = R));
  },
  98,
);
