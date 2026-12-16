__d(
  "MAIBARecommendationThreadPromptID",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "null_state:insights:recommendation:",
      l = "recommendation_thread:";
    function s(e) {
      return l + e;
    }
    function u(t) {
      return t != null && (t.startsWith(e) || t.startsWith(l));
    }
    ((i.getMAIBARecommendationThreadPromptID = s),
      (i.isMAIBARecommendationThreadPromptID = u));
  },
  66,
);
