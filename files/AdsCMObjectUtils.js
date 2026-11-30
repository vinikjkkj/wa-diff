__d(
  "AdsCMObjectUtils",
  [
    "invariant",
    "AdsCMStateConfig",
    "AdsObjectTypes",
    "AdsObjectUtils",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = {
        getObjectTypeFromLevel: function (t) {
          switch (t) {
            case "ad_account":
              return r("AdsObjectTypes").ACCOUNT;
            case "campaign":
              return r("AdsObjectTypes").CAMPAIGN_GROUP;
            case "ad_set":
              return r("AdsObjectTypes").CAMPAIGN;
            case "ad":
              return r("AdsObjectTypes").ADGROUP;
          }
          s(0, 379, t);
        },
        getObjectLevelFromTabOrNull: function (t) {
          switch (t) {
            case r("AdsCMStateConfig").TAB.values.ACCOUNT_HISTORY_TAB:
            case r("AdsCMStateConfig").TAB.values.ACCOUNT_TAB:
            case r("AdsCMStateConfig").TAB.values.CREATIVES_TAB:
              return "ad_account";
            case r("AdsCMStateConfig").TAB.values.CAMPAIGN_GROUP_HISTORY_TAB:
            case r("AdsCMStateConfig").TAB.values.CAMPAIGN_GROUP_TAB:
              return "campaign";
            case r("AdsCMStateConfig").TAB.values.CAMPAIGN_HISTORY_TAB:
            case r("AdsCMStateConfig").TAB.values.CAMPAIGN_TAB:
              return "ad_set";
            case r("AdsCMStateConfig").TAB.values.ADGROUP_HISTORY_TAB:
            case r("AdsCMStateConfig").TAB.values.ADGROUP_TAB:
              return "ad";
          }
          return null;
        },
        getObjectTypeFromTab: function (n) {
          var t = e.getObjectTypeFromTabOrNull(n);
          return (t || s(0, 382, n), t);
        },
        getObjectTypeFromTabOrNull: function (t) {
          switch (t) {
            case r("AdsCMStateConfig").TAB.values.ACCOUNT_BILLING_SETTINGS_TAB:
            case r("AdsCMStateConfig").TAB.values.ACCOUNT_INFORMATION_TAB:
            case r("AdsCMStateConfig").TAB.values.ACCOUNT_NOTIFICATIONS_TAB:
            case r("AdsCMStateConfig").TAB.values.ACCOUNT_ROLES_TAB:
            case r("AdsCMStateConfig").TAB.values.ACCOUNT_TAB:
            case r("AdsCMStateConfig").TAB.values.CREATIVES_TAB:
            case r("AdsCMStateConfig").TAB.values.ACCOUNT_HISTORY_TAB:
            case r("AdsCMStateConfig").TAB.values.DELIVERY_TABLE_OVERVIEW_TAB:
            case r("AdsCMStateConfig").TAB.values.TARGETING_INSIGHTS_TAB:
            case r("AdsCMStateConfig").TAB.values.RULES_MANAGEMENT_TAB:
            case r("AdsCMStateConfig").TAB.values.PAGE_CATEGORY_SELECTION_TAB:
            case r("AdsCMStateConfig").TAB.values.MARKET_SELECTION_TAB:
            case r("AdsCMStateConfig").TAB.values.MARKET_DETAILS_TAB:
            case r("AdsCMStateConfig").TAB.values.ACCOUNT_ATTRIBUTION_SPEC_TAB:
              return r("AdsObjectTypes").ACCOUNT;
            case r("AdsCMStateConfig").TAB.values.CAMPAIGN_GROUP_HISTORY_TAB:
            case r("AdsCMStateConfig").TAB.values.CAMPAIGN_GROUP_TAB:
              return r("AdsObjectTypes").CAMPAIGN_GROUP;
            case r("AdsCMStateConfig").TAB.values.CAMPAIGN_HISTORY_TAB:
            case r("AdsCMStateConfig").TAB.values.CAMPAIGN_TAB:
              return r("AdsObjectTypes").CAMPAIGN;
            case r("AdsCMStateConfig").TAB.values.ADGROUP_HISTORY_TAB:
            case r("AdsCMStateConfig").TAB.values.ADGROUP_TAB:
              return r("AdsObjectTypes").ADGROUP;
            case r("AdsCMStateConfig").TAB.values.TRANSACTION_TAB:
              return r("AdsObjectTypes").TRANSACTION;
            default:
              return null;
          }
        },
        getObjectTypeFromPage: function (n) {
          var t = e.getObjectTypeFromPageOrNull(n);
          return (t || s(0, 383, n), t);
        },
        getObjectTypeFromPageOrNull: function (t) {
          switch (t) {
            case r("AdsCMStateConfig").PAGE.values.ACCOUNT_SETTINGS:
            case r("AdsCMStateConfig").PAGE.values.MANAGE_PAGES_PAGE:
            case r("AdsCMStateConfig").PAGE.values.AUDIENCES_PAGE:
            case r("AdsCMStateConfig").PAGE.values.BILLING_PAGE:
            case r("AdsCMStateConfig").PAGE.values.CREATION_PAGE:
            case r("AdsCMStateConfig").PAGE.values.CUSTOM_CONVERSIONS:
            case r("AdsCMStateConfig").PAGE.values.HOME_PAGE:
            case r("AdsCMStateConfig").PAGE.values.DATA_SOURCE_PAGE:
            case r("AdsCMStateConfig").PAGE.values.PIXEL_PAGE:
            case r("AdsCMStateConfig").PAGE.values.DELIVERY_INSIGHTS_PAGE:
            case r("AdsCMStateConfig").PAGE.values.TARGETING_INSIGHTS_PAGE:
            case r("AdsCMStateConfig").PAGE.values.RULES_PAGE:
            case r("AdsCMStateConfig").PAGE.values.MEDIA_PAGE:
              return r("AdsObjectTypes").ACCOUNT;
            case r("AdsCMStateConfig").PAGE.values.CAMPAIGN_GROUP_PAGE:
              return r("AdsObjectTypes").CAMPAIGN_GROUP;
            case r("AdsCMStateConfig").PAGE.values.CAMPAIGN_PAGE:
              return r("AdsObjectTypes").CAMPAIGN;
            case r("AdsCMStateConfig").PAGE.values.ADGROUP_PAGE:
              return r("AdsObjectTypes").ADGROUP;
            default:
              return null;
          }
        },
        getPageForObjectType: function (t) {
          switch (t) {
            case r("AdsObjectTypes").ACCOUNT:
              return r("AdsCMStateConfig").PAGE.values.HOME_PAGE;
            case r("AdsObjectTypes").CAMPAIGN_GROUP:
              return r("AdsCMStateConfig").PAGE.values.CAMPAIGN_GROUP_PAGE;
            case r("AdsObjectTypes").CAMPAIGN:
              return r("AdsCMStateConfig").PAGE.values.CAMPAIGN_PAGE;
            case r("AdsObjectTypes").ADGROUP:
              return r("AdsCMStateConfig").PAGE.values.ADGROUP_PAGE;
          }
          s(0, 384);
        },
        getParentObjectType: function (n, o) {
          switch (o) {
            case r("AdsCMStateConfig").TAB.values.ACCOUNT_TAB:
            case r("AdsCMStateConfig").TAB.values.CREATIVES_TAB:
            case r("AdsCMStateConfig").TAB.values.CAMPAIGN_GROUP_TAB:
            case r("AdsCMStateConfig").TAB.values.CAMPAIGN_TAB:
            case r("AdsCMStateConfig").TAB.values.ADGROUP_TAB:
              return e.getObjectTypeFromPage(n);
            case r("AdsCMStateConfig").TAB.values.CAMPAIGN_GROUP_HISTORY_TAB:
              return r("AdsObjectTypes").ACCOUNT;
            case r("AdsCMStateConfig").TAB.values.CAMPAIGN_HISTORY_TAB:
              return r("AdsObjectTypes").CAMPAIGN_GROUP;
            case r("AdsCMStateConfig").TAB.values.ADGROUP_HISTORY_TAB:
              return r("AdsObjectTypes").CAMPAIGN;
            case r("AdsCMStateConfig").TAB.values.ACCOUNT_HISTORY_TAB:
              return r("AdsObjectTypes").BUSINESS_ACCOUNT;
            default:
              s(0, 385, o);
          }
        },
        toAPIFieldName: function (t) {
          r("AdsObjectUtils").toInsightsAPIField(t);
        },
        toNameField: function (t) {
          var e = r("AdsObjectUtils").toNameFieldOrNull(t);
          return (r("isTruthy")(e) || s(0, 386, t), e);
        },
      },
      u = babelHelpers.extends({}, r("AdsObjectUtils"), e);
    l.default = u;
  },
  98,
);
