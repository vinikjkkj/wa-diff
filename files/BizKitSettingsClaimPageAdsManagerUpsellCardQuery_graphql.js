__d(
  "BizKitSettingsClaimPageAdsManagerUpsellCardQuery.graphql",
  ["BizKitSettingsClaimPageAdsManagerUpsellCardQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          { defaultValue: null, kind: "LocalArgument", name: "businessID" },
          { defaultValue: null, kind: "LocalArgument", name: "pageID" },
        ],
        t = [{ kind: "Variable", name: "id", variableName: "businessID" }],
        r = [{ kind: "Variable", name: "page_id", variableName: "pageID" }],
        o = {
          alias: null,
          args: r,
          kind: "ScalarField",
          name: "can_show_page_claim_ads_manager_upsell",
          storageKey: null,
        },
        a = {
          alias: null,
          args: r,
          kind: "ScalarField",
          name: "page_claim_ads_manager_upsell_ad_account_id",
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "BizKitSettingsClaimPageAdsManagerUpsellCardQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: "AdBusiness",
              kind: "LinkedField",
              name: "business",
              plural: !1,
              selections: [o, a],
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
          name: "BizKitSettingsClaimPageAdsManagerUpsellCardQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: "AdBusiness",
              kind: "LinkedField",
              name: "business",
              plural: !1,
              selections: [
                o,
                a,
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
            "BizKitSettingsClaimPageAdsManagerUpsellCardQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "BizKitSettingsClaimPageAdsManagerUpsellCardQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
