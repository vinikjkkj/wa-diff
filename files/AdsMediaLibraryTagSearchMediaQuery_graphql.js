__d(
  "AdsMediaLibraryTagSearchMediaQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "adAccountID",
        },
        t = { defaultValue: null, kind: "LocalArgument", name: "mediaType" },
        n = { defaultValue: null, kind: "LocalArgument", name: "tags" },
        r = [{ kind: "Variable", name: "id", variableName: "adAccountID" }],
        o = {
          alias: null,
          args: [
            { kind: "Variable", name: "media_type", variableName: "mediaType" },
            { kind: "Variable", name: "tags", variableName: "tags" },
          ],
          concreteType: "XFBAdMediaLibraryMedia",
          kind: "LinkedField",
          name: "media_library_media_with_tags",
          plural: !0,
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "media_key",
              storageKey: null,
            },
          ],
          storageKey: null,
        },
        a = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: [e, t, n],
          kind: "Fragment",
          metadata: { throwOnFieldError: !0 },
          name: "AdsMediaLibraryTagSearchMediaQuery",
          selections: [
            {
              alias: null,
              args: r,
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
                        selections: [o],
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
          argumentDefinitions: [e, n, t],
          kind: "Operation",
          name: "AdsMediaLibraryTagSearchMediaQuery",
          selections: [
            {
              alias: null,
              args: r,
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
                      selections: [o, a],
                      storageKey: null,
                    },
                  ],
                  type: "AdsPaymentAccount",
                  abstractKey: "__isAdsPaymentAccount",
                },
                a,
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: "29297149463243784",
          metadata: {},
          name: "AdsMediaLibraryTagSearchMediaQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
