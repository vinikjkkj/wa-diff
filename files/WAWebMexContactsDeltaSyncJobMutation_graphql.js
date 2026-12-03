__d(
  "WAWebMexContactsDeltaSyncJobMutation.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [{ defaultValue: null, kind: "LocalArgument", name: "input" }],
        t = [
          {
            alias: null,
            args: [{ kind: "Variable", name: "input", variableName: "input" }],
            concreteType: "XWA2DeltaContactSyncPayload",
            kind: "LinkedField",
            name: "xwa2_contacts_delta_sync",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                concreteType: "XWA2DeltaContactSyncResult",
                kind: "LinkedField",
                name: "results",
                plural: !0,
                selections: [
                  {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "client_cached_lid",
                    storageKey: null,
                  },
                  {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "failed",
                    storageKey: null,
                  },
                  {
                    alias: null,
                    args: null,
                    concreteType: null,
                    kind: "LinkedField",
                    name: "detail",
                    plural: !1,
                    selections: [
                      {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "__typename",
                        storageKey: null,
                      },
                      {
                        kind: "InlineFragment",
                        selections: [
                          {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "raw_pn",
                            storageKey: null,
                          },
                          {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "normalized_phone",
                            storageKey: null,
                          },
                          {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "lid",
                            storageKey: null,
                          },
                          {
                            alias: "phone_status",
                            args: null,
                            kind: "ScalarField",
                            name: "status",
                            storageKey: null,
                          },
                        ],
                        type: "XWA2PrimaryContactPhoneSyncOutput",
                        abstractKey: null,
                      },
                      {
                        kind: "InlineFragment",
                        selections: [
                          {
                            alias: "username_status",
                            args: null,
                            kind: "ScalarField",
                            name: "status",
                            storageKey: null,
                          },
                        ],
                        type: "XWA2UsernameSyncOutput",
                        abstractKey: null,
                      },
                    ],
                    storageKey: null,
                  },
                ],
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "retry_after_seconds",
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
          name: "WAWebMexContactsDeltaSyncJobMutation",
          selections: t,
          type: "Mutation",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "WAWebMexContactsDeltaSyncJobMutation",
          selections: t,
        },
        params: {
          id: "29075106388788204",
          metadata: {},
          name: "WAWebMexContactsDeltaSyncJobMutation",
          operationKind: "mutation",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
