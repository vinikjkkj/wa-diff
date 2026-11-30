__d(
  "CommerceManagerUtils_account.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
      argumentDefinitions: [{ kind: "RootArgument", name: "locationPageID" }],
      kind: "Fragment",
      metadata: { mask: !1 },
      name: "CommerceManagerUtils_account",
      selections: [
        {
          alias: "paymentProvider",
          args: [
            {
              kind: "Variable",
              name: "location_page_id",
              variableName: "locationPageID",
            },
          ],
          kind: "ScalarField",
          name: "payment_provider_localized",
          storageKey: null,
        },
        {
          alias: "permission",
          args: [{ kind: "Literal", name: "action", value: "BASIC" }],
          concreteType: "SellerProfilePermissionForAction",
          kind: "LinkedField",
          name: "permission_check",
          plural: !1,
          selections: [
            {
              alias: "hasPermission",
              args: null,
              kind: "ScalarField",
              name: "has_permission",
              storageKey: null,
            },
          ],
          storageKey: 'permission_check(action:"BASIC")',
        },
        {
          alias: "status",
          args: null,
          kind: "ScalarField",
          name: "merchant_status",
          storageKey: null,
        },
      ],
      type: "CommerceMerchantSettings",
      abstractKey: null,
    };
    a.exports = e;
  },
  null,
);
