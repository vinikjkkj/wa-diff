__d(
  "WAWebMexFetchNewsletterAdminProfilesJobQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "admin_profile_ids",
        },
        t = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "newsletter_id",
        },
        n = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        },
        r = [
          {
            alias: null,
            args: [
              {
                fields: [
                  {
                    kind: "Variable",
                    name: "admin_profile_ids",
                    variableName: "admin_profile_ids",
                  },
                  {
                    kind: "Variable",
                    name: "newsletter_id",
                    variableName: "newsletter_id",
                  },
                ],
                kind: "ObjectValue",
                name: "input",
              },
            ],
            concreteType: "XWA2NewsletterAdminProfilesResponse",
            kind: "LinkedField",
            name: "xwa2_newsletter_admin_profiles",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                concreteType: "XWA2NewsletterAdminProfile",
                kind: "LinkedField",
                name: "admin_profiles",
                plural: !0,
                selections: [
                  n,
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
                    concreteType: "XWA2Picture",
                    kind: "LinkedField",
                    name: "picture",
                    plural: !1,
                    selections: [
                      n,
                      {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "direct_path",
                        storageKey: null,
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
          argumentDefinitions: [e, t],
          kind: "Fragment",
          metadata: null,
          name: "WAWebMexFetchNewsletterAdminProfilesJobQuery",
          selections: r,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [t, e],
          kind: "Operation",
          name: "WAWebMexFetchNewsletterAdminProfilesJobQuery",
          selections: r,
        },
        params: {
          id: "29890172817338492",
          metadata: {},
          name: "WAWebMexFetchNewsletterAdminProfilesJobQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
