__d(
  "AdsUEditorPreflightRecommendationFrameworkScoreUtil",
  ["AdsUEditorPreflightRecommendationHubURCIntegrationGatingUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n = [],
        r = [];
      e
        ? ((n = ["header", "body", "tooltip"]), (r = ["cta"]))
        : (r = ["header", "body", "tooltip", "cta"]);
      var o = (n.length / (r.length + n.length)) * 100;
      return ((t = {}), (t.content_api = o), t);
    }
    function s(e) {
      var t,
        n = [],
        r = [];
      o(
        "AdsUEditorPreflightRecommendationHubURCIntegrationGatingUtils",
      ).shouldUseURCToRenderInlineCard(e)
        ? ((n = ["header", "body", "tooltip"]), (r = ["cta"]))
        : (r = ["header", "body", "tooltip", "cta"]);
      var a = (n.length / (r.length + n.length)) * 100;
      return ((t = {}), (t.content_api = a), t);
    }
    ((l.calculateFrameworkScoreForPFRHub = e),
      (l.calculateFrameworkScoreForInline = s));
  },
  98,
);
