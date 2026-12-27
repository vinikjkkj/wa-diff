__d(
  "GenericBusinessReviewEmailVerificationWizardQuery.graphql",
  ["GenericBusinessReviewEmailVerificationWizardQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          {
            defaultValue: null,
            kind: "LocalArgument",
            name: "authenticatable_entity_id",
          },
          { defaultValue: null, kind: "LocalArgument", name: "bap_product" },
        ],
        t = [
          {
            alias: null,
            args: [
              {
                kind: "Variable",
                name: "authenticatable_entity_id",
                variableName: "authenticatable_entity_id",
              },
              {
                kind: "Variable",
                name: "bap_product",
                variableName: "bap_product",
              },
            ],
            kind: "ScalarField",
            name: "xfb_get_busines_verification_status",
            storageKey: null,
          },
        ];
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "GenericBusinessReviewEmailVerificationWizardQuery",
          selections: t,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "GenericBusinessReviewEmailVerificationWizardQuery",
          selections: t,
        },
        params: {
          id: n(
            "GenericBusinessReviewEmailVerificationWizardQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "GenericBusinessReviewEmailVerificationWizardQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
