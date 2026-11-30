__d(
  "AdsQuickCreateDialogRelayEP.entrypoint",
  [
    "AdsODAXObjectiveListRelayEPWithRecommendation.entrypoint",
    "JSResourceForInteraction",
    "NestedRelayEntryPointBuilderUtils",
    "gkx",
    "useOptimalStartEligibilityQuery$Parameters",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        getPreloadProps: function (t) {
          return {
            queries: babelHelpers.extends(
              {},
              r("gkx")("25896")
                ? {
                    queryRef: {
                      parameters: r(
                        "useOptimalStartEligibilityQuery$Parameters",
                      ),
                      variables: { adAccountID: t.adAccountID },
                    },
                  }
                : {},
            ),
            entryPoints: {
              recommendationEntryPoint: o(
                "NestedRelayEntryPointBuilderUtils",
              ).NestedRelayEntryPoint({
                entryPoint: r(
                  "AdsODAXObjectiveListRelayEPWithRecommendation.entrypoint",
                ),
                entryPointParams: {
                  adAccountID: t.adAccountID,
                  requestId: t.requestId,
                  contentRequest: t.contentRequest,
                },
              }),
            },
          };
        },
        root: r("JSResourceForInteraction")(
          "AdsQuickCreateDialogRelayEP.react",
        ).__setRef("AdsQuickCreateDialogRelayEP.entrypoint"),
      },
      s = e;
    l.default = s;
  },
  98,
);
