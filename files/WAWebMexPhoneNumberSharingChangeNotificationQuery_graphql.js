__d(
  "WAWebMexPhoneNumberSharingChangeNotificationQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
        {
          alias: null,
          args: null,
          concreteType: "XWA2PhoneNumberSharingChangeNotification",
          kind: "LinkedField",
          name: "xwa2_notify_phone_number_sharing_change",
          plural: !1,
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "lid_jid",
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
          name: "WAWebMexPhoneNumberSharingChangeNotificationQuery",
          selections: e,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [],
          kind: "Operation",
          name: "WAWebMexPhoneNumberSharingChangeNotificationQuery",
          selections: e,
        },
        params: {
          id: "28765657166450329",
          metadata: {},
          name: "WAWebMexPhoneNumberSharingChangeNotificationQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
