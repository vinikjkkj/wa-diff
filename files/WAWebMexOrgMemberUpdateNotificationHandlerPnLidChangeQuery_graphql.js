__d(
  "WAWebMexOrgMemberUpdateNotificationHandlerPnLidChangeQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
        {
          alias: null,
          args: null,
          concreteType: "XWA2OrgNotificationMemberPnLidChangeInfo",
          kind: "LinkedField",
          name: "xwa2_notify_org_on_member_pn_lid_change",
          plural: !1,
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "org_id",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "member_lid",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "new_member_lid",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "phash",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "org_member_updated_ts_usec",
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
          name: "WAWebMexOrgMemberUpdateNotificationHandlerPnLidChangeQuery",
          selections: e,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [],
          kind: "Operation",
          name: "WAWebMexOrgMemberUpdateNotificationHandlerPnLidChangeQuery",
          selections: e,
        },
        params: {
          id: "29149456668082979",
          metadata: {},
          name: "WAWebMexOrgMemberUpdateNotificationHandlerPnLidChangeQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
