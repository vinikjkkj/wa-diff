__d(
  "AdsPLRAlphaBetaCheckUtilLogEntryPointExposureMutation.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "ad_account_id",
        },
        t = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "requires_full_report",
        },
        n = { defaultValue: null, kind: "LocalArgument", name: "surface" },
        r = [
          {
            alias: null,
            args: [
              {
                kind: "Variable",
                name: "ad_account_id",
                variableName: "ad_account_id",
              },
              {
                kind: "Variable",
                name: "requires_full_report",
                variableName: "requires_full_report",
              },
              { kind: "Variable", name: "surface", variableName: "surface" },
            ],
            concreteType: "LogPLREntryPointExposurePayload",
            kind: "LinkedField",
            name: "log_plr_entry_point_exposure",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "success",
                storageKey: null,
              },
            ],
            storageKey: null,
          },
        ];
      return {
        fragment: {
          argumentDefinitions: [e, t, n],
          kind: "Fragment",
          metadata: null,
          name: "AdsPLRAlphaBetaCheckUtilLogEntryPointExposureMutation",
          selections: r,
          type: "Mutation",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [e, n, t],
          kind: "Operation",
          name: "AdsPLRAlphaBetaCheckUtilLogEntryPointExposureMutation",
          selections: r,
        },
        params: {
          id: "39232245496420431",
          metadata: {},
          name: "AdsPLRAlphaBetaCheckUtilLogEntryPointExposureMutation",
          operationKind: "mutation",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
