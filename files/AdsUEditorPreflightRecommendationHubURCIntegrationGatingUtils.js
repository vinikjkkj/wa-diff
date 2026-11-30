__d(
  "AdsUEditorPreflightRecommendationHubURCIntegrationGatingUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = [
        "advantage_plus_catalog",
        "advantage_plus_placement",
        "atleast_six_placements",
        "audience_expansion_retargeting",
      ],
      l = [
        "adopt_sms_verification_for_lead_quality",
        "adopt_website_to_messenger",
      ];
    function s(t) {
      return l.includes(t) ? !0 : !!e.includes(t);
    }
    i.shouldUseURCToRenderInlineCard = s;
  },
  66,
);
