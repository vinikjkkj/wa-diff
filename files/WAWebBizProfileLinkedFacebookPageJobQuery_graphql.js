__d(
  "WAWebBizProfileLinkedFacebookPageJobQuery.graphql",
  ["WAWebBizProfileLinkedFacebookPageJobQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        },
        t = {
          alias: null,
          args: null,
          concreteType: "XFBWaBizLinkedAccountsAdStatus",
          kind: "LinkedField",
          name: "ad_status",
          plural: !1,
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "has_created_ad",
              storageKey: null,
            },
          ],
          storageKey: null,
        },
        r = {
          alias: null,
          args: null,
          concreteType: "XFBWaBizLinkedAccountsFBPage",
          kind: "LinkedField",
          name: "fb_page",
          plural: !1,
          selections: [
            e,
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "display_name",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "shown_on_profile",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              concreteType: "XFBWaBizLinkedAccountsProfilePicture",
              kind: "LinkedField",
              name: "profile_picture",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "url",
                  storageKey: null,
                },
              ],
              storageKey: null,
            },
            t,
          ],
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: [],
          kind: "Fragment",
          metadata: null,
          name: "WAWebBizProfileLinkedFacebookPageJobQuery",
          selections: [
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
                    r,
                    {
                      alias: null,
                      args: null,
                      concreteType: "XFBWaBizLinkedAccountsWAAdIdentity",
                      kind: "LinkedField",
                      name: "wa_ad_identity",
                      plural: !1,
                      selections: [t],
                      storageKey: null,
                    },
                  ],
                  storageKey: null,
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
          argumentDefinitions: [],
          kind: "Operation",
          name: "WAWebBizProfileLinkedFacebookPageJobQuery",
          selections: [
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
                    r,
                    {
                      alias: null,
                      args: null,
                      concreteType: "XFBWaBizLinkedAccountsWAAdIdentity",
                      kind: "LinkedField",
                      name: "wa_ad_identity",
                      plural: !1,
                      selections: [t, e],
                      storageKey: null,
                    },
                  ],
                  storageKey: null,
                },
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: n(
            "WAWebBizProfileLinkedFacebookPageJobQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "WAWebBizProfileLinkedFacebookPageJobQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
