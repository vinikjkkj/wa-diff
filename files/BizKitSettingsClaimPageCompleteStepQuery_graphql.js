__d(
  "BizKitSettingsClaimPageCompleteStepQuery.graphql",
  ["BizKitSettingsClaimPageCompleteStepQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          { defaultValue: null, kind: "LocalArgument", name: "businessID" },
          { defaultValue: null, kind: "LocalArgument", name: "pageID" },
        ],
        t = [{ kind: "Variable", name: "id", variableName: "businessID" }],
        r = {
          alias: null,
          args: [{ kind: "Variable", name: "page_id", variableName: "pageID" }],
          kind: "ScalarField",
          name: "page_claim_syd_handoff_url",
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "BizKitSettingsClaimPageCompleteStepQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: "AdBusiness",
              kind: "LinkedField",
              name: "business",
              plural: !1,
              selections: [r],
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
          name: "BizKitSettingsClaimPageCompleteStepQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: "AdBusiness",
              kind: "LinkedField",
              name: "business",
              plural: !1,
              selections: [
                r,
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
            "BizKitSettingsClaimPageCompleteStepQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "BizKitSettingsClaimPageCompleteStepQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
