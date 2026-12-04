__d(
  "MAIBAWhatsAppAccountSelectorQuery.graphql",
  ["relay-runtime"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          { defaultValue: null, kind: "LocalArgument", name: "businessID" },
          { defaultValue: null, kind: "LocalArgument", name: "searchTerm" },
        ],
        t = [{ kind: "Variable", name: "id", variableName: "businessID" }],
        n = [
          { kind: "Literal", name: "first", value: 25 },
          { kind: "Variable", name: "search_term", variableName: "searchTerm" },
        ],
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
          name: "MAIBAWhatsAppAccountSelectorQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: "AdBusiness",
              kind: "LinkedField",
              name: "business",
              plural: !1,
              selections: [
                {
                  args: null,
                  kind: "FragmentSpread",
                  name: "MAIBAWhatsAppAccountSelector_business",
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
          name: "MAIBAWhatsAppAccountSelectorQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: "AdBusiness",
              kind: "LinkedField",
              name: "business",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: n,
                  concreteType: "AdBusinessSupportWhatsappAccountsConnection",
                  kind: "LinkedField",
                  name: "support_whatsapp_accounts",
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
                            r,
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
                {
                  alias: null,
                  args: n,
                  filters: ["search_term"],
                  handle: "connection",
                  key: "MAIBAWhatsAppAccountSelector_support_whatsapp_accounts",
                  kind: "LinkedHandle",
                  name: "support_whatsapp_accounts",
                },
                r,
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: "29597070736578889",
          metadata: {},
          name: "MAIBAWhatsAppAccountSelectorQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    (n("relay-runtime").PreloadableQueryRegistry.set(e.params.id, e),
      (a.exports = e));
  },
  null,
);
