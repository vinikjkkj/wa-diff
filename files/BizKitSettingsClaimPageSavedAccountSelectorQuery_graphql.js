__d(
  "BizKitSettingsClaimPageSavedAccountSelectorQuery.graphql",
  ["BizKitSettingsClaimPageSavedAccountSelectorQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "active_session",
            storageKey: null,
          },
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
            name: "profile_url",
            storageKey: null,
          },
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "uid",
            storageKey: null,
          },
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "user_type",
            storageKey: null,
          },
        ],
        t = [
          {
            alias: null,
            args: null,
            concreteType: "Viewer",
            kind: "LinkedField",
            name: "viewer",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                concreteType: "BusinessAccountSwitcherData",
                kind: "LinkedField",
                name: "account_switcher_data",
                plural: !1,
                selections: [
                  {
                    alias: null,
                    args: null,
                    concreteType: "XFBGQLBusinessAccountSwitchInfo",
                    kind: "LinkedField",
                    name: "current_user_info",
                    plural: !1,
                    selections: e,
                    storageKey: null,
                  },
                  {
                    alias: null,
                    args: null,
                    concreteType: "XFBGQLBusinessAccountSwitchInfo",
                    kind: "LinkedField",
                    name: "saved_account_info",
                    plural: !0,
                    selections: e,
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
          name: "BizKitSettingsClaimPageSavedAccountSelectorQuery",
          selections: t,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [],
          kind: "Operation",
          name: "BizKitSettingsClaimPageSavedAccountSelectorQuery",
          selections: t,
        },
        params: {
          id: n(
            "BizKitSettingsClaimPageSavedAccountSelectorQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "BizKitSettingsClaimPageSavedAccountSelectorQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
