__d(
  "AdsGuidancePEV2Logger",
  [
    "AdsAIContextualEntryPointAvailabilityUtils",
    "AdsGuidanceUnifiedEventsLoggingUtils",
    "AdsInterfacesLogger",
    "AdsPERouterHelper",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n,
        a,
        i = r("AdsPERouterHelper").isInitialized()
          ? r("AdsPERouterHelper").getRouteBuilder().getCurrentParams()
          : null,
        l = o(
          "AdsGuidanceUnifiedEventsLoggingUtils",
        ).convertRecommendationSourceToRecommendationSourceType(
          (n = i == null ? void 0 : i.recommendation_source) != null ? n : "",
        ),
        s = u(e);
      r("AdsInterfacesLogger").log({
        eventName: s,
        data: babelHelpers.extends(
          {},
          t,
          ((a = {}),
          (a.object_ids = t == null ? void 0 : t.object_ids),
          (a.object_level = t == null ? void 0 : t.object_level),
          (a.message = JSON.stringify({
            recommendationName: t == null ? void 0 : t.recommendation_type,
            channel: o(
              "AdsGuidanceUnifiedEventsLoggingUtils",
            ).convertRecommendationSourceToGuidanceChannel(l),
          })),
          a),
        ),
      });
    }
    function s(e) {
      var t,
        n = e == null ? void 0 : e.recommendation_type,
        a =
          n != null
            ? o(
                "AdsAIContextualEntryPointAvailabilityUtils",
              ).getIsSomeAdObjectActive(
                n,
                e == null ? void 0 : e.target_ad_object_level,
                e == null ? void 0 : e.target_ad_object_ids,
              )
            : null;
      r("AdsInterfacesLogger").log({
        eventName: "maiba_mfr_entrypoint_impression",
        data: babelHelpers.extends(
          {},
          e,
          ((t = {}),
          (t.ad_account_id = e == null ? void 0 : e.ad_account_id),
          (t.source = e == null ? void 0 : e.source),
          (t.message = JSON.stringify({
            widget: e == null ? void 0 : e.widget,
            component: e == null ? void 0 : e.component,
            is_eligible: e == null ? void 0 : e.is_eligible,
            is_some_ad_object_active: a,
            is_in_situ: e == null ? void 0 : e.is_in_situ,
            entrypoint: e == null ? void 0 : e.entrypoint,
            recommendation_type: e == null ? void 0 : e.recommendation_type,
            recommendation_source: e == null ? void 0 : e.recommendation_source,
            target_ad_object_ids: e == null ? void 0 : e.target_ad_object_ids,
            target_ad_object_level:
              e == null ? void 0 : e.target_ad_object_level,
            recommendation_hash_string:
              e == null ? void 0 : e.recommendation_hash_string,
            entrypoint_context: e == null ? void 0 : e.entrypoint_context,
          })),
          t),
        ),
      });
    }
    function u(e) {
      switch (e) {
        case "MFR":
          return "midflight_recommendation_qualification";
        case "PFR":
          return "preflight_recommendation_qualification";
        default:
          return "precreate_recommendation_qualification";
      }
    }
    function c(e) {
      var t;
      r("AdsInterfacesLogger").log({
        eventName: "mfr_insitu_lookup",
        data:
          ((t = {}),
          (t.ad_account_id = e.ad_account_id),
          (t.message = JSON.stringify({
            bot_response_id: e.bot_response_id,
            entry_point_type: e.entry_point_type,
            external_conversation_id: e.external_conversation_id,
            is_cache_hit: e.is_cache_hit,
            is_insufficient_data: e.is_insufficient_data,
            recommendation_id: e.recommendation_id,
            recommendation_type: e.recommendation_type,
            response_text_snippet: e.response_text_snippet,
          })),
          t),
      });
    }
    ((l.logQualificationPEV2 = e),
      (l.logImpressionPEV2 = s),
      (l.logMFRInsituLookup = c));
  },
  98,
);
