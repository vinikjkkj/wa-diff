__d(
  "WAWebWorkPublicIdentityFetchJobContactsQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "includeCards",
        },
        t = { defaultValue: null, kind: "LocalArgument", name: "lids" },
        n = [
          {
            alias: null,
            args: [{ kind: "Variable", name: "lids", variableName: "lids" }],
            concreteType: "XWAWorkPublicContactInfo",
            kind: "LinkedField",
            name: "xwa_whatsapp_for_work_public_work_contact_info",
            plural: !0,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "lid",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "status",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "work_org_id",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "work_hours",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_work_hours_public",
                storageKey: null,
              },
              {
                condition: "includeCards",
                kind: "Condition",
                passingValue: !0,
                selections: [
                  {
                    alias: null,
                    args: null,
                    concreteType: "XWAWorkPublicOrgInfo",
                    kind: "LinkedField",
                    name: "public_org_info",
                    plural: !1,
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
                ],
              },
            ],
            storageKey: null,
          },
        ];
      return {
        fragment: {
          argumentDefinitions: [e, t],
          kind: "Fragment",
          metadata: null,
          name: "WAWebWorkPublicIdentityFetchJobContactsQuery",
          selections: n,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [t, e],
          kind: "Operation",
          name: "WAWebWorkPublicIdentityFetchJobContactsQuery",
          selections: n,
        },
        params: {
          id: "30003273869280837",
          metadata: {},
          name: "WAWebWorkPublicIdentityFetchJobContactsQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
