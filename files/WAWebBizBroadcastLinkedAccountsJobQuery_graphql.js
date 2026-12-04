__d(
  "WAWebBizBroadcastLinkedAccountsJobQuery.graphql",
  ["WAWebBizBroadcastLinkedAccountsJobQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
        {
          alias: null,
          args: null,
          concreteType: "XFBWhatsAppBizLinkedAccountsResponse",
          kind: "LinkedField",
          name: "xfb_wa_biz_linked_accounts",
          plural: !1,
          selections: [
            {
              alias: null,
              args: null,
              concreteType: "XFBWhatsAppBizLinkedAccounts",
              kind: "LinkedField",
              name: "linked_accounts",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: null,
                  concreteType: "XFBWaBizLinkedAccountsFBPage",
                  kind: "LinkedField",
                  name: "fb_page",
                  plural: !1,
                  selections: [
                    {
                      alias: null,
                      args: null,
                      kind: "ScalarField",
                      name: "id",
                      storageKey: null,
                    },
                  ],
                  storageKey: null,
                },
                {
                  alias: null,
                  args: null,
                  concreteType: "XFBWaBizLinkedAccountsIGProfessional",
                  kind: "LinkedField",
                  name: "ig_professional",
                  plural: !1,
                  selections: [
                    {
                      alias: null,
                      args: null,
                      kind: "ScalarField",
                      name: "ig_handle",
                      storageKey: null,
                    },
                  ],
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
          name: "WAWebBizBroadcastLinkedAccountsJobQuery",
          selections: e,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [],
          kind: "Operation",
          name: "WAWebBizBroadcastLinkedAccountsJobQuery",
          selections: e,
        },
        params: {
          id: n(
            "WAWebBizBroadcastLinkedAccountsJobQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "WAWebBizBroadcastLinkedAccountsJobQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
