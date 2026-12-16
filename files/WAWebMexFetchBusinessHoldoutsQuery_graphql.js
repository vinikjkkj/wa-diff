__d(
  "WAWebMexFetchBusinessHoldoutsQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "holdouts_input",
        },
        t = { defaultValue: null, kind: "LocalArgument", name: "input" },
        n = [{ kind: "Variable", name: "input", variableName: "input" }],
        r = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "jid",
          storageKey: null,
        },
        o = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "__typename",
          storageKey: null,
        },
        a = {
          alias: null,
          args: [
            { kind: "Variable", name: "input", variableName: "holdouts_input" },
          ],
          concreteType: null,
          kind: "LinkedField",
          name: "business_holdouts_info",
          plural: !1,
          selections: [
            o,
            {
              kind: "InlineFragment",
              selections: [
                {
                  alias: null,
                  args: null,
                  concreteType: "XWA2BusinessHoldoutAssignment",
                  kind: "LinkedField",
                  name: "assignments",
                  plural: !0,
                  selections: [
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
                      name: "arm",
                      storageKey: null,
                    },
                    {
                      alias: null,
                      args: null,
                      kind: "ScalarField",
                      name: "version",
                      storageKey: null,
                    },
                  ],
                  storageKey: null,
                },
              ],
              type: "XWA2BusinessHoldouts",
              abstractKey: null,
            },
          ],
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: [e, t],
          kind: "Fragment",
          metadata: null,
          name: "WAWebMexFetchBusinessHoldoutsQuery",
          selections: [
            {
              alias: null,
              args: n,
              concreteType: null,
              kind: "LinkedField",
              name: "xwa2_fetch_wa_users",
              plural: !0,
              selections: [r, a],
              storageKey: null,
            },
          ],
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [t, e],
          kind: "Operation",
          name: "WAWebMexFetchBusinessHoldoutsQuery",
          selections: [
            {
              alias: null,
              args: n,
              concreteType: null,
              kind: "LinkedField",
              name: "xwa2_fetch_wa_users",
              plural: !0,
              selections: [
                o,
                r,
                a,
                {
                  kind: "InlineFragment",
                  selections: [
                    {
                      alias: null,
                      args: null,
                      kind: "ScalarField",
                      name: "id",
                      storageKey: null,
                    },
                  ],
                  type: "XWA2User",
                  abstractKey: null,
                },
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: "29758182570485215",
          metadata: {},
          name: "WAWebMexFetchBusinessHoldoutsQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
