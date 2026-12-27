__d(
  "canSeeUnifiedSettingsV2SharedComponentsByType",
  [
    "canSeeNativeBrandSafetyTabs",
    "canSeeNativeDomainVerificationTab",
    "canSeeNewsPublisherApplication",
    "canSeeUnifiedAdAccountSettingsV2",
    "canSeeUnifiedAppsSettingsV2",
    "canSeeUnifiedBusinessAssetGroupSettingsV2",
    "canSeeUnifiedBusinessCreativeFoldersSettingsV2",
    "canSeeUnifiedBusinessPayoutAccountSettingsV2",
    "canSeeUnifiedCatalogsSettingsV2",
    "canSeeUnifiedCommerceAccountSettingsV2",
    "canSeeUnifiedCustomConversionsV2",
    "canSeeUnifiedDatasetsSettingsV2",
    "canSeeUnifiedInstagramSettingsV2",
    "canSeeUnifiedOfflineEventSetsSettingsV2",
    "canSeeUnifiedPageSettingsV2",
    "canSeeUnifiedPropertiesSettingsV2",
    "canSeeUnifiedSettingsWhatsAppTabV2",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (e == null) return !1;
      switch (e) {
        case "AD_ACCOUNT":
          return o(
            "canSeeUnifiedAdAccountSettingsV2",
          ).canSeeUnifiedAdAccountSettingsV2();
        case "PAGE":
          return o("canSeeUnifiedPageSettingsV2").canSeeUnifiedPageSettingsV2();
        case "INSTAGRAM_ACCOUNT_V2":
          return o(
            "canSeeUnifiedInstagramSettingsV2",
          ).canSeeUnifiedInstagramSettingsV2();
        case "WHATSAPP_BUSINESS_ACCOUNT":
          return o(
            "canSeeUnifiedSettingsWhatsAppTabV2",
          ).canSeeUnifiedSettingsWhatsAppTabV2();
        case "WHATSAPP_BUSINESS_PRESENCE":
          return o(
            "canSeeUnifiedSettingsWhatsAppTabV2",
          ).canSeeUnifiedSettingsWhatsAppTabV2();
        case "WHATSAPP_ACCOUNT":
          return o(
            "canSeeUnifiedSettingsWhatsAppTabV2",
          ).canSeeUnifiedSettingsWhatsAppTabV2();
        case "SELLER_PROFILE":
          return o(
            "canSeeUnifiedCommerceAccountSettingsV2",
          ).canSeeUnifiedCommerceAccountSettingsV2();
        case "OFFLINE_CONVERSION_DATA_SET":
          return o(
            "canSeeUnifiedOfflineEventSetsSettingsV2",
          ).canSeeUnifiedOfflineEventSetsSettingsV2();
        case "PIXEL":
        case "EVENTS_DATASET_NEW":
          return o(
            "canSeeUnifiedDatasetsSettingsV2",
          ).canSeeUnifiedDatasetsSettingsV2();
        case "MONETIZATION_PROPERTY":
          return o(
            "canSeeUnifiedPropertiesSettingsV2",
          ).canSeeUnifiedPropertiesSettingsV2();
        case "BUSINESS_RESOURCE_GROUP":
          return o(
            "canSeeUnifiedBusinessAssetGroupSettingsV2",
          ).canSeeUnifiedBusinessAssetGroupSettingsV2();
        case "APP":
          return o("canSeeUnifiedAppsSettingsV2").canSeeUnifiedAppsSettingsV2();
        case "OWNED_DOMAIN":
          return o(
            "canSeeNativeDomainVerificationTab",
          ).canSeeNativeDomainVerificationTab();
        case "PRODUCT_CATALOG":
          return o(
            "canSeeUnifiedCatalogsSettingsV2",
          ).canSeeUnifiedCatalogsSettingsV2();
        case "BUSINESS_CREATIVE_FOLDER":
          return o(
            "canSeeUnifiedBusinessCreativeFoldersSettingsV2",
          ).canSeeUnifiedBusinessCreativeFoldersSettingsV2();
        case "BLOCK_LIST":
          return o("canSeeNativeBrandSafetyTabs").canSeeNativeBrandSafetyTabs();
        case "CUSTOM_CONVERSION":
          return o(
            "canSeeUnifiedCustomConversionsV2",
          ).canSeeUnifiedCustomConversionsV2();
        case "ADVANCED_ANALYTICS_INSTANCE":
        case "DEVELOPER_BILLABLE_ACCOUNT":
        case "THREADS_ACCOUNT":
          return !0;
        case "NEWS_PAGE":
          return o(
            "canSeeNewsPublisherApplication",
          ).canSeeNewsPublisherApplication();
        case "BUSINESS_PAYOUT_ACCOUNT":
          return o(
            "canSeeUnifiedBusinessPayoutAccountSettingsV2",
          ).canSeeUnifiedBusinessPayoutAccountSettingsV2();
        default:
          return !1;
      }
    }
    l.canSeeUnifiedSettingsV2SharedComponentsByType = e;
  },
  98,
);
