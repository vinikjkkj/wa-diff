__d(
  "MAIBAWhatsAppAccountSelector_business.graphql",
  ["MAIBAWhatsAppAccountSelectorPaginationQuery.graphql"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = ["support_whatsapp_accounts"],
        t = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        };
      return {
        argumentDefinitions: [
          { defaultValue: 25, kind: "LocalArgument", name: "count" },
          { defaultValue: null, kind: "LocalArgument", name: "cursor" },
          { kind: "RootArgument", name: "searchTerm" },
        ],
        kind: "Fragment",
        metadata: {
          connection: [
            { count: "count", cursor: "cursor", direction: "forward", path: e },
          ],
          refetch: {
            connection: {
              forward: { count: "count", cursor: "cursor" },
              backward: null,
              path: e,
            },
            fragmentPathInResult: ["node"],
            operation: n("MAIBAWhatsAppAccountSelectorPaginationQuery.graphql"),
            identifierInfo: {
              identifierField: "id",
              identifierQueryVariableName: "id",
            },
          },
          throwOnFieldError: !0,
        },
        name: "MAIBAWhatsAppAccountSelector_business",
        selections: [
          {
            alias: "support_whatsapp_accounts",
            args: [
              {
                kind: "Variable",
                name: "search_term",
                variableName: "searchTerm",
              },
            ],
            concreteType: "AdBusinessSupportWhatsappAccountsConnection",
            kind: "LinkedField",
            name: "__MAIBAWhatsAppAccountSelector_support_whatsapp_accounts_connection",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                concreteType: "AdBusinessSupportWhatsappAccountsEdge",
                kind: "LinkedField",
                name: "edges",
                plural: !0,
                selections: [
                  {
                    alias: null,
                    args: null,
                    concreteType: "WhatsAppAccount",
                    kind: "LinkedField",
                    name: "node",
                    plural: !1,
                    selections: [
                      {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "display_phone_number",
                        storageKey: null,
                      },
                      t,
                      {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "name",
                        storageKey: null,
                      },
                      {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "__typename",
                        storageKey: null,
                      },
                    ],
                    storageKey: null,
                  },
                  {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "cursor",
                    storageKey: null,
                  },
                ],
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                concreteType: "PageInfo",
                kind: "LinkedField",
                name: "page_info",
                plural: !1,
                selections: [
                  {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "end_cursor",
                    storageKey: null,
                  },
                  {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "has_next_page",
                    storageKey: null,
                  },
                ],
                storageKey: null,
              },
            ],
            storageKey: null,
          },
          t,
        ],
        type: "AdBusiness",
        abstractKey: null,
      };
    })();
    a.exports = e;
  },
  null,
);
