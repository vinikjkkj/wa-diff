__d(
  "AdsODAXObjectiveListRelayEPWithRecommendation.entrypoint",
  [
    "AdsODAXObjectiveListRelayEPWithRecommendationQuery$Parameters",
    "JSResourceForInteraction",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        getPreloadProps: function (t) {
          var e = t.adAccountID,
            n = t.contentRequest,
            o = t.requestId;
          return {
            queries: {
              queryRef: {
                parameters: r(
                  "AdsODAXObjectiveListRelayEPWithRecommendationQuery$Parameters",
                ),
                variables: { adAccountID: e, contentRequest: n, requestId: o },
              },
            },
          };
        },
        root: r("JSResourceForInteraction")(
          "AdsODAXObjectiveListRelayEPWithRecommendation.react",
        ).__setRef("AdsODAXObjectiveListRelayEPWithRecommendation.entrypoint"),
      },
      s = e;
    l.default = s;
  },
  98,
);
