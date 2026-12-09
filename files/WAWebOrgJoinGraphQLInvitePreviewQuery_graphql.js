__d(
  "WAWebOrgJoinGraphQLInvitePreviewQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          { defaultValue: null, kind: "LocalArgument", name: "linkToken" },
        ],
        t = [
          {
            alias: null,
            args: [
              {
                kind: "Variable",
                name: "link_token",
                variableName: "linkToken",
              },
            ],
            concreteType: "XWAOrgInvitePreviewResponse",
            kind: "LinkedField",
            name: "xwa_org_invite_link_preview",
            plural: !1,
            selections: [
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
                name: "error_reason",
                storageKey: null,
              },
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
                concreteType: "XWAOrgInvitePreview",
                kind: "LinkedField",
                name: "org_preview",
                plural: !1,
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
                    name: "description",
                    storageKey: null,
                  },
                  {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "member_count",
                    storageKey: null,
                  },
                  {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "icon_url",
                    storageKey: null,
                  },
                  {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "member_tag_options",
                    storageKey: null,
                  },
                  {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "member_tag_name",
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
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "WAWebOrgJoinGraphQLInvitePreviewQuery",
          selections: t,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "WAWebOrgJoinGraphQLInvitePreviewQuery",
          selections: t,
        },
        params: {
          id: "28812051068487846",
          metadata: {},
          name: "WAWebOrgJoinGraphQLInvitePreviewQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
