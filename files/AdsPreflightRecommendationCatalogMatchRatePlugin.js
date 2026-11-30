__d(
  "AdsPreflightRecommendationCatalogMatchRatePlugin",
  [
    "fbt",
    "AdsCatalogMatchRateGuidanceStrings",
    "AdsDeliveryPreflightCatalogMatchRateDismissGuidanceAction",
    "AdsInlineTaggingExperimentUtils",
    "AdsPreflightRecommendationPluginType",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = s._(/*BTDS*/ ""),
      u = {
        key: "catalog_match_rate",
        type: "preflight_recommendation",
        recommendationType: "catalog_match_rate",
        guidanceType: o("AdsPreflightRecommendationPluginType").PFRGuidanceTypes
          .WARNING,
        surfaceToRender: [
          o("AdsPreflightRecommendationPluginType").PFRPluginSurfaces
            .CREATION_FLOW_EDITOR,
        ],
        component: "advantage_plus_catalog_inline",
        getAdObjectLevel: function () {
          return "ad";
        },
        getEstimateLiftOutcomeText: function () {
          return e;
        },
        getHeaderText: function () {
          return o(
            "AdsInlineTaggingExperimentUtils",
          ).isInlineTaggingWarningCatchupTestGroup()
            ? o("AdsCatalogMatchRateGuidanceStrings")
                .LOW_EVENT_MATCH_RATE_HEADER_V1_TAGGING
            : o("AdsCatalogMatchRateGuidanceStrings")
                .LOW_EVENT_MATCH_RATE_HEADER;
        },
        getDescriptionText: function (t) {
          return o("AdsCatalogMatchRateGuidanceStrings")
            .LOW_EVENT_MATCH_RATE_MSG;
        },
        getPrimaryButtonLabel: function () {
          return o(
            "AdsInlineTaggingExperimentUtils",
          ).isInlineTaggingWarningCatchupTestGroup()
            ? o("AdsCatalogMatchRateGuidanceStrings").FIX_IN_COMMERCE_MANAGER
            : o("AdsCatalogMatchRateGuidanceStrings").GO_TO_COMMERCE_MANAGER;
        },
        shouldUseURCForContent: function () {
          return !1;
        },
        onDismiss: function (t, n) {
          r(
            "AdsDeliveryPreflightCatalogMatchRateDismissGuidanceAction",
          ).dispatch(
            { adgroupIDs: t },
            {
              line: "72",
              module: "AdsPreflightRecommendationCatalogMatchRatePlugin.js",
              moduleID: i.id,
            },
          );
        },
      },
      c = u;
    l.default = c;
  },
  226,
);
