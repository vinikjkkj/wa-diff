__d(
  "BizKitSettingsSetReviewStatusForIGBusinessUserMutation.graphql",
  [
    "BizKitSettingsSetReviewStatusForIGBusinessUserMutation_facebookRelayOperation",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "business_id",
        },
        t = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "business_user_id",
        },
        r = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "review_status",
        },
        o = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "surface_params",
        },
        a = [
          {
            kind: "Variable",
            name: "business_id",
            variableName: "business_id",
          },
          {
            kind: "Variable",
            name: "business_user_id",
            variableName: "business_user_id",
          },
          {
            kind: "Variable",
            name: "review_status",
            variableName: "review_status",
          },
          {
            kind: "Variable",
            name: "surface_params",
            variableName: "surface_params",
          },
        ],
        i = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "is_target_user_hidden_ig_review_pending",
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: [e, t, r, o],
          kind: "Fragment",
          metadata: null,
          name: "BizKitSettingsSetReviewStatusForIGBusinessUserMutation",
          selections: [
            {
              alias: null,
              args: a,
              concreteType: "BusinessUser",
              kind: "LinkedField",
              name: "set_review_status_for_ig_business_user",
              plural: !1,
              selections: [i],
              storageKey: null,
            },
          ],
          type: "Mutation",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [e, t, o, r],
          kind: "Operation",
          name: "BizKitSettingsSetReviewStatusForIGBusinessUserMutation",
          selections: [
            {
              alias: null,
              args: a,
              concreteType: "BusinessUser",
              kind: "LinkedField",
              name: "set_review_status_for_ig_business_user",
              plural: !1,
              selections: [
                i,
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
          id: n(
            "BizKitSettingsSetReviewStatusForIGBusinessUserMutation_facebookRelayOperation",
          ),
          metadata: {},
          name: "BizKitSettingsSetReviewStatusForIGBusinessUserMutation",
          operationKind: "mutation",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
