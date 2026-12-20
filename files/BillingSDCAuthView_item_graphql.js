__d(
  "BillingSDCAuthView_item.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
      argumentDefinitions: [],
      kind: "Fragment",
      metadata: null,
      name: "BillingSDCAuthView_item",
      selections: [
        {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "__typename",
          storageKey: null,
        },
        {
          kind: "InlineFragment",
          selections: [
            {
              args: null,
              kind: "FragmentSpread",
              name: "BillingRiskCredentialRow_item",
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "credential_id",
              storageKey: null,
            },
          ],
          type: "ExternalCreditCard",
          abstractKey: null,
        },
      ],
      type: "PaymentCredential",
      abstractKey: "__isPaymentCredential",
    };
    a.exports = e;
  },
  null,
);
