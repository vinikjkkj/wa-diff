__d(
  "WAMFlowsCTWAEditorModalContextualQuery.graphql",
  ["WAMFlowsCTWAEditorModalContextualQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "adAccountID",
        },
        t = { defaultValue: null, kind: "LocalArgument", name: "adObjective" },
        r = { defaultValue: null, kind: "LocalArgument", name: "businessName" },
        o = { defaultValue: null, kind: "LocalArgument", name: "flowId" },
        a = { defaultValue: null, kind: "LocalArgument", name: "pageID" },
        i = { defaultValue: null, kind: "LocalArgument", name: "skipRequest" },
        l = [
          {
            kind: "Variable",
            name: "ad_account_id",
            variableName: "adAccountID",
          },
          { kind: "Variable", name: "flow_id", variableName: "flowId" },
          { kind: "Variable", name: "page_id", variableName: "pageID" },
        ],
        s = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "welj",
          storageKey: null,
        },
        u = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "status",
          storageKey: null,
        },
        c = {
          alias: "flowJSON",
          args: [
            {
              kind: "Variable",
              name: "ad_objective",
              variableName: "adObjective",
            },
            {
              kind: "Variable",
              name: "business_name",
              variableName: "businessName",
            },
          ],
          kind: "ScalarField",
          name: "xfb_wa_flows_template_for_ctwa",
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: [e, t, r, o, a, i],
          kind: "Fragment",
          metadata: { throwOnFieldError: !0 },
          name: "WAMFlowsCTWAEditorModalContextualQuery",
          selections: [
            {
              condition: "skipRequest",
              kind: "Condition",
              passingValue: !1,
              selections: [
                {
                  kind: "RequiredField",
                  field: {
                    alias: "flow",
                    args: l,
                    concreteType: "XFBWhatsAppExtension",
                    kind: "LinkedField",
                    name: "xfb_ctwa_wa_flow",
                    plural: !1,
                    selections: [
                      { kind: "RequiredField", field: s, action: "THROW" },
                      { kind: "RequiredField", field: u, action: "THROW" },
                    ],
                    storageKey: null,
                  },
                  action: "THROW",
                },
              ],
            },
            c,
          ],
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [o, a, e, i, t, r],
          kind: "Operation",
          name: "WAMFlowsCTWAEditorModalContextualQuery",
          selections: [
            {
              condition: "skipRequest",
              kind: "Condition",
              passingValue: !1,
              selections: [
                {
                  alias: "flow",
                  args: l,
                  concreteType: "XFBWhatsAppExtension",
                  kind: "LinkedField",
                  name: "xfb_ctwa_wa_flow",
                  plural: !1,
                  selections: [
                    s,
                    u,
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
            c,
          ],
        },
        params: {
          id: n(
            "WAMFlowsCTWAEditorModalContextualQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "WAMFlowsCTWAEditorModalContextualQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
