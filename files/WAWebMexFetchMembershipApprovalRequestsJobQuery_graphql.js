__d(
  "WAWebMexFetchMembershipApprovalRequestsJobQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = { defaultValue: null, kind: "LocalArgument", name: "id" },
        t = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "include_membership_form",
        },
        n = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "include_username",
        },
        r = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "query_context",
        },
        o = [
          {
            fields: [
              { kind: "Variable", name: "group_id", variableName: "id" },
              {
                kind: "Variable",
                name: "query_context",
                variableName: "query_context",
              },
            ],
            kind: "ObjectValue",
            name: "group_input",
          },
        ],
        a = [
          {
            alias: null,
            args: null,
            concreteType: "XWA2GroupMembershipRequestConnection",
            kind: "LinkedField",
            name: "membership_approval_requests",
            plural: !1,
            selections: [
              {
                args: null,
                kind: "FragmentSpread",
                name: "WAWebMexFetchMembershipApprovalRequestsJob_requests",
              },
            ],
            storageKey: null,
          },
        ],
        i = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "__typename",
          storageKey: null,
        },
        l = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        },
        s = [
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
                  i,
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
          l,
        ],
        u = [
          {
            alias: null,
            args: null,
            concreteType: "XWA2GroupMembershipRequestConnection",
            kind: "LinkedField",
            name: "membership_approval_requests",
            plural: !1,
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
                        selections: s,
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
                        selections: s,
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
            storageKey: null,
          },
        ];
      return {
        fragment: {
          argumentDefinitions: [e, t, n, r],
          kind: "Fragment",
          metadata: null,
          name: "WAWebMexFetchMembershipApprovalRequestsJobQuery",
          selections: [
            {
              alias: null,
              args: o,
              concreteType: null,
              kind: "LinkedField",
              name: "xwa2_group_query_by_id",
              plural: !1,
              selections: [
                {
                  kind: "InlineFragment",
                  selections: a,
                  type: "XWA2GroupRegularGroup",
                  abstractKey: null,
                },
                {
                  kind: "InlineFragment",
                  selections: a,
                  type: "XWA2CommunitySubGroup",
                  abstractKey: null,
                },
              ],
              storageKey: null,
            },
          ],
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [e, r, n, t],
          kind: "Operation",
          name: "WAWebMexFetchMembershipApprovalRequestsJobQuery",
          selections: [
            {
              alias: null,
              args: o,
              concreteType: null,
              kind: "LinkedField",
              name: "xwa2_group_query_by_id",
              plural: !1,
              selections: [
                i,
                {
                  kind: "InlineFragment",
                  selections: u,
                  type: "XWA2GroupRegularGroup",
                  abstractKey: null,
                },
                {
                  kind: "InlineFragment",
                  selections: u,
                  type: "XWA2CommunitySubGroup",
                  abstractKey: null,
                },
                l,
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: "29467610452833458",
          metadata: {},
          name: "WAWebMexFetchMembershipApprovalRequestsJobQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
