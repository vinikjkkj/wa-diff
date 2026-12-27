__d(
  "BizKitPermissionTasksForBusinessAssetUser_asset.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
      argumentDefinitions: [
        { defaultValue: null, kind: "LocalArgument", name: "businessID" },
        {
          defaultValue: null,
          kind: "LocalArgument",
          name: "businessScopedUserOrRequestID",
        },
      ],
      kind: "Fragment",
      metadata: null,
      name: "BizKitPermissionTasksForBusinessAssetUser_asset",
      selections: [
        {
          args: [
            {
              kind: "Variable",
              name: "businessID",
              variableName: "businessID",
            },
            {
              kind: "Variable",
              name: "businessScopedUserOrRequestID",
              variableName: "businessScopedUserOrRequestID",
            },
          ],
          kind: "FragmentSpread",
          name: "useCommonPermissionBehaviorsForBusinessAssetUser_asset",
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
              documentName: "BizKitPermissionTasksForBusinessAssetUser_asset",
              fragmentName: "BizKitPermissionTasksForPageAssetUser_asset",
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
              documentName: "BizKitPermissionTasksForBusinessAssetUser_asset",
              fragmentName:
                "BizKitPermissionTasksForInstagramUserV2AssetUser_asset",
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
              documentName: "BizKitPermissionTasksForBusinessAssetUser_asset",
              fragmentName:
                "BizKitPermissionTasksForInstagramBusinessAssetUser_asset",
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
              documentName: "BizKitPermissionTasksForBusinessAssetUser_asset",
              fragmentName:
                "BizKitPermissionTasksForApplicationAssetUser_asset",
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
              documentName: "BizKitPermissionTasksForBusinessAssetUser_asset",
              fragmentName:
                "BizKitPermissionTasksForSellerProfileAssetUser_asset",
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
              documentName: "BizKitPermissionTasksForBusinessAssetUser_asset",
              fragmentName: "BizKitToolsPermissionTasksForBAGAssetUser_asset",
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
              documentName: "BizKitPermissionTasksForBusinessAssetUser_asset",
              fragmentName:
                "BizKitPermissionTasksForWhatsAppBusinessAccountAssetUser_asset",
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
              documentName: "BizKitPermissionTasksForBusinessAssetUser_asset",
              fragmentName:
                "BizKitPermissionTasksForMessagingCustomerBaseAssetUser_asset",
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
