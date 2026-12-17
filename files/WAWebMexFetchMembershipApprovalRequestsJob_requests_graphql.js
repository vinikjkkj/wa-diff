__d(
  "WAWebMexFetchMembershipApprovalRequestsJob_requests.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
        {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "jid",
          storageKey: null,
        },
        {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "pn",
          storageKey: null,
        },
        {
          condition: "include_username",
          kind: "Condition",
          passingValue: !0,
          selections: [
            {
              alias: null,
              args: null,
              concreteType: null,
              kind: "LinkedField",
              name: "username_info",
              plural: !1,
              selections: [
                {
                  kind: "InlineFragment",
                  selections: [
                    {
                      alias: null,
                      args: null,
                      kind: "ScalarField",
                      name: "username",
                      storageKey: null,
                    },
                  ],
                  type: "XWA2Username",
                  abstractKey: null,
                },
              ],
              storageKey: null,
            },
          ],
        },
      ];
      return {
        argumentDefinitions: [
          { kind: "RootArgument", name: "include_membership_form" },
          { kind: "RootArgument", name: "include_username" },
        ],
        kind: "Fragment",
        metadata: null,
        name: "WAWebMexFetchMembershipApprovalRequestsJob_requests",
        selections: [
          {
            alias: null,
            args: null,
            concreteType: "XWA2GroupMembershipRequestEdge",
            kind: "LinkedField",
            name: "edges",
            plural: !0,
            selections: [
              {
                alias: null,
                args: null,
                concreteType: "XWA2GroupMembershipRequest",
                kind: "LinkedField",
                name: "node",
                plural: !1,
                selections: [
                  {
                    alias: null,
                    args: null,
                    concreteType: "XWA2User",
                    kind: "LinkedField",
                    name: "user",
                    plural: !1,
                    selections: e,
                    storageKey: null,
                  },
                  {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "request_method",
                    storageKey: null,
                  },
                  {
                    alias: null,
                    args: null,
                    concreteType: "XWA2User",
                    kind: "LinkedField",
                    name: "requestor",
                    plural: !1,
                    selections: e,
                    storageKey: null,
                  },
                  {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "request_time",
                    storageKey: null,
                  },
                  {
                    condition: "include_membership_form",
                    kind: "Condition",
                    passingValue: !0,
                    selections: [
                      {
                        alias: null,
                        args: null,
                        concreteType:
                          "XWA2GroupMembershipRequestMembershipFormResponse",
                        kind: "LinkedField",
                        name: "membership_form",
                        plural: !1,
                        selections: [
                          {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "key_id",
                            storageKey: null,
                          },
                          {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "encrypted_payload",
                            storageKey: null,
                          },
                          {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "request_id",
                            storageKey: null,
                          },
                          {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "reporting_token",
                            storageKey: null,
                          },
                          {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "reporting_token_version",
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
            ],
            storageKey: null,
          },
        ],
        type: "XWA2GroupMembershipRequestConnection",
        abstractKey: null,
      };
    })();
    a.exports = e;
  },
  null,
);
