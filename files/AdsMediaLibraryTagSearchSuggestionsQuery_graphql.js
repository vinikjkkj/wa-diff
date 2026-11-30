__d(
  "AdsMediaLibraryTagSearchSuggestionsQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          { defaultValue: null, kind: "LocalArgument", name: "adAccountID" },
          { defaultValue: null, kind: "LocalArgument", name: "text" },
        ],
        t = [{ kind: "Variable", name: "id", variableName: "adAccountID" }],
        n = {
          alias: null,
          args: [{ kind: "Variable", name: "text", variableName: "text" }],
          kind: "ScalarField",
          name: "media_library_tag_suggestions",
          storageKey: null,
        },
        r = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: { throwOnFieldError: !0 },
          name: "AdsMediaLibraryTagSearchSuggestionsQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: null,
              kind: "LinkedField",
              name: "node",
              plural: !1,
              selections: [
                {
                  fragment: {
                    kind: "InlineFragment",
                    selections: [
                      {
                        alias: null,
                        args: null,
                        concreteType: "AdAccount",
                        kind: "LinkedField",
                        name: "ad_account",
                        plural: !1,
                        selections: [n],
                        storageKey: null,
                      },
                    ],
                    type: "AdsPaymentAccount",
                    abstractKey: "__isAdsPaymentAccount",
                  },
                  kind: "AliasedInlineFragmentSpread",
                  name: "paymentAccount",
                },
              ],
              storageKey: null,
            },
          ],
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "AdsMediaLibraryTagSearchSuggestionsQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: null,
              kind: "LinkedField",
              name: "node",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "__typename",
                  storageKey: null,
                },
                {
                  kind: "InlineFragment",
                  selections: [
                    {
                      alias: null,
                      args: null,
                      concreteType: "AdAccount",
                      kind: "LinkedField",
                      name: "ad_account",
                      plural: !1,
                      selections: [n, r],
                      storageKey: null,
                    },
                  ],
                  type: "AdsPaymentAccount",
                  abstractKey: "__isAdsPaymentAccount",
                },
                r,
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: "29336508866009693",
          metadata: {},
          name: "AdsMediaLibraryTagSearchSuggestionsQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
