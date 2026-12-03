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
        t = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "includeInternalImages",
        },
        n = { defaultValue: null, kind: "LocalArgument", name: "mediaType" },
        r = { defaultValue: null, kind: "LocalArgument", name: "tags" },
        o = [{ kind: "Variable", name: "id", variableName: "adAccountID" }],
        a = {
          alias: null,
          args: [
            {
              kind: "Variable",
              name: "include_internal_images",
              variableName: "includeInternalImages",
            },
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
        i = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: [e, t, n, r],
          kind: "Fragment",
          metadata: { throwOnFieldError: !0 },
          name: "AdsMediaLibraryTagSearchMediaQuery",
          selections: [
            {
              alias: null,
              args: o,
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
                        selections: [a],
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
          argumentDefinitions: [e, r, n, t],
          kind: "Operation",
          name: "AdsMediaLibraryTagSearchMediaQuery",
          selections: [
            {
              alias: null,
              args: o,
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
                      selections: [a, i],
                      storageKey: null,
                    },
                  ],
                  type: "AdsPaymentAccount",
                  abstractKey: "__isAdsPaymentAccount",
                },
                i,
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: "41291687433763142",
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
