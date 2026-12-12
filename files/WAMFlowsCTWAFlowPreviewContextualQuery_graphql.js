__d(
  "WAMFlowsCTWAFlowPreviewContextualQuery.graphql",
  ["WAMFlowsCTWAFlowPreviewContextualQuery_facebookRelayOperation"],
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
        o = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "defaultCtaToGetStarted",
        },
        a = { defaultValue: null, kind: "LocalArgument", name: "flowId" },
        i = { defaultValue: null, kind: "LocalArgument", name: "pageID" },
        l = { defaultValue: null, kind: "LocalArgument", name: "skipRequest" },
        s = [
          {
            kind: "Variable",
            name: "ad_account_id",
            variableName: "adAccountID",
          },
          { kind: "Variable", name: "flow_id", variableName: "flowId" },
          { kind: "Variable", name: "page_id", variableName: "pageID" },
        ],
        u = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "welj",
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
            {
              kind: "Variable",
              name: "default_cta_to_get_started",
              variableName: "defaultCtaToGetStarted",
            },
          ],
          kind: "ScalarField",
          name: "xfb_wa_flows_template_for_ctwa",
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: [e, t, r, o, a, i, l],
          kind: "Fragment",
          metadata: { throwOnFieldError: !0 },
          name: "WAMFlowsCTWAFlowPreviewContextualQuery",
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
                    args: s,
                    concreteType: "XFBWhatsAppExtension",
                    kind: "LinkedField",
                    name: "xfb_ctwa_wa_flow",
                    plural: !1,
                    selections: [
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
          argumentDefinitions: [a, i, e, l, t, r, o],
          kind: "Operation",
          name: "WAMFlowsCTWAFlowPreviewContextualQuery",
          selections: [
            {
              condition: "skipRequest",
              kind: "Condition",
              passingValue: !1,
              selections: [
                {
                  alias: "flow",
                  args: s,
                  concreteType: "XFBWhatsAppExtension",
                  kind: "LinkedField",
                  name: "xfb_ctwa_wa_flow",
                  plural: !1,
                  selections: [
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
            "WAMFlowsCTWAFlowPreviewContextualQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "WAMFlowsCTWAFlowPreviewContextualQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
