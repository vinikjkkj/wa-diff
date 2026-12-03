__d(
  "WAWebBizAiUpiPaymentAccountPaymentsQuery.graphql",
  ["WAWebBizAiUpiPaymentAccountPaymentsQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [{ defaultValue: null, kind: "LocalArgument", name: "asset_id" }],
        t = [{ kind: "Variable", name: "asset_id", variableName: "asset_id" }],
        r = {
          alias: null,
          args: null,
          concreteType: "OmniBizAIPaymentsMethod",
          kind: "LinkedField",
          name: "methods",
          plural: !0,
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "payment_method_id",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              concreteType: "OmniBizAIPaymentsMethodChannel",
              kind: "LinkedField",
              name: "channels",
              plural: !0,
              selections: [
                {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "channel",
                  storageKey: null,
                },
                {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "asset_id",
                  storageKey: null,
                },
                {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "saved",
                  storageKey: null,
                },
                {
                  alias: null,
                  args: null,
                  concreteType: "OmniBizAIPaymentsSavedField",
                  kind: "LinkedField",
                  name: "saved_fields",
                  plural: !0,
                  selections: [
                    {
                      alias: null,
                      args: null,
                      kind: "ScalarField",
                      name: "key",
                      storageKey: null,
                    },
                    {
                      alias: null,
                      args: null,
                      kind: "ScalarField",
                      name: "value",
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
        };
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: { throwOnFieldError: !0 },
          name: "WAWebBizAiUpiPaymentAccountPaymentsQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: "OmniBizAIPayments",
              kind: "LinkedField",
              name: "omni_bizai_payments",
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
          name: "WAWebBizAiUpiPaymentAccountPaymentsQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: "OmniBizAIPayments",
              kind: "LinkedField",
              name: "omni_bizai_payments",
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
            "WAWebBizAiUpiPaymentAccountPaymentsQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "WAWebBizAiUpiPaymentAccountPaymentsQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
