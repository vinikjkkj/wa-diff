__d(
  "SignalsConversionsAPISetupModalWithCAPIGRecommendationReducerPlugin",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          var e,
            r = babelHelpers.extends({}, t, n, {
              loggingContext:
                (e = n.loggingContext) != null ? e : t.loggingContext,
              recommendationSetupJourney: n.isModalShown
                ? n.recommendationSetupJourney
                : void 0,
            });
          return r;
        },
      },
      l = e;
    i.default = l;
  },
  66,
);
