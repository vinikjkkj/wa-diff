__d(
  "WAWebBizBroadcastForYouNetworkSuggestionJobQuery.graphql",
  ["WAWebBizBroadcastForYouNetworkSuggestionJobQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
        {
          alias: null,
          args: null,
          concreteType: "WhatsAppBBForYouNetworkResponse",
          kind: "LinkedField",
          name: "xfb_wa_bb_for_you_network_suggestion",
          plural: !1,
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "outcome",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              concreteType: "WhatsAppBBForYouNetworkSuggestion",
              kind: "LinkedField",
              name: "suggestion",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "source",
                  storageKey: null,
                },
                {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "asset_id",
                  storageKey: null,
                },
                {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "text",
                  storageKey: null,
                },
                {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "image_url",
                  storageKey: null,
                },
              ],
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
          metadata: null,
          name: "WAWebBizBroadcastForYouNetworkSuggestionJobQuery",
          selections: e,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [],
          kind: "Operation",
          name: "WAWebBizBroadcastForYouNetworkSuggestionJobQuery",
          selections: e,
        },
        params: {
          id: n(
            "WAWebBizBroadcastForYouNetworkSuggestionJobQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "WAWebBizBroadcastForYouNetworkSuggestionJobQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
