__d(
  "FB4BSupportHomeNewReachExposureQuery.graphql",
  ["FB4BSupportHomeNewReachExposureQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          {
            defaultValue: null,
            kind: "LocalArgument",
            name: "legacyAccountID",
          },
        ],
        t = [
          {
            kind: "Variable",
            name: "legacy_account_id",
            variableName: "legacyAccountID",
          },
        ],
        r = {
          alias: null,
          args: [
            { kind: "Literal", name: "disable_auto_log_exposures", value: !1 },
            {
              kind: "Literal",
              name: "qe_universe",
              value: "risk_disabled_new_reach_impression_opportunity_universe",
            },
          ],
          concreteType: "QECheck",
          kind: "LinkedField",
          name: "qe_check",
          plural: !1,
          selections: [
            {
              alias: null,
              args: [
                { kind: "Literal", name: "bool_default", value: !1 },
                { kind: "Literal", name: "param_name", value: "enabled" },
              ],
              kind: "ScalarField",
              name: "bool",
              storageKey: 'bool(bool_default:false,param_name:"enabled")',
            },
          ],
          storageKey:
            'qe_check(disable_auto_log_exposures:false,qe_universe:"risk_disabled_new_reach_impression_opportunity_universe")',
        };
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "FB4BSupportHomeNewReachExposureQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: "AdAccount",
              kind: "LinkedField",
              name: "ad_account",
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
          name: "FB4BSupportHomeNewReachExposureQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: "AdAccount",
              kind: "LinkedField",
              name: "ad_account",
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
          id: n("FB4BSupportHomeNewReachExposureQuery_facebookRelayOperation"),
          metadata: {},
          name: "FB4BSupportHomeNewReachExposureQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
