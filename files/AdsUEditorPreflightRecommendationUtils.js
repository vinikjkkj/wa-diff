__d(
  "AdsUEditorPreflightRecommendationUtils",
  ["AdAccountRecommendationType", "getJSEnumSafe"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return e.find(function (e) {
        return (
          r("getJSEnumSafe")(
            r("AdAccountRecommendationType"),
            e == null ? void 0 : e.recommendation_type,
          ) === t
        );
      });
    }
    function s(e, t) {
      var n =
        e == null
          ? void 0
          : e.find(function (e) {
              return (
                r("getJSEnumSafe")(
                  r("AdAccountRecommendationType"),
                  e == null ? void 0 : e.recommendation_type,
                ) === t
              );
            });
      return n == null ? void 0 : n.recommendation_insights;
    }
    ((l.getContentForSpecificRec = e), (l.getRecommendationInsightsForRec = s));
  },
  98,
);
