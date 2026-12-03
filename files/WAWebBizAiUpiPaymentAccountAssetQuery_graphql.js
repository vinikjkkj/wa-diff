__d(
  "WAWebBizAiUpiPaymentAccountAssetQuery.graphql",
  ["WAWebBizAiUpiPaymentAccountAssetQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
        {
          alias: null,
          args: null,
          concreteType: "XFBMetaAIBizAgentWAAIHome",
          kind: "LinkedField",
          name: "xfb_meta_ai_biz_agent_wa_ai_home",
          plural: !1,
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "business_asset_id",
              storageKey: null,
            },
          ],
          storageKey: null,
        },
      ];
      return {
        fragment: {
          argumentDefinitions: [],
          kind: "Fragment",
          metadata: { throwOnFieldError: !0 },
          name: "WAWebBizAiUpiPaymentAccountAssetQuery",
          selections: e,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [],
          kind: "Operation",
          name: "WAWebBizAiUpiPaymentAccountAssetQuery",
          selections: e,
        },
        params: {
          id: n("WAWebBizAiUpiPaymentAccountAssetQuery_facebookRelayOperation"),
          metadata: {},
          name: "WAWebBizAiUpiPaymentAccountAssetQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
