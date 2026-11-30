__d(
  "AdsInlineTaggingLoggingUtils",
  [
    "AdsInterfacesLogger",
    "AdsUEditorPreflightRecommendationHubLevelEntrypointUtil",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      switch (e) {
        case 4:
          return "ad";
        case 5:
          return "ad_set";
        case 6:
          return "campaign";
        default:
          return null;
      }
    }
    function s(t) {
      var n,
        o = e(t.adObjectLevel);
      r("AdsInterfacesLogger").log({
        eventName: "preflight_recommendation_qualification",
        data:
          ((n = {}),
          (n.object_ids = t.adObjectIDs),
          (n.object_level = o),
          (n.message = JSON.stringify({
            recommendationName: t.recommendationName,
            channel: t.channel,
            surface: d(t.widget),
          })),
          n),
      });
    }
    function u(t) {
      var n,
        o = e(t.adObjectLevel);
      r("AdsInterfacesLogger").log({
        eventName: "inline_tagging_preflight_recommendation_impression",
        data:
          ((n = {}),
          (n.object_ids = t.adObjectIDs),
          (n.object_level = o),
          (n.message = JSON.stringify({
            recommendationName: t.recommendationName,
            channel: "creation_and_editing",
          })),
          n),
      });
    }
    function c(t) {
      var n,
        o = e(t.adObjectLevel);
      r("AdsInterfacesLogger").log({
        eventName: "inline_tagging_preflight_recommendation_cta_click",
        data:
          ((n = {}),
          (n.object_ids = t.adObjectIDs),
          (n.object_level = o),
          (n.message = JSON.stringify({
            recommendationName: t.recommendationName,
            channel: "creation_and_editing",
          })),
          n),
      });
    }
    function d(e) {
      switch (e) {
        case o("AdsUEditorPreflightRecommendationHubLevelEntrypointUtil")
          .PreflightRecommendationHubLevelEntrypoint
          .PREFLIGHT_RECOMMENDATION_HUB_IN_EDITING_L3:
        case o("AdsUEditorPreflightRecommendationHubLevelEntrypointUtil")
          .PreflightRecommendationHubLevelEntrypoint
          .PREFLIGHT_RECOMMENDATION_HUB_IN_EDITING_L2:
        case o("AdsUEditorPreflightRecommendationHubLevelEntrypointUtil")
          .PreflightRecommendationHubLevelEntrypoint
          .PREFLIGHT_RECOMMENDATION_HUB_IN_EDITING_L1:
          return "Editing";
        case o("AdsUEditorPreflightRecommendationHubLevelEntrypointUtil")
          .PreflightRecommendationHubLevelEntrypoint
          .PREFLIGHT_RECOMMENDATION_HUB_L3:
        case o("AdsUEditorPreflightRecommendationHubLevelEntrypointUtil")
          .PreflightRecommendationHubLevelEntrypoint
          .PREFLIGHT_RECOMMENDATION_HUB_L2:
        case o("AdsUEditorPreflightRecommendationHubLevelEntrypointUtil")
          .PreflightRecommendationHubLevelEntrypoint
          .PREFLIGHT_RECOMMENDATION_HUB_L1:
          return "Creation";
        default:
          return "";
      }
    }
    function m(t) {
      var n,
        o = e(t.adObjectLevel);
      r("AdsInterfacesLogger").log({
        eventName: "inline_tagging_preflight_recommendation_dismiss_click",
        data:
          ((n = {}),
          (n.object_ids = t.adObjectIDs),
          (n.object_level = o),
          (n.message = t.recommendationName),
          (n.source = t.channel),
          (n.event_source = t.component),
          (n.view_surface = t.widget),
          n),
      });
    }
    ((l.logPreflightRecommendationQualification = s),
      (l.logPreflightRecommendationInlineTaggingImpression = u),
      (l.logPreflightRecommendationInlineTaggingCTAClick = c),
      (l.logPreflightRecommendationDismissal = m));
  },
  98,
);
