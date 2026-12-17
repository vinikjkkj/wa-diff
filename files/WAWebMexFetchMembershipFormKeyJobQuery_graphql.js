__d(
  "WAWebMexFetchMembershipFormKeyJobQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [{ defaultValue: null, kind: "LocalArgument", name: "id" }],
        t = [
          {
            fields: [
              { kind: "Variable", name: "group_id", variableName: "id" },
              { kind: "Literal", name: "query_context", value: "INTERACTIVE" },
            ],
            kind: "ObjectValue",
            name: "group_input",
          },
        ],
        n = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "key_id",
          storageKey: null,
        },
        r = {
          alias: null,
          args: null,
          concreteType: "XWA2GroupEncryptionKeyData",
          kind: "LinkedField",
          name: "group_encryption_key",
          plural: !1,
          selections: [n],
          storageKey: null,
        },
        o = {
          alias: null,
          args: null,
          concreteType: "XWA2GroupEncryptionKeyData",
          kind: "LinkedField",
          name: "membership_form_key",
          plural: !1,
          selections: [
            n,
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "public_key_payload",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "key_update_time",
              storageKey: null,
            },
          ],
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "WAWebMexFetchMembershipFormKeyJobQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: null,
              kind: "LinkedField",
              name: "xwa2_group_query_by_id",
              plural: !1,
              selections: [r, o],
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
          name: "WAWebMexFetchMembershipFormKeyJobQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: null,
              kind: "LinkedField",
              name: "xwa2_group_query_by_id",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "__typename",
                  storageKey: null,
                },
                r,
                o,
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
          ],
        },
        params: {
          id: "39747306628249041",
          metadata: {},
          name: "WAWebMexFetchMembershipFormKeyJobQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
