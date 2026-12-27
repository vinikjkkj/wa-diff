__d(
  "BizKitPermissionTasksForBusinessAsset_asset.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
      argumentDefinitions: [
        { defaultValue: null, kind: "LocalArgument", name: "businessID" },
      ],
      kind: "Fragment",
      metadata: null,
      name: "BizKitPermissionTasksForBusinessAsset_asset",
      selections: [
        {
          args: [
            {
              kind: "Variable",
              name: "businessID",
              variableName: "businessID",
            },
          ],
          kind: "FragmentSpread",
          name: "useCommonPermissionBehaviorsForBusinessAsset_asset",
        },
        {
          kind: "InlineFragment",
          selections: [
            {
              alias: "proxyForAgency",
              args: [
                {
                  kind: "Variable",
                  name: "business_id",
                  variableName: "businessID",
                },
              ],
              concreteType: null,
              kind: "LinkedField",
              name: "proxy_for_agency",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "__typename",
                  storageKey: null,
                },
              ],
              storageKey: null,
            },
          ],
          type: "ProxiableBusinessObject",
          abstractKey: "__isProxiableBusinessObject",
        },
        {
          kind: "InlineFragment",
          selections: [
            {
              args: null,
              documentName: "BizKitPermissionTasksForBusinessAsset_asset",
              fragmentName: "BizKitPermissionTasksForPageAsset_asset",
              fragmentPropName: "asset",
              kind: "ModuleImport",
            },
          ],
          type: "Page",
          abstractKey: null,
        },
        {
          kind: "InlineFragment",
          selections: [
            {
              args: null,
              documentName: "BizKitPermissionTasksForBusinessAsset_asset",
              fragmentName:
                "BizKitPermissionTasksForInstagramUserV2Asset_asset",
              fragmentPropName: "asset",
              kind: "ModuleImport",
            },
          ],
          type: "InstagramUserV2",
          abstractKey: null,
        },
        {
          kind: "InlineFragment",
          selections: [
            {
              args: null,
              documentName: "BizKitPermissionTasksForBusinessAsset_asset",
              fragmentName:
                "BizKitPermissionTasksForInstagramBusinessAsset_asset",
              fragmentPropName: "asset",
              kind: "ModuleImport",
            },
          ],
          type: "XFBInstagramBusinessAsset",
          abstractKey: null,
        },
        {
          kind: "InlineFragment",
          selections: [
            {
              args: null,
              documentName: "BizKitPermissionTasksForBusinessAsset_asset",
              fragmentName: "BizKitPermissionTasksForApplicationAsset_asset",
              fragmentPropName: "asset",
              kind: "ModuleImport",
            },
          ],
          type: "Application",
          abstractKey: null,
        },
        {
          kind: "InlineFragment",
          selections: [
            {
              args: null,
              documentName: "BizKitPermissionTasksForBusinessAsset_asset",
              fragmentName: "BizKitPermissionTasksForSellerProfileAsset_asset",
              fragmentPropName: "asset",
              kind: "ModuleImport",
            },
          ],
          type: "CommerceMerchantSettings",
          abstractKey: null,
        },
        {
          kind: "InlineFragment",
          selections: [
            {
              args: null,
              documentName: "BizKitPermissionTasksForBusinessAsset_asset",
              fragmentName: "BizKitToolsPermissionTasksForBAGAsset_asset",
              fragmentPropName: "asset",
              kind: "ModuleImport",
            },
          ],
          type: "BusinessResourceGroup",
          abstractKey: null,
        },
        {
          kind: "InlineFragment",
          selections: [
            {
              args: null,
              documentName: "BizKitPermissionTasksForBusinessAsset_asset",
              fragmentName:
                "BizKitPermissionTasksForWhatsAppBusinessAccountAsset_asset",
              fragmentPropName: "asset",
              kind: "ModuleImport",
            },
          ],
          type: "WhatsAppBusinessAccount",
          abstractKey: null,
        },
        {
          kind: "InlineFragment",
          selections: [
            {
              args: null,
              documentName: "BizKitPermissionTasksForBusinessAsset_asset",
              fragmentName:
                "BizKitPermissionTasksForMessagingCustomerBaseAsset_asset",
              fragmentPropName: "asset",
              kind: "ModuleImport",
            },
          ],
          type: "XFBMarketingMessageWhatsAppSubscriberPool",
          abstractKey: null,
        },
      ],
      type: "BusinessObjectWithPermissionManagementUI",
      abstractKey: "__isBusinessObjectWithPermissionManagementUI",
    };
    a.exports = e;
  },
  null,
);
