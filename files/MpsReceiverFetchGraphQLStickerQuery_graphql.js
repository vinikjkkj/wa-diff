__d(
  "MpsReceiverFetchGraphQLStickerQuery.graphql",
  ["MpsReceiverFetchGraphQLStickerQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          {
            defaultValue: null,
            kind: "LocalArgument",
            name: "receiverFetchId",
          },
        ],
        t = [
          {
            alias: null,
            args: [
              {
                kind: "Variable",
                name: "receiver_fetch_id",
                variableName: "receiverFetchId",
              },
            ],
            concreteType: "MediaReceiverFetchResponse",
            kind: "LinkedField",
            name: "media_receiver_fetch_deidentified",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "receiver_fetch_id",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "cdn_url",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "expiration_timestamp_ms",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "mime_type",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "width",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "height",
                storageKey: null,
              },
            ],
            storageKey: null,
          },
        ];
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "MpsReceiverFetchGraphQLStickerQuery",
          selections: t,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "MpsReceiverFetchGraphQLStickerQuery",
          selections: t,
        },
        params: {
          id: n("MpsReceiverFetchGraphQLStickerQuery_facebookRelayOperation"),
          metadata: {},
          name: "MpsReceiverFetchGraphQLStickerQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
