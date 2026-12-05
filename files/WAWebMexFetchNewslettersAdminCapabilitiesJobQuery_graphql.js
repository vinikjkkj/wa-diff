__d(
  "WAWebMexFetchNewslettersAdminCapabilitiesJobQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
        {
          alias: null,
          args: null,
          concreteType: "XWA2NewsletterChannelCapabilities",
          kind: "LinkedField",
          name: "xwa2_newsletters_admin_capabilities",
          plural: !0,
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "id",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "capabilities",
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
          name: "WAWebMexFetchNewslettersAdminCapabilitiesJobQuery",
          selections: e,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [],
          kind: "Operation",
          name: "WAWebMexFetchNewslettersAdminCapabilitiesJobQuery",
          selections: e,
        },
        params: {
          id: "29854140540934001",
          metadata: {},
          name: "WAWebMexFetchNewslettersAdminCapabilitiesJobQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
