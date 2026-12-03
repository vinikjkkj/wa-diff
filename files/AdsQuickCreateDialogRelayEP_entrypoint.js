__d(
  "AdsQuickCreateDialogRelayEP.entrypoint",
  [
    "AdsODAXObjectiveListRelayEPWithRecommendation.entrypoint",
    "JSResourceForInteraction",
    "NestedRelayEntryPointBuilderUtils",
    "gkx",
    "qex",
    "useOptimalStartEligibilityQuery$Parameters",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        getPreloadProps: function (t) {
          var e = r("qex")._("5094") === !0;
          return {
            extraProps: { isPillRemovalEnabled: e },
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
            entryPoints: e
              ? {}
              : {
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
