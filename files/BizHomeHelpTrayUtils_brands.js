__d(
  "BizHomeHelpTrayUtils.brands",
  ["AppConstants.brands", "BizHomeConstants.brands", "isStringNullOrEmpty"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = s(e),
        o = [];
      return (
        r("isStringNullOrEmpty")(n) || o.push(n),
        r("isStringNullOrEmpty")(t) || o.push(t),
        { tags: o }
      );
    }
    function s(e) {
      switch (e) {
        case "BUSINESS_MANAGER":
          return "864735763640140";
        case "BUSINESS_OVERVIEW":
          return "997151053678830";
        case "BRAND_SAFETY_HUB":
          return "947142218755438";
        case "OFFLINE_EVENTS":
          return "1000195540107839";
        case "BUSINESS_SETTINGS":
          return null;
      }
      return null;
    }
    function u(e) {
      switch (e) {
        case o("BizHomeConstants.brands").TABS.OVERVIEW:
          return "997151053678830";
        case o("BizHomeConstants.brands").TABS.ACCOUNTS:
          return "997151053678830";
        case o("BizHomeConstants.brands").TABS.BILLING:
          return "517767805096180";
      }
      return "997151053678830";
    }
    function c(e) {
      switch (e) {
        case r("AppConstants.brands").PANES.AD_ACCOUNT:
          return "323375124452999";
        case r("AppConstants.brands").PANES.PARTNER:
          return "1928445444047452";
        case r("AppConstants.brands").PANES.APP:
          return "420233271503702";
        case r("AppConstants.brands").PANES.BLOCK_LIST:
          return "947142218755438";
        case r("AppConstants.brands").PANES.INFO:
          return "1071846222850314";
        case r("AppConstants.brands").PANES.INSTAGRAM_ACCOUNT_V2:
          return "205029529829296";
        case r("AppConstants.brands").PANES.PAGE:
          return "1699015770340297";
        case r("AppConstants.brands").PANES.FUNDING_SOURCE:
          return "1645960449014235";
        case r("AppConstants.brands").PANES.PIXEL:
          return "1153103711370857";
        case r("AppConstants.brands").PANES.PRODUCT_CATALOG:
          return "1021847251213005";
        case r("AppConstants.brands").PANES.PROJECT:
          return "1650483841858638";
        case r("AppConstants.brands").PANES.USER:
          return "513209622184658";
        case r("AppConstants.brands").PANES.OFFLINE_CONVERSION_DATA_SET:
          return "1668093650187762";
        case r("AppConstants.brands").PANES.ASSET_MANAGEMENT:
        case r("AppConstants.brands").PANES.BUSINESS_VERIFICATION:
        case r("AppConstants.brands").PANES.BUSINESS_VERIFICATION_DETAILS:
        case r("AppConstants.brands").PANES.GUIDE:
        case r("AppConstants.brands").PANES.SUPPORT_INBOX:
        case r("AppConstants.brands").PANES.LEGACY_LOGIN:
        case r("AppConstants.brands").PANES.PAYOUT_ACCOUNT:
        case r("AppConstants.brands").PANES.PREFERENCE:
        case r("AppConstants.brands").PANES.REQUEST:
        case r("AppConstants.brands").PANES.CUSTOM_AUDIENCE:
        case r("AppConstants.brands").PANES.SYSTEM_USER:
        case r("AppConstants.brands").PANES.AD_ACCOUNT_CREATION_REQUEST:
        case r("AppConstants.brands").PANES.RESELLER_VETTING_OE_REQUEST:
        default:
          return "794393327332158";
      }
    }
    function d() {
      return "794393327332158";
    }
    ((l.getFAQSectionParams = e),
      (l.homeTabToTag = u),
      (l.paneToTag = c),
      (l.getDefaultTag = d));
  },
  98,
);
