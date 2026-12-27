__d(
  "ClaimBAAFromScopeSelectorNullStateUtils",
  [
    "$InternalEnum",
    "ClaimBAAFromScopeSelectorNullStateAssetModalSuccessStatusUtils",
    "ClaimBAAFromScopeSelectorNullStateStrings",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum").Mirrored([
        "SCOPE_SELECTOR",
        "MBS_SETTINGS",
        "ADS_MANAGER_SETTINGS_TRAY",
      ]),
      s = "MOST_RECENTLY_ACTIVE",
      u = 3,
      c = 20,
      d = n("$InternalEnum")({
        CREATE_NEW_APP: "create_new_app",
        CLAIM_APP: "claim_app",
        REQUEST_ACCESS_TO_APP_ID: "request_access_to_app_id",
        CLAIM_QUEST_APP: "claim_quest_app",
        CREATE_NEW_PAGE: "create_new_page",
        CLAIM_PAGE: "claim_page",
        REQUEST_ACCESS_TO_PAGE: "request_access_to_page",
        CREATE_NEW_AD_ACCOUNT: "create_new_ad_account",
        CLAIM_AD_ACCOUNT: "claim_ad_account",
        REQUEST_ACCESS_TO_AD_ACCOUNT: "request_access_to_ad_account",
        CREATE_NEW_WHATSAPP_ACCOUNT: "create_new_whatsapp_account",
        CREATE_NEW_MARKETING_MESSAGE_WHATSAPP_ACCOUNT:
          "create_new_marketing_message_whatsapp_account",
        GENERIC_CREATE_WABA: "generic_create_waba",
        CLONE_WHATSAPP_ACCOUNT: "clone_whatsapp_account",
        LINK_WHATSAPP_BUSINESS_APP: "link_whatsapp_business_app",
        CREATE_NEW_DOMAIN: "create_new_domain",
        REQUEST_ACCESS_TO_DOMAIN: "request_access_to_domain",
        CREATE_BAG: "create_bag",
        CREATE_SHARED_ACCOUNT_ON_BEHALF_OF_CLIENT:
          "create_shared_account_on_behalf_of_client",
        REQUEST_ACCESS_TO_CATALOG: "request_access_to_catalog",
        CREATE_NEW_CATALOG: "create_new_catalog",
        CREATE_NEW_BUSINESS_CREATIVE_FOLDER:
          "create_new_business_creative_folder",
        CLAIM_CUSTOM_CONVERSION: "claim_custom_conversion",
        CREATE_CUSTOM_CONVERSION: "create_custom_conversion",
        CLAIM_DEVELOPER_BILLABLE_ACCOUNT: "claim_developer_billable_account",
      }),
      m = function (t) {
        switch (t) {
          case o(
            "ClaimBAAFromScopeSelectorNullStateAssetModalSuccessStatusUtils",
          ).AssetModalSuccessStatus.AssignAssetsSuccess:
            return o("ClaimBAAFromScopeSelectorNullStateStrings")
              .ASSIGN_AD_ACCOUNT_SUCCESS_HEADER;
          case o(
            "ClaimBAAFromScopeSelectorNullStateAssetModalSuccessStatusUtils",
          ).AssetModalSuccessStatus.CreateAssetSuccess:
            return o("ClaimBAAFromScopeSelectorNullStateStrings")
              .CREATE_AD_ACCOUNT_SUCCESS_HEADER;
          case o(
            "ClaimBAAFromScopeSelectorNullStateAssetModalSuccessStatusUtils",
          ).AssetModalSuccessStatus.ClaimOwnedAssetSuccess:
            return o("ClaimBAAFromScopeSelectorNullStateStrings")
              .CLAIM_OWNED_AD_ACCOUNT_SUCCESS_HEADER;
          case o(
            "ClaimBAAFromScopeSelectorNullStateAssetModalSuccessStatusUtils",
          ).AssetModalSuccessStatus.ClaimOthersAssetSuccess:
            return o("ClaimBAAFromScopeSelectorNullStateStrings")
              .CLAIM_OTHERS_AD_ACCOUNT_SUCCESS_HEADER;
          case o(
            "ClaimBAAFromScopeSelectorNullStateAssetModalSuccessStatusUtils",
          ).AssetModalSuccessStatus.RequestOwnedAssetSuccess:
            return o("ClaimBAAFromScopeSelectorNullStateStrings")
              .REQUEST_OWNED_AD_ACCOUNT_SUCCESS_HEADER;
          case o(
            "ClaimBAAFromScopeSelectorNullStateAssetModalSuccessStatusUtils",
          ).AssetModalSuccessStatus.RequestOthersAssetSuccess:
            return o("ClaimBAAFromScopeSelectorNullStateStrings")
              .REQUEST_OTHERS_AD_ACCOUNT_SUCCESS_HEADER;
        }
      },
      p = function (t, n, r, a) {
        switch (t) {
          case o(
            "ClaimBAAFromScopeSelectorNullStateAssetModalSuccessStatusUtils",
          ).AssetModalSuccessStatus.AssignAssetsSuccess:
            return o(
              "ClaimBAAFromScopeSelectorNullStateStrings",
            ).ASSIGN_AD_ACCOUNT_SUCCESS_DESCRIPTION(a != null ? a : 0, r);
          case o(
            "ClaimBAAFromScopeSelectorNullStateAssetModalSuccessStatusUtils",
          ).AssetModalSuccessStatus.CreateAssetSuccess:
            return o(
              "ClaimBAAFromScopeSelectorNullStateStrings",
            ).CREATE_AD_ACCOUNT_SUCCESS_DESCRIPTION(n, r);
          case o(
            "ClaimBAAFromScopeSelectorNullStateAssetModalSuccessStatusUtils",
          ).AssetModalSuccessStatus.ClaimOwnedAssetSuccess:
            return o(
              "ClaimBAAFromScopeSelectorNullStateStrings",
            ).CLAIM_OWNED_AD_ACCOUNT_SUCCESS_DESCRIPTION(n, r);
          case o(
            "ClaimBAAFromScopeSelectorNullStateAssetModalSuccessStatusUtils",
          ).AssetModalSuccessStatus.ClaimOthersAssetSuccess:
            return o(
              "ClaimBAAFromScopeSelectorNullStateStrings",
            ).CLAIM_OTHERS_AD_ACCOUNT_SUCCESS_DESCRIPTION(n, r);
          case o(
            "ClaimBAAFromScopeSelectorNullStateAssetModalSuccessStatusUtils",
          ).AssetModalSuccessStatus.RequestOwnedAssetSuccess:
            return o(
              "ClaimBAAFromScopeSelectorNullStateStrings",
            ).REQUEST_OWNED_AD_ACCOUNT_SUCCESS_DESCRIPTION(n);
          case o(
            "ClaimBAAFromScopeSelectorNullStateAssetModalSuccessStatusUtils",
          ).AssetModalSuccessStatus.RequestOthersAssetSuccess:
            return o(
              "ClaimBAAFromScopeSelectorNullStateStrings",
            ).REQUEST_OTHERS_AD_ACCOUNT_SUCCESS_DESCRIPTION(n);
        }
      };
    ((l.AssetModalCallsite = e),
      (l.MOST_RECENTLY_ACTIVE = s),
      (l.PEOPLE_LIST_DEFAULT_NUMBER = u),
      (l.ASSETS_CAP_NUMBER = c),
      (l.AddAssetWorkflowName = d),
      (l.getAssetModalSuccessToastHeader = m),
      (l.getAssetModalSuccessToastDescription = p));
  },
  98,
);
