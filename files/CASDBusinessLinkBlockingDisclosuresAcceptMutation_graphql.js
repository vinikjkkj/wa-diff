__d(
  "CASDBusinessLinkBlockingDisclosuresAcceptMutation.graphql",
  ["CASDBusinessLinkBlockingDisclosuresAcceptMutation_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = { defaultValue: null, kind: "LocalArgument", name: "authParams" },
        t = { defaultValue: null, kind: "LocalArgument", name: "businessId" },
        r = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "disclosureType",
        },
        o = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "disclosureVersion",
        },
        a = { defaultValue: null, kind: "LocalArgument", name: "entryPoint" },
        i = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "interpreterInfo",
        },
        l = [
          {
            alias: null,
            args: [
              {
                kind: "Variable",
                name: "auth_params",
                variableName: "authParams",
              },
              {
                kind: "Variable",
                name: "business_id",
                variableName: "businessId",
              },
              {
                kind: "Variable",
                name: "disclosure_type",
                variableName: "disclosureType",
              },
              {
                kind: "Variable",
                name: "disclosure_version",
                variableName: "disclosureVersion",
              },
              {
                kind: "Variable",
                name: "entry_point",
                variableName: "entryPoint",
              },
              {
                kind: "Variable",
                name: "interpreter_info",
                variableName: "interpreterInfo",
              },
            ],
            concreteType: "BLBlockingDisclosureResponse",
            kind: "LinkedField",
            name: "casd_bl_accept_linking_disclosure",
            plural: !1,
            selections: [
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
        ];
      return {
        fragment: {
          argumentDefinitions: [e, t, r, o, a, i],
          kind: "Fragment",
          metadata: null,
          name: "CASDBusinessLinkBlockingDisclosuresAcceptMutation",
          selections: l,
          type: "Mutation",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [i, r, o, e, t, a],
          kind: "Operation",
          name: "CASDBusinessLinkBlockingDisclosuresAcceptMutation",
          selections: l,
        },
        params: {
          id: n(
            "CASDBusinessLinkBlockingDisclosuresAcceptMutation_facebookRelayOperation",
          ),
          metadata: {},
          name: "CASDBusinessLinkBlockingDisclosuresAcceptMutation",
          operationKind: "mutation",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
