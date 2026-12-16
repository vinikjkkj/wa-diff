__d(
  "WAWebWorkPublicIdentityFetchJobOrgsQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [{ defaultValue: null, kind: "LocalArgument", name: "ids" }],
        t = [
          {
            alias: null,
            args: [{ kind: "Variable", name: "ids", variableName: "ids" }],
            concreteType: "XWAWorkPublicOrgInfo",
            kind: "LinkedField",
            name: "xwa_whatsapp_for_work_public_org_info",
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
                name: "name",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "logo_handle",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "logo_url",
                storageKey: null,
              },
            ],
            storageKey: null,
          },
        ];
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "WAWebWorkPublicIdentityFetchJobOrgsQuery",
          selections: t,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "WAWebWorkPublicIdentityFetchJobOrgsQuery",
          selections: t,
        },
        params: {
          id: "29829451713317681",
          metadata: {},
          name: "WAWebWorkPublicIdentityFetchJobOrgsQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
