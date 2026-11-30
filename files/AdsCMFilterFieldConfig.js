__d(
  "AdsCMFilterFieldConfig",
  [
    "fbt",
    "invariant",
    "ix",
    "AdLimitResetPeriod",
    "AdsAPIStatisticFields",
    "AdsBidUtils",
    "AdsBillingEventStrings",
    "AdsBuyingTypeNames",
    "AdsCMDeliveryUtils",
    "AdsCMFilterValueConfig",
    "AdsCMFilterValues",
    "AdsGenericFilterField",
    "AdsGenericFilterFieldType",
    "AdsGenericFilterOperatorConfig",
    "AdsInsightsColumns",
    "AdsInsightsField",
    "AdsInsightsUserFilter",
    "AdsObjectTypes",
    "AdsObjectivesConfig",
    "AdsOptimizationGoalStrings",
    "AdsPageTypeLabels",
    "AdsPaymentMethodType",
    "AdsReportGenderTranslations",
    "AdsRulePrefixGroupConfig",
    "AdsUniqueMetricsHelpID",
    "GeoLink.react",
    "adsCMGetFilterFieldNameFromKey",
    "adsCMTransactionGetPaymentStatusLabel",
    "adsGetInsightsMetricDefinition",
    "adsGetObjectiveName",
    "distinctArray",
    "generateAPIFieldNameForFilters",
    "intlList",
    "react",
  ],
  function (t, n, r, o, a, i, l, s, u, c) {
    "use strict";
    var e,
      d,
      m = d || (d = o("react"));
    function p(t, n, o) {
      var a = n.filter(function (e) {
        return !o.includes(e.value);
      });
      if (a.length === 0) return s._(/*BTDS*/ "");
      var i = (e || (e = r("distinctArray")))(
        o.map(function (e) {
          return t(e);
        }),
      );
      return r("intlList")(i, r("intlList").CONJUNCTIONS.OR);
    }
    function _(e) {
      return o("AdsCMDeliveryUtils").getStatusTextForFilter(
        e,
        r("AdsObjectTypes").ACCOUNT,
      );
    }
    function f(e) {
      return o("AdsCMDeliveryUtils").getStatusTextForFilter(
        e,
        r("AdsObjectTypes").CAMPAIGN_GROUP,
      );
    }
    function g(e) {
      return o("AdsCMDeliveryUtils").getStatusTextForFilter(
        e,
        r("AdsObjectTypes").CAMPAIGN,
      );
    }
    function h(e) {
      return o("AdsCMDeliveryUtils").getStatusTextForFilter(
        e,
        r("AdsObjectTypes").ADGROUP,
      );
    }
    function y(e) {
      return e ===
        o("AdsCMFilterValues").AdsCMFilterValues.OBJECTIVE_APP_ENGAGEMENT
        ? s._(/*BTDS*/ "")
        : e === o("AdsCMFilterValues").AdsCMFilterValues.APP_INSTALLS
          ? s._(/*BTDS*/ "")
          : r("adsGetObjectiveName")(e);
    }
    function C(e) {
      return r("AdsReportGenderTranslations")[e];
    }
    function b(e) {
      return o("AdsBidUtils").getBidTypeString(e);
    }
    function v(e) {
      return e === r("AdLimitResetPeriod").DAY
        ? s._(/*BTDS*/ "")
        : e === r("AdLimitResetPeriod").LIFETIME
          ? s._(/*BTDS*/ "")
          : u(
              !1,
              "only daily and lifetime budgets are supported, but got %s",
              e,
            );
    }
    function S(e) {
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function R(e) {
      return o("AdsBillingEventStrings").getLabel(e);
    }
    function L(e) {
      return o("AdsOptimizationGoalStrings").getTitle(e);
    }
    function E(e) {
      return r("AdsBuyingTypeNames")[e];
    }
    function k(e) {
      return r("AdsPageTypeLabels")[e.toLowerCase()];
    }
    function I(e) {
      switch (e) {
        case r("AdsObjectTypes").CAMPAIGN_GROUP:
          return "campaign";
        case r("AdsObjectTypes").CAMPAIGN:
          return "adset";
        case r("AdsObjectTypes").ADGROUP:
          return "ad";
      }
      return u(!1, "object type cannot be converted to filtering object type");
    }
    function T(e) {
      var t = "",
        n = "",
        a = new (r("AdsGenericFilterField"))(
          o("AdsInsightsUserFilter").navigationIDField(e),
          r("AdsGenericFilterFieldType").STRING_SET,
        );
      switch (e) {
        case r("AdsObjectTypes").CAMPAIGN_GROUP:
          ((t = s._(/*BTDS*/ "")), (n = c("406972")));
          break;
        case r("AdsObjectTypes").CAMPAIGN:
          ((t = s._(/*BTDS*/ "")), (n = c("406434")));
          break;
        case r("AdsObjectTypes").ADGROUP:
          ((t = s._(/*BTDS*/ "")), (n = c("122209")));
          break;
      }
      return {
        text: t,
        field: a,
        operators: [r("AdsGenericFilterOperatorConfig").IN],
        values: [],
        iconURI: n,
        largeIcon: !0,
        applyOnly: !0,
        apiField: r("generateAPIFieldNameForFilters")(I(e), "id"),
      };
    }
    var D = {
        OFFSITE_CONVERSION: o("AdsInsightsColumns").makeActionID(
          "actions",
          "offsite_conversion",
        ),
        OFFSITE_CONVERSION_FB_PIXEL_ADD_PAYMENT_INFO: o(
          "AdsInsightsColumns",
        ).makeActionID(
          "actions",
          "offsite_conversion.fb_pixel_add_payment_info",
        ),
        OFFSITE_CONVERSION_FB_PIXEL_ADD_TO_CART: o(
          "AdsInsightsColumns",
        ).makeActionID("actions", "offsite_conversion.fb_pixel_add_to_cart"),
        OFFSITE_CONVERSION_FB_PIXEL_ADD_TO_WISHLIST: o(
          "AdsInsightsColumns",
        ).makeActionID(
          "actions",
          "offsite_conversion.fb_pixel_add_to_wishlist",
        ),
        OFFSITE_CONVERSION_FB_PIXEL_COMPLETE_REGISTRATION: o(
          "AdsInsightsColumns",
        ).makeActionID(
          "actions",
          "offsite_conversion.fb_pixel_complete_registration",
        ),
        OFFSITE_CONVERSION_FB_PIXEL_INITIATE_CHECKOUT: o(
          "AdsInsightsColumns",
        ).makeActionID(
          "actions",
          "offsite_conversion.fb_pixel_initiate_checkout",
        ),
        OFFSITE_CONVERSION_FB_PIXEL_LEAD: o("AdsInsightsColumns").makeActionID(
          "actions",
          "offsite_conversion.fb_pixel_lead",
        ),
        OFFSITE_CONVERSION_FB_PIXEL_PURCHASE: o(
          "AdsInsightsColumns",
        ).makeActionID("actions", "offsite_conversion.fb_pixel_purchase"),
        OFFSITE_CONVERSION_FB_PIXEL_SEARCH: o(
          "AdsInsightsColumns",
        ).makeActionID("actions", "offsite_conversion.fb_pixel_search"),
        OFFSITE_CONVERSION_FB_PIXEL_VIEW_CONTENT: o(
          "AdsInsightsColumns",
        ).makeActionID("actions", "offsite_conversion.fb_pixel_view_content"),
        COST_PER_ADD_PAYMENT_INFO_FB: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "offsite_conversion.fb_pixel_add_payment_info",
        ),
        COST_PER_ADD_TO_CART_FB: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "offsite_conversion.fb_pixel_add_to_cart",
        ),
        COST_PER_ADD_TO_WISHLIST_FB: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "offsite_conversion.fb_pixel_add_to_wishlist",
        ),
        COST_PER_COMPLETE_REGISTRATION_FB: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "offsite_conversion.fb_pixel_complete_registration",
        ),
        COST_PER_INITIATE_CHECKOUT_FB: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "offsite_conversion.fb_pixel_initiate_checkout",
        ),
        COST_PER_LEAD_FB: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "offsite_conversion.fb_pixel_lead",
        ),
        COST_PER_LINK_CLICK: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "link_click",
        ),
        COST_PER_MOBILE_APP_INSTALL: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "mobile_app_install",
        ),
        COST_PER_PURCHASE_FB: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "offsite_conversion.fb_pixel_purchase",
        ),
        COST_PER_SEARCH_FB: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "offsite_conversion.fb_pixel_search",
        ),
        COST_PER_VIEW_CONTENT_FB: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "offsite_conversion.fb_pixel_view_content",
        ),
        METRIC_LEADS: o("AdsInsightsColumns").makeActionID(
          "actions",
          "leadgen.other",
        ),
        METRIC_LINK_CTR: o("AdsInsightsColumns").makeActionID(
          "website_ctr",
          "link_click",
        ),
        METRIC_MOBILE_APP_PURCHASE_ROAS: o("AdsInsightsColumns").makeActionID(
          "mobile_app_purchase_roas",
          "app_custom_event.fb_mobile_purchase",
        ),
        METRIC_WEBSITE_PURCHASE_ROAS: o("AdsInsightsColumns").makeActionID(
          "website_purchase_roas",
          "offsite_conversion.fb_pixel_purchase",
        ),
        APP_CUSTOM_EVENT: o("AdsInsightsColumns").makeActionID(
          "actions",
          "app_custom_event",
        ),
        APP_CUSTOM_EVENT_FB_MOBILE_ACHIEVEMENT_UNLOCKED: o(
          "AdsInsightsColumns",
        ).makeActionID(
          "actions",
          "app_custom_event.fb_mobile_achievement_unlocked",
        ),
        APP_CUSTOM_EVENT_FB_MOBILE_ACTIVATE_APP: o(
          "AdsInsightsColumns",
        ).makeActionID("actions", "app_custom_event.fb_mobile_activate_app"),
        APP_CUSTOM_EVENT_FB_MOBILE_ADD_PAYMENT_INFO: o(
          "AdsInsightsColumns",
        ).makeActionID(
          "actions",
          "app_custom_event.fb_mobile_add_payment_info",
        ),
        APP_CUSTOM_EVENT_FB_MOBILE_ADD_TO_CART: o(
          "AdsInsightsColumns",
        ).makeActionID("actions", "app_custom_event.fb_mobile_add_to_cart"),
        APP_CUSTOM_EVENT_FB_MOBILE_ADD_TO_WISHLIST: o(
          "AdsInsightsColumns",
        ).makeActionID("actions", "app_custom_event.fb_mobile_add_to_wishlist"),
        APP_CUSTOM_EVENT_FB_MOBILE_COMPLETE_REGISTRATION: o(
          "AdsInsightsColumns",
        ).makeActionID(
          "actions",
          "app_custom_event.fb_mobile_complete_registration",
        ),
        APP_CUSTOM_EVENT_FB_MOBILE_CONTENT_VIEW: o(
          "AdsInsightsColumns",
        ).makeActionID("actions", "app_custom_event.fb_mobile_content_view"),
        APP_CUSTOM_EVENT_FB_MOBILE_INITIATED_CHECKOUT: o(
          "AdsInsightsColumns",
        ).makeActionID(
          "actions",
          "app_custom_event.fb_mobile_initiated_checkout",
        ),
        APP_CUSTOM_EVENT_FB_MOBILE_LEVEL_ACHIEVED: o(
          "AdsInsightsColumns",
        ).makeActionID("actions", "app_custom_event.fb_mobile_level_achieved"),
        APP_CUSTOM_EVENT_FB_MOBILE_PURCHASE: o(
          "AdsInsightsColumns",
        ).makeActionID("actions", "app_custom_event.fb_mobile_purchase"),
        APP_CUSTOM_EVENT_FB_MOBILE_RATE: o("AdsInsightsColumns").makeActionID(
          "actions",
          "app_custom_event.fb_mobile_rate",
        ),
        APP_CUSTOM_EVENT_FB_MOBILE_SEARCH: o("AdsInsightsColumns").makeActionID(
          "actions",
          "app_custom_event.fb_mobile_search",
        ),
        APP_CUSTOM_EVENT_FB_MOBILE_SPENT_CREDITS: o(
          "AdsInsightsColumns",
        ).makeActionID("actions", "app_custom_event.fb_mobile_spent_credits"),
        APP_CUSTOM_EVENT_FB_MOBILE_TUTORIAL_COMPLETION: o(
          "AdsInsightsColumns",
        ).makeActionID(
          "actions",
          "app_custom_event.fb_mobile_tutorial_completion",
        ),
        APP_CUSTOM_EVENT_OTHER: o("AdsInsightsColumns").makeActionID(
          "actions",
          "app_custom_event.other",
        ),
        COST_PER_MOBILE_ACHIEVEMENT_UNLOCKED: o(
          "AdsInsightsColumns",
        ).makeActionID(
          "cost_per_action_type",
          "app_custom_event.fb_mobile_achievement_unlocked",
        ),
        COST_PER_MOBILE_ACTIVATE_APP: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "app_custom_event.fb_mobile_activate_app",
        ),
        COST_PER_MOBILE_ADD_PAYMENT_INFO: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "app_custom_event.fb_mobile_add_payment_info",
        ),
        COST_PER_MOBILE_ADD_TO_CART: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "app_custom_event.fb_mobile_add_to_cart",
        ),
        COST_PER_MOBILE_ADD_TO_WISHLIST: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "app_custom_event.fb_mobile_add_to_wishlist",
        ),
        COST_PER_MOBILE_COMPLETE_REGISTRATION: o(
          "AdsInsightsColumns",
        ).makeActionID(
          "cost_per_action_type",
          "app_custom_event.fb_mobile_complete_registration",
        ),
        COST_PER_MOBILE_CONTENT_VIEW: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "app_custom_event.fb_mobile_content_view",
        ),
        COST_PER_MOBILE_INITIATED_CHECKOUT: o(
          "AdsInsightsColumns",
        ).makeActionID(
          "cost_per_action_type",
          "app_custom_event.fb_mobile_initiated_checkout",
        ),
        COST_PER_MOBILE_LEVEL_ACHIEVED: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "app_custom_event.fb_mobile_level_achieved",
        ),
        COST_PER_MOBILE_PURCHASE: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "app_custom_event.fb_mobile_purchase",
        ),
        COST_PER_MOBILE_RATE: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "app_custom_event.fb_mobile_rate",
        ),
        COST_PER_MOBILE_SEARCH: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "app_custom_event.fb_mobile_search",
        ),
        COST_PER_MOBILE_SPENT_CREDITS: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "app_custom_event.fb_mobile_spent_credits",
        ),
        COST_PER_MOBILE_TUTORIAL_COMPLETION: o(
          "AdsInsightsColumns",
        ).makeActionID(
          "cost_per_action_type",
          "app_custom_event.fb_mobile_tutorial_completion",
        ),
        METRIC_MOBILE_APP_INSTALL: o("AdsInsightsColumns").makeActionID(
          "actions",
          "mobile_app_install",
        ),
        METRIC_POST_ENGAGEMENT: o("AdsInsightsColumns").makeActionID(
          "actions",
          "post_engagement",
        ),
        COST_PER_POST_ENGAGEMENT: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "post_engagement",
        ),
        COST_PER_VIDEO_VIEW: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "video_view",
        ),
        COST_PER_MESSAGING_FIRST_REPLY: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "onsite_conversion.messaging_first_reply",
        ),
        COST_PER_MESSAGING_REPLY: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "onsite_conversion.messaging_reply",
        ),
        METRIC_LINK_CLICK: o("AdsInsightsColumns").makeActionID(
          "actions",
          "link_click",
        ),
        OFFLINE_CONVERSION: o("AdsInsightsColumns").makeActionID(
          "actions",
          "offline_conversion",
        ),
        OFFLINE_CONVERSION_ADD_PAYMENT_INFO: o(
          "AdsInsightsColumns",
        ).makeActionID("actions", "offline_conversion.add_payment_info"),
        OFFLINE_CONVERSION_ADD_TO_CART: o("AdsInsightsColumns").makeActionID(
          "actions",
          "offline_conversion.add_to_cart",
        ),
        OFFLINE_CONVERSION_ADD_TO_WISHLIST: o(
          "AdsInsightsColumns",
        ).makeActionID("actions", "offline_conversion.add_to_wishlist"),
        OFFLINE_CONVERSION_COMPLETE_REGISTRATION: o(
          "AdsInsightsColumns",
        ).makeActionID("actions", "offline_conversion.complete_registration"),
        OFFLINE_CONVERSION_INITIATE_CHECKOUT: o(
          "AdsInsightsColumns",
        ).makeActionID("actions", "offline_conversion.initiate_checkout"),
        OFFLINE_CONVERSION_LEAD: o("AdsInsightsColumns").makeActionID(
          "actions",
          "offline_conversion.lead",
        ),
        OFFLINE_CONVERSION_OTHER: o("AdsInsightsColumns").makeActionID(
          "actions",
          "offline_conversion.other",
        ),
        OFFLINE_CONVERSION_PURCHASE: o("AdsInsightsColumns").makeActionID(
          "actions",
          "offline_conversion.purchase",
        ),
        OFFLINE_CONVERSION_SEARCH: o("AdsInsightsColumns").makeActionID(
          "actions",
          "offline_conversion.search",
        ),
        OFFLINE_CONVERSION_VIEW_CONTENT: o("AdsInsightsColumns").makeActionID(
          "actions",
          "offline_conversion.view_content",
        ),
        COST_PER_OFFLINE_CONVERSION: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "offline_conversion",
        ),
        COST_PER_OFFLINE_ADD_PAYMENT_INFO: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "offline_conversion.add_payment_info",
        ),
        COST_PER_OFFLINE_ADD_TO_CART: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "offline_conversion.add_to_cart",
        ),
        COST_PER_OFFLINE_ADD_TO_WISHLIST: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "offline_conversion.add_to_wishlist",
        ),
        COST_PER_OFFLINE_COMPLETE_REGISTRATION: o(
          "AdsInsightsColumns",
        ).makeActionID(
          "cost_per_action_type",
          "offline_conversion.complete_registration",
        ),
        COST_PER_OFFLINE_INITIATE_CHECKOUT: o(
          "AdsInsightsColumns",
        ).makeActionID(
          "cost_per_action_type",
          "offline_conversion.initiate_checkout",
        ),
        COST_PER_OFFLINE_LEAD: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "offline_conversion.lead",
        ),
        COST_PER_OFFLINE_OTHER: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "offline_conversion.other",
        ),
        COST_PER_OFFLINE_PURCHASE: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "offline_conversion.purchase",
        ),
        COST_PER_OFFLINE_SEARCH: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "offline_conversion.search",
        ),
        COST_PER_OFFLINE_VIEW_CONTENT: o("AdsInsightsColumns").makeActionID(
          "cost_per_action_type",
          "offline_conversion.view_content",
        ),
        METRIC_LIKE: o("AdsInsightsColumns").makeActionID("actions", "like"),
        METRIC_OFFSITE_ENGAGEMENT: o("AdsInsightsColumns").makeActionID(
          "actions",
          "offsite_engagement",
        ),
        METRIC_POST: o("AdsInsightsColumns").makeActionID("actions", "post"),
        METRIC_POST_COMMENT: o("AdsInsightsColumns").makeActionID(
          "actions",
          "comment",
        ),
        METRIC_POST_LIKE: o("AdsInsightsColumns").makeActionID(
          "actions",
          "post_like",
        ),
        METRIC_POST_REACTION: o("AdsInsightsColumns").makeActionID(
          "actions",
          "post_reaction",
        ),
        METRIC_VIEW_CONTENT: o("AdsInsightsColumns").makeActionID(
          "actions",
          "view_content",
        ),
        METRIC_VIDEO_PLAY: o("AdsInsightsColumns").makeActionID(
          "actions",
          "video_play",
        ),
        METRIC_VIDEO_VIEW: o("AdsInsightsColumns").makeActionID(
          "actions",
          "video_view",
        ),
        METRIC_VOTE: o("AdsInsightsColumns").makeActionID("actions", "vote"),
        ONSITE_CONVERSION_MESSAGING_FIRST_REPLY: o(
          "AdsInsightsColumns",
        ).makeActionID("actions", "onsite_conversion.messaging_first_reply"),
        ONSITE_CONVERSION_MESSAGING_REPLY: o("AdsInsightsColumns").makeActionID(
          "actions",
          "onsite_conversion.messaging_reply",
        ),
      },
      x = {
        CAMPAIGN_GROUP_NAME: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            o("AdsInsightsUserFilter").nameField(
              r("AdsObjectTypes").CAMPAIGN_GROUP,
            ),
            r("AdsGenericFilterFieldType").STRING,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").CONTAIN,
            r("AdsGenericFilterOperatorConfig").NOT_CONTAIN,
          ],
          allowDuplication: !0,
          apiField: r("generateAPIFieldNameForFilters")("campaign", "name"),
        },
        CAMPAIGN_NAME: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            o("AdsInsightsUserFilter").nameField(r("AdsObjectTypes").CAMPAIGN),
            r("AdsGenericFilterFieldType").STRING,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").CONTAIN,
            r("AdsGenericFilterOperatorConfig").NOT_CONTAIN,
          ],
          allowDuplication: !0,
          apiField: r("generateAPIFieldNameForFilters")("adset", "name"),
        },
        ADGROUP_NAME: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            o("AdsInsightsUserFilter").nameField(r("AdsObjectTypes").ADGROUP),
            r("AdsGenericFilterFieldType").STRING,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").CONTAIN,
            r("AdsGenericFilterOperatorConfig").NOT_CONTAIN,
          ],
          allowDuplication: !0,
          apiField: r("generateAPIFieldNameForFilters")("ad", "name"),
        },
        FULLTEXT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "fulltext_search",
            r("AdsGenericFilterFieldType").STRING,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").CONTAIN,
            r("AdsGenericFilterOperatorConfig").NOT_CONTAIN,
          ],
        },
        COST_PER: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            r("AdsInsightsField").COST_PER_RESULT,
          ),
        },
        DELIVERY_AGE: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "delivery_age",
            r("AdsGenericFilterFieldType").STRING_SET,
            r("AdsObjectTypes").CAMPAIGN,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").ANY,
            r("AdsGenericFilterOperatorConfig").NONE,
          ],
          values: [
            r("AdsCMFilterValueConfig").DELIVERY_AGE_13_17,
            r("AdsCMFilterValueConfig").DELIVERY_AGE_18_24,
            r("AdsCMFilterValueConfig").DELIVERY_AGE_25_34,
            r("AdsCMFilterValueConfig").DELIVERY_AGE_35_44,
            r("AdsCMFilterValueConfig").DELIVERY_AGE_45_54,
            r("AdsCMFilterValueConfig").DELIVERY_AGE_55_64,
            r("AdsCMFilterValueConfig").DELIVERY_AGE_65_PLUS,
          ],
          adsHelpLinkText: s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m2",
              m.jsx(r("GeoLink.react"), {
                href: o("AdsUniqueMetricsHelpID").getUniqueMetricsHelpURL(),
                target: "_blank",
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ]),
        },
        DELIVERY_GENDER: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "delivery_gender",
            r("AdsGenericFilterFieldType").STRING_SET,
            r("AdsObjectTypes").CAMPAIGN,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").ANY,
            r("AdsGenericFilterOperatorConfig").NONE,
          ],
          values: [
            r("AdsCMFilterValueConfig").DELIVERY_GENDER_FEMALE,
            r("AdsCMFilterValueConfig").DELIVERY_GENDER_MALE,
            r("AdsCMFilterValueConfig").DELIVERY_GENDER_UNKNOWN,
          ],
          valueRenderer: C,
          adsHelpLinkText: s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m2",
              m.jsx(r("GeoLink.react"), {
                href: o("AdsUniqueMetricsHelpID").getUniqueMetricsHelpURL(),
                target: "_blank",
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ]),
        },
        CAMPAIGN_ID_SEARCH: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            o("AdsInsightsUserFilter").searchIDField(
              r("AdsObjectTypes").CAMPAIGN,
            ),
            r("AdsGenericFilterFieldType").STRING,
          ),
          operators: [r("AdsGenericFilterOperatorConfig").EQUAL],
          apiField: r("generateAPIFieldNameForFilters")("adset", "id"),
        },
        ADGROUP_ID_SEARCH: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            o("AdsInsightsUserFilter").searchIDField(
              r("AdsObjectTypes").ADGROUP,
            ),
            r("AdsGenericFilterFieldType").STRING,
          ),
          operators: [r("AdsGenericFilterOperatorConfig").EQUAL],
          apiField: r("generateAPIFieldNameForFilters")("ad", "id"),
        },
        CAMPAIGN_GROUP_ID_SEARCH: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            o("AdsInsightsUserFilter").searchIDField(
              r("AdsObjectTypes").CAMPAIGN_GROUP,
            ),
            r("AdsGenericFilterFieldType").STRING,
          ),
          operators: [r("AdsGenericFilterOperatorConfig").EQUAL],
          apiField: r("generateAPIFieldNameForFilters")("campaign", "id"),
        },
        METRIC_ACTIONS: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "actions",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            r("AdsInsightsField").TOTAL_ACTIONS,
          ),
        },
        METRIC_CLICKS: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "clicks",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            r("AdsInsightsField").CLICKS,
          ),
        },
        METRIC_CPA: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cpa",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            r("AdsInsightsField").COST_PER_TOTAL_ACTIONS,
          ),
        },
        METRIC_CPM: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cpm",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            r("AdsInsightsField").CPM,
          ),
        },
        METRIC_CPC: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cpc",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            r("AdsInsightsField").CPC,
          ),
        },
        METRIC_CPP: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cpp",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            r("AdsInsightsField").CPP,
          ),
        },
        METRIC_CTR: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "ctr",
            r("AdsGenericFilterFieldType").PERCENTAGE,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatPercentage",
          valueParser: "parsePercentage",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            r("AdsInsightsField").CTR,
          ),
        },
        METRIC_MOBILE_APP_PURCHASE_ROAS: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "mobile_app_purchase_roas",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: s._(/*BTDS*/ "", [
            s._param(
              "ROAS helptext",
              r("adsGetInsightsMetricDefinition")(
                D.METRIC_MOBILE_APP_PURCHASE_ROAS,
              ),
            ),
          ]),
        },
        METRIC_WEBSITE_PURCHASE_ROAS: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "website_purchase_roas",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: s._(/*BTDS*/ "", [
            s._param(
              "ROAS helptext",
              r("adsGetInsightsMetricDefinition")(
                D.METRIC_WEBSITE_PURCHASE_ROAS,
              ),
            ),
          ]),
        },
        METRIC_LINK_CTR: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "link_ctr",
            r("AdsGenericFilterFieldType").PERCENTAGE,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatPercentage",
          valueParser: "parsePercentage",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.METRIC_LINK_CTR,
          ),
        },
        METRIC_LEADS: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "leadgens",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(D.METRIC_LEADS),
        },
        METRIC_FREQUENCY: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "frequency",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            r("AdsInsightsField").FREQUENCY,
          ),
        },
        HOURS_SINCE_CREATION: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "hours_since_creation",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: s._(/*BTDS*/ ""),
        },
        ACTIVE_TIME: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "active_time",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: s._(/*BTDS*/ ""),
        },
        CURRENT_TIME: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "current_time",
            r("AdsGenericFilterFieldType").DATETIME_RANGE,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "getDateTimeFormatted",
          adsHelpLinkText: s._(/*BTDS*/ ""),
        },
        ESTIMATED_BUDGET_SPENDING_PERCENTAGE: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            r("generateAPIFieldNameForFilters")(
              "adset",
              "estimated_budget_spending_percentage",
            ),
            r("AdsGenericFilterFieldType").PERCENTAGE,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatPercentage",
          valueParser: "parsePercentage",
          adsHelpLinkText: s._(/*BTDS*/ ""),
        },
        METRIC_IMPRESSIONS: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "impressions",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            r("AdsInsightsField").IMPRESSIONS,
          ),
        },
        LIFETIME_IMPRESSIONS: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "lifetime_impressions",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: s._(/*BTDS*/ ""),
        },
        METRIC_REACH: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "reach",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            r("AdsInsightsField").REACH,
          ),
        },
        METRIC_RESULT_RATE: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "result_rate",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            r("AdsInsightsField").RESULT_RATE,
          ),
        },
        METRIC_RESULTS: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "result",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            r("AdsInsightsField").RESULTS,
          ),
        },
        METRIC_SOCIAL_CLICKS: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "social_clicks",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            r("AdsInsightsField").SOCIAL_CLICKS,
          ),
        },
        METRIC_SOCIAL_IMPRESSIONS: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "social_impressions",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            r("AdsInsightsField").SOCIAL_IMPRESSIONS,
          ),
        },
        METRIC_UNIQUE_CLICKS: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "unique_clicks",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            r("AdsInsightsField").UNIQUE_CLICKS,
          ),
        },
        METRIC_UNIQUE_IMPRESSIONS: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "unique_impressions",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            r("AdsInsightsField").UNIQUE_IMPRESSIONS,
          ),
        },
        METRIC_UNIQUE_SOCIAL_CLICKS: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "unique_social_clicks",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            r("AdsInsightsField").UNIQUE_SOCIAL_CLICKS,
          ),
        },
        METRIC_UNIQUE_SOCIAL_IMPRESSIONS: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "unique_social_impressions",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            r("AdsInsightsField").UNIQUE_SOCIAL_IMPRESSIONS,
          ),
        },
        METRIC_SPENT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "spent",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            r("AdsInsightsField").SPEND,
          ),
        },
        LIFETIME_SPENT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "lifetime_spent",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: s._(/*BTDS*/ ""),
        },
        TODAY_SPENT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "today_spent",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            r("AdsInsightsField").TODAY_SPEND,
          ),
        },
        YESTERDAY_SPENT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "yesterday_spent",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: s._(/*BTDS*/ ""),
        },
        ACCOUNT_STATUS: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "delivery_info",
            r("AdsGenericFilterFieldType").STRING_SET,
            r("AdsObjectTypes").ACCOUNT,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").IN,
            r("AdsGenericFilterOperatorConfig").NOT_IN,
          ],
          values: [
            r("AdsCMFilterValueConfig").STATUS_ACTIVE,
            r("AdsCMFilterValueConfig").STATUS_DELETED,
            r("AdsCMFilterValueConfig").STATUS_SCHEDULED,
            r("AdsCMFilterValueConfig").STATUS_PENDING_REVIEW,
            r("AdsCMFilterValueConfig").STATUS_REJECTED,
            r("AdsCMFilterValueConfig").STATUS_INACTIVE,
            r("AdsCMFilterValueConfig").STATUS_NOT_DELIVERING,
            r("AdsCMFilterValueConfig").STATUS_COMPLETED,
          ],
          valueRenderer: _,
          valueSetRenderer: p,
          isLevelNeeded: !0,
        },
        CAMPAIGN_GROUP_STATUS: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "delivery_info",
            r("AdsGenericFilterFieldType").STRING_SET,
            r("AdsObjectTypes").CAMPAIGN_GROUP,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").IN,
            r("AdsGenericFilterOperatorConfig").NOT_IN,
          ],
          values: [
            r("AdsCMFilterValueConfig").STATUS_ACTIVE,
            r("AdsCMFilterValueConfig").STATUS_DELETED,
            r("AdsCMFilterValueConfig").STATUS_SCHEDULED,
            r("AdsCMFilterValueConfig").STATUS_PENDING_REVIEW,
            r("AdsCMFilterValueConfig").STATUS_REJECTED,
            r("AdsCMFilterValueConfig").STATUS_INACTIVE,
            r("AdsCMFilterValueConfig").STATUS_NOT_DELIVERING,
            r("AdsCMFilterValueConfig").STATUS_COMPLETED,
          ],
          valueRenderer: f,
          valueSetRenderer: p,
          isLevelNeeded: !0,
        },
        CAMPAIGN_STATUS: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "delivery_info",
            r("AdsGenericFilterFieldType").STRING_SET,
            r("AdsObjectTypes").CAMPAIGN,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").IN,
            r("AdsGenericFilterOperatorConfig").NOT_IN,
          ],
          values: [
            r("AdsCMFilterValueConfig").STATUS_ACTIVE,
            r("AdsCMFilterValueConfig").STATUS_DELETED,
            r("AdsCMFilterValueConfig").STATUS_SCHEDULED,
            r("AdsCMFilterValueConfig").STATUS_PENDING_REVIEW,
            r("AdsCMFilterValueConfig").STATUS_REJECTED,
            r("AdsCMFilterValueConfig").STATUS_INACTIVE,
            r("AdsCMFilterValueConfig").STATUS_NOT_DELIVERING,
            r("AdsCMFilterValueConfig").STATUS_COMPLETED,
          ],
          valueRenderer: g,
          valueSetRenderer: p,
          isLevelNeeded: !0,
        },
        ADGROUP_STATUS: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "delivery_info",
            r("AdsGenericFilterFieldType").STRING_SET,
            r("AdsObjectTypes").ADGROUP,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").IN,
            r("AdsGenericFilterOperatorConfig").NOT_IN,
          ],
          values: [
            r("AdsCMFilterValueConfig").STATUS_ACTIVE,
            r("AdsCMFilterValueConfig").STATUS_DELETED,
            r("AdsCMFilterValueConfig").STATUS_SCHEDULED,
            r("AdsCMFilterValueConfig").STATUS_PENDING_REVIEW,
            r("AdsCMFilterValueConfig").STATUS_REJECTED,
            r("AdsCMFilterValueConfig").STATUS_INACTIVE,
            r("AdsCMFilterValueConfig").STATUS_NOT_DELIVERING,
            r("AdsCMFilterValueConfig").STATUS_COMPLETED,
          ],
          valueRenderer: h,
          valueSetRenderer: p,
          isLevelNeeded: !0,
        },
        OBJECTIVE: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "objective",
            r("AdsGenericFilterFieldType").STRING_SET,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").IN,
            r("AdsGenericFilterOperatorConfig").NOT_IN,
          ],
          values: o("AdsObjectivesConfig").sort(
            [
              r("AdsCMFilterValueConfig").OBJECTIVE_POST_ENGAGEMENT,
              r("AdsCMFilterValueConfig").OBJECTIVE_PAGE_LIKES,
              r("AdsCMFilterValueConfig").OBJECTIVE_WEBSITE_CLICKS,
              r("AdsCMFilterValueConfig").OBJECTIVE_WEBSITE_CONVERSIONS,
              r("AdsCMFilterValueConfig").OBJECTIVE_APP_INSTALLS,
              r("AdsCMFilterValueConfig").OBJECTIVE_APP_ENGAGEMENT,
              r("AdsCMFilterValueConfig").OBJECTIVE_BRAND_AWARENESS,
              r("AdsCMFilterValueConfig").OBJECTIVE_EVENT_RESPONSES,
              r("AdsCMFilterValueConfig").OBJECTIVE_OFFER_CLAIMS,
              r("AdsCMFilterValueConfig").OBJECTIVE_VIDEO_VIEWS,
              r("AdsCMFilterValueConfig").OBJECTIVE_LEAD_GENERATION,
              r("AdsCMFilterValueConfig").OBJECTIVE_PRODUCT_CATALOG_SALES,
              r("AdsCMFilterValueConfig").OBJECTIVE_STORE_VISITS,
              r("AdsCMFilterValueConfig").OBJECTIVE_REACH,
              r("AdsCMFilterValueConfig").OBJECTIVE_MESSAGES,
            ].filter(Boolean),
            function (e) {
              return y(e.value);
            },
          ),
          valueRenderer: y,
        },
        BID_TYPE: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "bid_type",
            r("AdsGenericFilterFieldType").STRING_SET,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").IN,
            r("AdsGenericFilterOperatorConfig").NOT_IN,
          ],
          values: [
            r("AdsCMFilterValueConfig").BID_TYPE_ABSOLUTE_OCPM,
            r("AdsCMFilterValueConfig").BID_TYPE_CPA,
            r("AdsCMFilterValueConfig").BID_TYPE_CPC,
            r("AdsCMFilterValueConfig").BID_TYPE_CPM,
            r("AdsCMFilterValueConfig").BID_TYPE_FIXED_CPM,
            r("AdsCMFilterValueConfig").BID_TYPE_FIXED_PRICING,
            r("AdsCMFilterValueConfig").BID_TYPE_MULTI_PREMIUM,
            r("AdsCMFilterValueConfig").BID_TYPE_RTB,
          ],
          valueRenderer: b,
          deprecationMessage: s._(/*BTDS*/ ""),
        },
        BILLING_EVENT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            r("generateAPIFieldNameForFilters")("adset", "billing_event"),
            r("AdsGenericFilterFieldType").STRING_SET,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").IN,
            r("AdsGenericFilterOperatorConfig").NOT_IN,
          ],
          values: [
            r("AdsCMFilterValueConfig").BILLING_EVENT_IMPRESSIONS,
            r("AdsCMFilterValueConfig").BILLING_EVENT_APP_INSTALLS,
            r("AdsCMFilterValueConfig").BILLING_EVENT_CLICKS,
            r("AdsCMFilterValueConfig").BILLING_EVENT_LINK_CLICKS,
            r("AdsCMFilterValueConfig").BILLING_EVENT_OFFER_CLAIMS,
            r("AdsCMFilterValueConfig").BILLING_EVENT_PAGE_LIKES,
            r("AdsCMFilterValueConfig").BILLING_EVENT_POST_ENGAGEMENT,
            r("AdsCMFilterValueConfig").BILLING_EVENT_VIDEO_VIEWS,
          ],
          valueRenderer: R,
        },
        CAMPAIGN_BUDGET_RESET_PERIOD: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            r("generateAPIFieldNameForFilters")(
              "campaign",
              "budget_reset_period",
            ),
            r("AdsGenericFilterFieldType").STRING_SET,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").IN,
            r("AdsGenericFilterOperatorConfig").NOT_IN,
          ],
          values: [
            r("AdsCMFilterValueConfig").RESET_PERIOD_DAY,
            r("AdsCMFilterValueConfig").RESET_PERIOD_LIFETIME,
          ],
          valueRenderer: v,
        },
        BUDGET_RESET_PERIOD: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            r("generateAPIFieldNameForFilters")("adset", "budget_reset_period"),
            r("AdsGenericFilterFieldType").STRING_SET,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").IN,
            r("AdsGenericFilterOperatorConfig").NOT_IN,
          ],
          values: [
            r("AdsCMFilterValueConfig").RESET_PERIOD_DAY,
            r("AdsCMFilterValueConfig").RESET_PERIOD_LIFETIME,
          ],
          valueRenderer: v,
        },
        IS_AUTOBID: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            r("generateAPIFieldNameForFilters")("adset", "is_autobid"),
            r("AdsGenericFilterFieldType").STRING_SET,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").IN,
            r("AdsGenericFilterOperatorConfig").NOT_IN,
          ],
          values: [
            r("AdsCMFilterValueConfig").IS_AUTOBID,
            r("AdsCMFilterValueConfig").IS_NOT_AUTOBID,
          ],
          valueRenderer: S,
        },
        OPTIMIZATION_GOAL: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            r("generateAPIFieldNameForFilters")("adset", "optimization_goal"),
            r("AdsGenericFilterFieldType").STRING_SET,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").IN,
            r("AdsGenericFilterOperatorConfig").NOT_IN,
          ],
          values: [
            r("AdsCMFilterValueConfig").OPTIMIZATION_GOAL_APP_INSTALLS,
            r("AdsCMFilterValueConfig").OPTIMIZATION_GOAL_BRAND_AWARENESS,
            r("AdsCMFilterValueConfig").OPTIMIZATION_GOAL_CLICKS,
            r("AdsCMFilterValueConfig").OPTIMIZATION_GOAL_ENGAGED_USERS,
            r("AdsCMFilterValueConfig").OPTIMIZATION_GOAL_EXTERNAL,
            r("AdsCMFilterValueConfig").OPTIMIZATION_GOAL_EVENT_RESPONSES,
            r("AdsCMFilterValueConfig").OPTIMIZATION_GOAL_IMPRESSIONS,
            r("AdsCMFilterValueConfig").OPTIMIZATION_GOAL_LEAD_GENERATION,
            r("AdsCMFilterValueConfig").OPTIMIZATION_GOAL_LINK_CLICKS,
            r("AdsCMFilterValueConfig").OPTIMIZATION_GOAL_OFFER_CLAIMS,
            r("AdsCMFilterValueConfig").OPTIMIZATION_GOAL_OFFSITE_CONVERSIONS,
            r("AdsCMFilterValueConfig").OPTIMIZATION_GOAL_PAGE_ENGAGEMENT,
            r("AdsCMFilterValueConfig").OPTIMIZATION_GOAL_PAGE_LIKES,
            r("AdsCMFilterValueConfig").OPTIMIZATION_GOAL_POST_ENGAGEMENT,
            r("AdsCMFilterValueConfig").OPTIMIZATION_GOAL_REACH,
            r("AdsCMFilterValueConfig").OPTIMIZATION_GOAL_REPLIES,
            r("AdsCMFilterValueConfig").OPTIMIZATION_GOAL_SOCIAL_IMPRESSIONS,
            r("AdsCMFilterValueConfig").OPTIMIZATION_GOAL_VIDEO_VIEWS,
          ],
          valueRenderer: L,
        },
        BUYING_TYPE: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "buying_type",
            r("AdsGenericFilterFieldType").STRING_SET,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").IN,
            r("AdsGenericFilterOperatorConfig").NOT_IN,
          ],
          values: [
            r("AdsCMFilterValueConfig").BUYING_TYPE_AUCTION,
            r("AdsCMFilterValueConfig").BUYING_TYPE_FIXED_PRICE,
            r("AdsCMFilterValueConfig").BUYING_TYPE_RESERVED,
          ],
          valueRenderer: E,
        },
        PLACEMENT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            r("generateAPIFieldNameForFilters")(
              "adset",
              "placement.page_types",
            ),
            r("AdsGenericFilterFieldType").STRING_SET,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").ANY,
            r("AdsGenericFilterOperatorConfig").ALL,
            r("AdsGenericFilterOperatorConfig").NONE,
          ],
          values: [
            r("AdsCMFilterValueConfig").PLACEMENT_DESKTOP_FEED,
            r("AdsCMFilterValueConfig").PLACEMENT_MOBILE_FEED,
            r("AdsCMFilterValueConfig").PLACEMENT_RIGHT_COLUMN,
            r("AdsCMFilterValueConfig").PLACEMENT_INSTAGRAM_STREAM,
            r("AdsCMFilterValueConfig").PLACEMENT_INSTAGRAM_STORY,
            r("AdsCMFilterValueConfig").PLACEMENT_MOBILE_EXTERNAL,
            r("AdsCMFilterValueConfig").PLACEMENT_MESSENGER_INBOX,
            r("AdsCMFilterValueConfig").PLACEMENT_MARKETPLACE_MOBILE,
          ],
          valueRenderer: k,
          alternativeFieldNames: [
            r("generateAPIFieldNameForFilters")("adset", "placement"),
          ],
        },
        DATE_CREATED: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "created_time",
            r("AdsGenericFilterFieldType").DATETIME_RANGE,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
          ],
          valueRenderer: "getDateTimeFormatted",
        },
        DATE_UPDATED: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "updated_time",
            r("AdsGenericFilterFieldType").DATETIME_RANGE,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
          ],
          valueRenderer: "getDateTimeFormatted",
        },
        COST_PER_MOBILE_APP_INSTALL: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_mobile_app_install",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_MOBILE_APP_INSTALL,
          ),
        },
        COST_PER_INITIATE_CHECKOUT_FB: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_initiate_checkout_fb",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_INITIATE_CHECKOUT_FB,
          ),
        },
        COST_PER_PURCHASE_FB: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_purchase_fb",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_PURCHASE_FB,
          ),
        },
        COST_PER_ADD_TO_CART_FB: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_add_to_cart_fb",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_ADD_TO_CART_FB,
          ),
        },
        COST_PER_ADD_TO_WISHLIST_FB: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_add_to_wishlist_fb",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_ADD_TO_WISHLIST_FB,
          ),
        },
        COST_PER_ADD_PAYMENT_INFO_FB: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_add_payment_info_fb",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_ADD_PAYMENT_INFO_FB,
          ),
        },
        COST_PER_COMPLETE_REGISTRATION_FB: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_complete_registration_fb",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_COMPLETE_REGISTRATION_FB,
          ),
        },
        COST_PER_LEAD_FB: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_lead_fb",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_LEAD_FB,
          ),
        },
        COST_PER_SEARCH_FB: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_search_fb",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_SEARCH_FB,
          ),
        },
        COST_PER_VIEW_CONTENT_FB: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_view_content_fb",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_VIEW_CONTENT_FB,
          ),
        },
        COST_PER_LINK_CLICK: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_link_click",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_LINK_CLICK,
          ),
        },
        PAYMENT_METHOD: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            r("adsCMGetFilterFieldNameFromKey")("payment_option"),
            r("AdsGenericFilterFieldType").STRING_SET,
            r("AdsObjectTypes").TRANSACTION,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").IN,
            r("AdsGenericFilterOperatorConfig").NOT_IN,
          ],
          values: [
            r("AdsCMFilterValueConfig").PAYMENT_METHOD_CREDIT_CARD,
            r("AdsCMFilterValueConfig").PAYMENT_METHOD_PAYPAL,
            r("AdsCMFilterValueConfig").PAYMENT_METHOD_TOKEN,
            r("AdsCMFilterValueConfig").PAYMENT_METHOD_EXTENDED_CREDIT,
            r("AdsCMFilterValueConfig").PAYMENT_METHOD_DIRECT_DEBIT,
            r("AdsCMFilterValueConfig").PAYMENT_METHOD_STORED_BALANCE,
            r("AdsCMFilterValueConfig").PAYMENT_METHOD_ALTPAY,
            r("AdsCMFilterValueConfig").PAYMENT_METHOD_MOBILE,
          ],
          valueRenderer: o("AdsPaymentMethodType").getPaymentMethodLabel,
        },
        AMOUNT_BILLED: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            r("adsCMGetFilterFieldNameFromKey")("app_amount"),
            r("AdsGenericFilterFieldType").CURRENCY,
            r("AdsObjectTypes").TRANSACTION,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").EQUAL,
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
        },
        PAYMENT_STATUS: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            r("adsCMGetFilterFieldNameFromKey")("filterable_status"),
            r("AdsGenericFilterFieldType").STRING_SET,
            r("AdsObjectTypes").TRANSACTION,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").IN,
            r("AdsGenericFilterOperatorConfig").NOT_IN,
          ],
          values: [
            r("AdsCMFilterValueConfig").PAYMENT_STATUS_PAID,
            r("AdsCMFilterValueConfig").PAYMENT_STATUS_APPLIED_TO_INVOICE,
            r("AdsCMFilterValueConfig").PAYMENT_STATUS_FUNDED,
            r("AdsCMFilterValueConfig").PAYMENT_STATUS_FAILED,
            r("AdsCMFilterValueConfig").PAYMENT_STATUS_PROCESSING,
            r("AdsCMFilterValueConfig").PAYMENT_STATUS_PROCESSING_REFUND,
            r("AdsCMFilterValueConfig").PAYMENT_STATUS_REFUNDED,
            r("AdsCMFilterValueConfig").PAYMENT_STATUS_REFUND_FAILED,
            r("AdsCMFilterValueConfig").PAYMENT_STATUS_REFUND_REVERSED,
          ],
          valueRenderer: r("adsCMTransactionGetPaymentStatusLabel"),
        },
        BILLING_REASON: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            r("adsCMGetFilterFieldNameFromKey")("billing_reason"),
            r("AdsGenericFilterFieldType").STRING,
            r("AdsObjectTypes").TRANSACTION,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").CONTAIN,
            r("AdsGenericFilterOperatorConfig").NOT_CONTAIN,
          ],
        },
        REFERENCE_NUMBER: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            r("adsCMGetFilterFieldNameFromKey")("tracking_id"),
            r("AdsGenericFilterFieldType").STRING,
            r("AdsObjectTypes").TRANSACTION,
          ),
          operators: [r("AdsGenericFilterOperatorConfig").CONTAIN],
        },
        TRANSACTION_ID: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            r("adsCMGetFilterFieldNameFromKey")("id"),
            r("AdsGenericFilterFieldType").STRING,
            r("AdsObjectTypes").TRANSACTION,
          ),
          operators: [r("AdsGenericFilterOperatorConfig").CONTAIN],
        },
        NAVIGATION_CAMPAIGN_GROUP_ID: T(r("AdsObjectTypes").CAMPAIGN_GROUP),
        NAVIGATION_CAMPAIGN_ID: T(r("AdsObjectTypes").CAMPAIGN),
        NAVIGATION_ADGROUP_ID: T(r("AdsObjectTypes").ADGROUP),
        APP_CUSTOM_EVENT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "app_custom_event",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.APP_CUSTOM_EVENT,
          ),
        },
        APP_CUSTOM_EVENT_FB_MOBILE_ACHIEVEMENT_UNLOCKED: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "app_custom_event.fb_mobile_achievement_unlocked",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.APP_CUSTOM_EVENT_FB_MOBILE_ACHIEVEMENT_UNLOCKED,
          ),
        },
        APP_CUSTOM_EVENT_FB_MOBILE_ACTIVATE_APP: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "app_custom_event.fb_mobile_activate_app",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.APP_CUSTOM_EVENT_FB_MOBILE_ACTIVATE_APP,
          ),
        },
        APP_CUSTOM_EVENT_FB_MOBILE_ADD_PAYMENT_INFO: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "app_custom_event.fb_mobile_add_payment_info",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.APP_CUSTOM_EVENT_FB_MOBILE_ADD_PAYMENT_INFO,
          ),
        },
        APP_CUSTOM_EVENT_FB_MOBILE_ADD_TO_CART: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "app_custom_event.fb_mobile_add_to_cart",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.APP_CUSTOM_EVENT_FB_MOBILE_ADD_TO_CART,
          ),
        },
        APP_CUSTOM_EVENT_FB_MOBILE_ADD_TO_WISHLIST: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "app_custom_event.fb_mobile_add_to_wishlist",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.APP_CUSTOM_EVENT_FB_MOBILE_ADD_TO_WISHLIST,
          ),
        },
        APP_CUSTOM_EVENT_FB_MOBILE_COMPLETE_REGISTRATION: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "app_custom_event.fb_mobile_complete_registration",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.APP_CUSTOM_EVENT_FB_MOBILE_COMPLETE_REGISTRATION,
          ),
        },
        APP_CUSTOM_EVENT_FB_MOBILE_CONTENT_VIEW: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "app_custom_event.fb_mobile_content_view",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.APP_CUSTOM_EVENT_FB_MOBILE_CONTENT_VIEW,
          ),
        },
        APP_CUSTOM_EVENT_FB_MOBILE_INITIATED_CHECKOUT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "app_custom_event.fb_mobile_initiated_checkout",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.APP_CUSTOM_EVENT_FB_MOBILE_INITIATED_CHECKOUT,
          ),
        },
        APP_CUSTOM_EVENT_FB_MOBILE_LEVEL_ACHIEVED: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "app_custom_event.fb_mobile_level_achieved",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.APP_CUSTOM_EVENT_FB_MOBILE_LEVEL_ACHIEVED,
          ),
        },
        APP_CUSTOM_EVENT_FB_MOBILE_PURCHASE: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "app_custom_event.fb_mobile_purchase",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.APP_CUSTOM_EVENT_FB_MOBILE_PURCHASE,
          ),
        },
        APP_CUSTOM_EVENT_FB_MOBILE_RATE: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "app_custom_event.fb_mobile_rate",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.APP_CUSTOM_EVENT_FB_MOBILE_RATE,
          ),
        },
        APP_CUSTOM_EVENT_FB_MOBILE_SEARCH: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "app_custom_event.fb_mobile_search",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.APP_CUSTOM_EVENT_FB_MOBILE_SEARCH,
          ),
        },
        APP_CUSTOM_EVENT_FB_MOBILE_SPENT_CREDITS: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "app_custom_event.fb_mobile_spent_credits",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.APP_CUSTOM_EVENT_FB_MOBILE_SPENT_CREDITS,
          ),
        },
        APP_CUSTOM_EVENT_FB_MOBILE_TUTORIAL_COMPLETION: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "app_custom_event.fb_mobile_tutorial_completion",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.APP_CUSTOM_EVENT_FB_MOBILE_TUTORIAL_COMPLETION,
          ),
        },
        APP_CUSTOM_EVENT_OTHER: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "app_custom_event.other",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.APP_CUSTOM_EVENT_OTHER,
          ),
        },
        OFFSITE_CONVERSION: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offsite_conversion",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.OFFSITE_CONVERSION,
          ),
        },
        OFFSITE_CONVERSION_FB_PIXEL_ADD_PAYMENT_INFO: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offsite_conversion.fb_pixel_add_payment_info",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.OFFSITE_CONVERSION_FB_PIXEL_ADD_PAYMENT_INFO,
          ),
        },
        OFFSITE_CONVERSION_FB_PIXEL_ADD_TO_CART: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offsite_conversion.fb_pixel_add_to_cart",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.OFFSITE_CONVERSION_FB_PIXEL_ADD_TO_CART,
          ),
        },
        OFFSITE_CONVERSION_FB_PIXEL_ADD_TO_WISHLIST: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offsite_conversion.fb_pixel_add_to_wishlist",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.OFFSITE_CONVERSION_FB_PIXEL_ADD_TO_WISHLIST,
          ),
        },
        OFFSITE_CONVERSION_FB_PIXEL_COMPLETE_REGISTRATION: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offsite_conversion.fb_pixel_complete_registration",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.OFFSITE_CONVERSION_FB_PIXEL_COMPLETE_REGISTRATION,
          ),
        },
        OFFSITE_CONVERSION_FB_PIXEL_INITIATE_CHECKOUT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offsite_conversion.fb_pixel_initiate_checkout",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.OFFSITE_CONVERSION_FB_PIXEL_INITIATE_CHECKOUT,
          ),
        },
        OFFSITE_CONVERSION_FB_PIXEL_LEAD: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offsite_conversion.fb_pixel_lead",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.OFFSITE_CONVERSION_FB_PIXEL_LEAD,
          ),
        },
        OFFSITE_CONVERSION_FB_PIXEL_PURCHASE: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offsite_conversion.fb_pixel_purchase",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.OFFSITE_CONVERSION_FB_PIXEL_PURCHASE,
          ),
        },
        OFFSITE_CONVERSION_FB_PIXEL_SEARCH: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offsite_conversion.fb_pixel_search",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.OFFSITE_CONVERSION_FB_PIXEL_SEARCH,
          ),
        },
        OFFSITE_CONVERSION_FB_PIXEL_VIEW_CONTENT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offsite_conversion.fb_pixel_view_content",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.OFFSITE_CONVERSION_FB_PIXEL_VIEW_CONTENT,
          ),
        },
        OFFSITE_CONVERSION_FB_PIXEL_OTHER: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offsite_conversion.fb_pixel_other",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: s._(/*BTDS*/ ""),
        },
        COST_PER_MOBILE_ACHIEVEMENT_UNLOCKED: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_mobile_achievement_unlocked",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_MOBILE_ACHIEVEMENT_UNLOCKED,
          ),
        },
        COST_PER_MOBILE_ACTIVATE_APP: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_mobile_activate_app",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_MOBILE_ACTIVATE_APP,
          ),
        },
        COST_PER_MOBILE_ADD_PAYMENT_INFO: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_mobile_add_payment_info",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_MOBILE_ADD_PAYMENT_INFO,
          ),
        },
        COST_PER_MOBILE_ADD_TO_CART: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_mobile_add_to_cart",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_MOBILE_ADD_TO_CART,
          ),
        },
        COST_PER_MOBILE_ADD_TO_WISHLIST: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_mobile_add_to_wishlist",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_MOBILE_ADD_TO_WISHLIST,
          ),
        },
        COST_PER_MOBILE_COMPLETE_REGISTRATION: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_mobile_complete_registration",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_MOBILE_COMPLETE_REGISTRATION,
          ),
        },
        COST_PER_MOBILE_CONTENT_VIEW: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_mobile_content_view",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_MOBILE_CONTENT_VIEW,
          ),
        },
        COST_PER_MOBILE_INITIATED_CHECKOUT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_mobile_initiated_checkout",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_MOBILE_INITIATED_CHECKOUT,
          ),
        },
        COST_PER_MOBILE_LEVEL_ACHIEVED: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_mobile_level_achieved",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_MOBILE_LEVEL_ACHIEVED,
          ),
        },
        COST_PER_MOBILE_PURCHASE: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_mobile_purchase",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_MOBILE_PURCHASE,
          ),
        },
        COST_PER_MOBILE_RATE: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_mobile_rate",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_MOBILE_RATE,
          ),
        },
        COST_PER_MOBILE_SEARCH: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_mobile_search",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_MOBILE_SEARCH,
          ),
        },
        COST_PER_MOBILE_SPENT_CREDITS: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_mobile_spent_credits",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_MOBILE_SPENT_CREDITS,
          ),
        },
        COST_PER_MOBILE_TUTORIAL_COMPLETION: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_mobile_tutorial_completion",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_MOBILE_TUTORIAL_COMPLETION,
          ),
        },
        METRIC_MOBILE_APP_INSTALL: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "mobile_app_install",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.METRIC_MOBILE_APP_INSTALL,
          ),
        },
        METRIC_POST_ENGAGEMENT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "post_engagement",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.METRIC_POST_ENGAGEMENT,
          ),
        },
        COST_PER_POST_ENGAGEMENT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_action_type:post_engagement",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_POST_ENGAGEMENT,
          ),
        },
        COST_PER_VIDEO_VIEW: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_action_type:video_view",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_VIDEO_VIEW,
          ),
        },
        COST_PER_MESSAGING_FIRST_REPLY: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_messaging_first_reply",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_MESSAGING_FIRST_REPLY,
          ),
        },
        COST_PER_MESSAGING_REPLY: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_messaging_reply",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_MESSAGING_REPLY,
          ),
        },
        METRIC_LINK_CLICK: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "link_click",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.METRIC_LINK_CLICK,
          ),
        },
        DAILY_RATIO_SPENT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "daily_ratio_spent",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            "daily_ratio_spent",
          ),
        },
        LIFETIME_RATIO_SPENT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "lifetime_ratio_spent",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: s._(/*BTDS*/ ""),
        },
        COST_PER_UNIQUE_CLICK: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_unique_click",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            r("AdsInsightsField").COST_PER_UNIQUE_CLICK,
          ),
        },
        OFFLINE_CONVERSION: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offline_conversion",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.OFFLINE_CONVERSION,
          ),
        },
        OFFLINE_CONVERSION_ADD_PAYMENT_INFO: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offline_conversion.add_payment_info",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.OFFLINE_CONVERSION_ADD_PAYMENT_INFO,
          ),
        },
        OFFLINE_CONVERSION_ADD_TO_CART: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offline_conversion.add_to_cart",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.OFFLINE_CONVERSION_ADD_TO_CART,
          ),
        },
        OFFLINE_CONVERSION_ADD_TO_WISHLIST: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offline_conversion.add_to_wishlist",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.OFFLINE_CONVERSION_ADD_TO_WISHLIST,
          ),
        },
        OFFLINE_CONVERSION_COMPLETE_REGISTRATION: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offline_conversion.complete_registration",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.OFFLINE_CONVERSION_COMPLETE_REGISTRATION,
          ),
        },
        OFFLINE_CONVERSION_INITIATE_CHECKOUT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offline_conversion.initiate_checkout",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.OFFLINE_CONVERSION_INITIATE_CHECKOUT,
          ),
        },
        OFFLINE_CONVERSION_LEAD: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offline_conversion.lead",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.OFFLINE_CONVERSION_LEAD,
          ),
        },
        OFFLINE_CONVERSION_OTHER: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offline_conversion.other",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.OFFLINE_CONVERSION_OTHER,
          ),
        },
        OFFLINE_CONVERSION_PURCHASE: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offline_conversion.purchase",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.OFFLINE_CONVERSION_PURCHASE,
          ),
        },
        OFFLINE_CONVERSION_SEARCH: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offline_conversion.search",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.OFFLINE_CONVERSION_SEARCH,
          ),
        },
        OFFLINE_CONVERSION_VIEW_CONTENT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offline_conversion.view_content",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.OFFLINE_CONVERSION_VIEW_CONTENT,
          ),
        },
        COST_PER_OFFLINE_CONVERSION: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_offline_conversion",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_OFFLINE_CONVERSION,
          ),
        },
        COST_PER_OFFLINE_ADD_PAYMENT_INFO: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_offline_add_payment_info",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_OFFLINE_ADD_PAYMENT_INFO,
          ),
        },
        COST_PER_OFFLINE_ADD_TO_CART: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_offline_add_to_cart",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_OFFLINE_ADD_TO_CART,
          ),
        },
        COST_PER_OFFLINE_ADD_TO_WISHLIST: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_offline_add_to_wishlist",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_OFFLINE_ADD_TO_WISHLIST,
          ),
        },
        COST_PER_OFFLINE_COMPLETE_REGISTRATION: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_offline_complete_registration",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_OFFLINE_COMPLETE_REGISTRATION,
          ),
        },
        COST_PER_OFFLINE_INITIATE_CHECKOUT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_offline_initiate_checkout",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_OFFLINE_INITIATE_CHECKOUT,
          ),
        },
        COST_PER_OFFLINE_LEAD: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_offline_lead",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_OFFLINE_LEAD,
          ),
        },
        COST_PER_OFFLINE_OTHER: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_offline_other",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_OFFLINE_OTHER,
          ),
        },
        COST_PER_OFFLINE_PURCHASE: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_offline_purchase",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_OFFLINE_PURCHASE,
          ),
        },
        COST_PER_OFFLINE_SEARCH: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_offline_search",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_OFFLINE_SEARCH,
          ),
        },
        COST_PER_OFFLINE_VIEW_CONTENT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "cost_per_offline_view_content",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.COST_PER_OFFLINE_VIEW_CONTENT,
          ),
        },
        METRIC_LIKE: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "like",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(D.METRIC_LIKE),
        },
        METRIC_OFFSITE_ENGAGEMENT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "offsite_engagement",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.METRIC_OFFSITE_ENGAGEMENT,
          ),
        },
        METRIC_POST: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "post",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(D.METRIC_POST),
        },
        METRIC_POST_COMMENT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "post_comment",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.METRIC_POST_COMMENT,
          ),
        },
        METRIC_POST_LIKE: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "post_like",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.METRIC_POST_LIKE,
          ),
        },
        METRIC_POST_REACTION: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "post_reaction",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.METRIC_POST_REACTION,
          ),
        },
        METRIC_VIEW_CONTENT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "view_content",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.METRIC_VIEW_CONTENT,
          ),
        },
        METRIC_VIDEO_PLAY: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "video_play",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.METRIC_VIDEO_PLAY,
          ),
        },
        METRIC_VIDEO_VIEW: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "video_view",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.METRIC_VIDEO_VIEW,
          ),
        },
        METRIC_VOTE: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "vote",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(D.METRIC_VOTE),
        },
        ONSITE_CONVERSION_MESSAGING_FIRST_REPLY: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "onsite_conversion.messaging_first_reply",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.ONSITE_CONVERSION_MESSAGING_FIRST_REPLY,
          ),
        },
        ONSITE_CONVERSION_MESSAGING_REPLY: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "onsite_conversion.messaging_reply",
            r("AdsGenericFilterFieldType").NUMBER,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          adsHelpLinkText: r("adsGetInsightsMetricDefinition")(
            D.ONSITE_CONVERSION_MESSAGING_REPLY,
          ),
        },
        SPEND_CAP: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "spend_cap",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
        },
        BID_AMOUNT: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "bid_amount",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
          adsHelpLinkText: s._(/*BTDS*/ ""),
        },
        AUDIENCE_REACHED_PERCENTAGE: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "audience_reached_percentage",
            r("AdsGenericFilterFieldType").PERCENTAGE,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatPercentage",
          valueParser: "parsePercentage",
          adsHelpLinkText: s._(/*BTDS*/ ""),
        },
        START_TIME: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "start_time",
            r("AdsGenericFilterFieldType").DATETIME_RANGE,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "getDateTimeFormatted",
          adsHelpLinkText: s._(/*BTDS*/ ""),
        },
        STOP_TIME: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "stop_time",
            r("AdsGenericFilterFieldType").DATETIME_RANGE,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
          ],
          valueRenderer: "getDateTimeFormatted",
          adsHelpLinkText: s._(/*BTDS*/ ""),
        },
        LIFETIME_BUDGET: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "lifetime_budget",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
        },
        DAILY_BUDGET: {
          text: s._(/*BTDS*/ ""),
          field: new (r("AdsGenericFilterField"))(
            "daily_budget",
            r("AdsGenericFilterFieldType").CURRENCY,
          ),
          operators: [
            r("AdsGenericFilterOperatorConfig").GREATER_THAN,
            r("AdsGenericFilterOperatorConfig").LESS_THAN,
            r("AdsGenericFilterOperatorConfig").IN_RANGE,
            r("AdsGenericFilterOperatorConfig").NOT_IN_RANGE,
          ],
          valueRenderer: "formatCurrency",
          valueParser: "parseCurrency",
        },
      },
      $ = new Set(Object.values(r("AdsAPIStatisticFields"))),
      P = [
        r("AdsRulePrefixGroupConfig").OBJECT_LEVEL,
        r("AdsRulePrefixGroupConfig").TIME_RANGE,
      ];
    Object.keys(x).forEach(function (e) {
      var t = x[e];
      (t.apiField &&
        (t.alternativeFieldNames = (t.alternativeFieldNames || []).concat([
          t.apiField,
        ])),
        $.has(t.field.name)
          ? (t.supportedPrefixes = P)
          : (t.supportedPrefixes = []));
    });
    var N = x;
    l.default = N;
  },
  226,
);
