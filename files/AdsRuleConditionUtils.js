__d(
  "AdsRuleConditionUtils",
  [
    "fbt",
    "AdRuleConfig.experimental",
    "AdsCMFilter",
    "AdsCMFilterFieldConfig",
    "AdsCMFilterSet",
    "AdsCMFilterSetUtil",
    "AdsCMFilterValueConfig",
    "AdsGenericFilterFieldConfigUtil",
    "AdsGenericFilterFieldType",
    "AdsGenericFilterOperatorConfig",
    "AdsGenericFilterStoreUtil",
    "AdsRuleFlowTypes",
    "AdsRulePrefixConfig",
    "adsMemoizeWithArgs",
    "filterNulls",
    "memoize",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = r("adsMemoizeWithArgs")(
        function (e) {
          var t;
          function n(e) {
            return e.field.toString();
          }
          var a = [
              n((t = r("AdsCMFilterFieldConfig")).METRIC_SPENT),
              n(t.LIFETIME_SPENT),
              n(t.METRIC_FREQUENCY),
              n(t.METRIC_RESULTS),
              n(t.COST_PER),
              n(t.METRIC_MOBILE_APP_INSTALL),
              n(t.COST_PER_MOBILE_APP_INSTALL),
              n(t.METRIC_MOBILE_APP_PURCHASE_ROAS),
              n(t.METRIC_WEBSITE_PURCHASE_ROAS),
            ],
            i = [
              n(t.COST_PER_LINK_CLICK),
              n(t.METRIC_LINK_CLICK),
              n(t.METRIC_CPM),
              n(t.METRIC_LINK_CTR),
              n(t.LIFETIME_IMPRESSIONS),
              n(t.METRIC_IMPRESSIONS),
              n(t.METRIC_REACH),
              n(t.METRIC_LEADS),
              n(t.METRIC_ACTIONS),
              n(t.METRIC_CLICKS),
              n(t.METRIC_CPA),
              n(t.METRIC_CPC),
              n(t.METRIC_CPP),
              n(t.METRIC_CTR),
              n(t.METRIC_RESULT_RATE),
              n(t.COST_PER_UNIQUE_CLICK),
              n(t.METRIC_UNIQUE_CLICKS),
              n(t.TODAY_SPENT),
              n(t.YESTERDAY_SPENT),
              n(t.METRIC_POST_ENGAGEMENT),
              n(t.COST_PER_POST_ENGAGEMENT),
              n(t.METRIC_VIDEO_VIEW),
              n(t.COST_PER_VIDEO_VIEW),
              n(t.METRIC_LIKE),
              n(t.METRIC_OFFSITE_ENGAGEMENT),
              n(t.METRIC_POST),
              n(t.METRIC_POST_COMMENT),
              n(t.METRIC_POST_REACTION),
              n(t.METRIC_VIEW_CONTENT),
              n(t.METRIC_VIDEO_PLAY),
              n(t.METRIC_VOTE),
              n(t.ONSITE_CONVERSION_MESSAGING_FIRST_REPLY),
              n(t.COST_PER_MESSAGING_FIRST_REPLY),
              n(t.ONSITE_CONVERSION_MESSAGING_REPLY),
              n(t.COST_PER_MESSAGING_REPLY),
            ];
          if (e === o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN) {
            var t;
            (a.push(
              n((t = r("AdsCMFilterFieldConfig")).DAILY_RATIO_SPENT),
              n(t.LIFETIME_RATIO_SPENT),
              n(t.AUDIENCE_REACHED_PERCENTAGE),
            ),
              i.push(n(t.ESTIMATED_BUDGET_SPENDING_PERCENTAGE)));
          }
          var l = [
              n(r("AdsCMFilterFieldConfig").HOURS_SINCE_CREATION),
              n(r("AdsCMFilterFieldConfig").ACTIVE_TIME),
              n(r("AdsCMFilterFieldConfig").CURRENT_TIME),
              n(r("AdsCMFilterFieldConfig").DATE_CREATED),
              n(r("AdsCMFilterFieldConfig").DATE_UPDATED),
            ],
            u = [];
          switch (e) {
            case o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN_GROUP:
              (u.push(
                n(r("AdsCMFilterFieldConfig").CAMPAIGN_GROUP_NAME),
                n(r("AdsCMFilterFieldConfig").OBJECTIVE),
                n(r("AdsCMFilterFieldConfig").BUYING_TYPE),
                n(r("AdsCMFilterFieldConfig").SPEND_CAP),
              ),
                l.push(
                  n(r("AdsCMFilterFieldConfig").START_TIME),
                  n(r("AdsCMFilterFieldConfig").STOP_TIME),
                ));
              break;
            case o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN:
              (u.push(
                n(r("AdsCMFilterFieldConfig").CAMPAIGN_GROUP_NAME),
                n(r("AdsCMFilterFieldConfig").CAMPAIGN_NAME),
                n(r("AdsCMFilterFieldConfig").PLACEMENT),
                n(r("AdsCMFilterFieldConfig").LIFETIME_BUDGET),
                n(r("AdsCMFilterFieldConfig").DAILY_BUDGET),
                n(r("AdsCMFilterFieldConfig").BID_AMOUNT),
                n(r("AdsCMFilterFieldConfig").BILLING_EVENT),
                n(r("AdsCMFilterFieldConfig").OPTIMIZATION_GOAL),
              ),
                l.push(n(r("AdsCMFilterFieldConfig").START_TIME)));
              break;
            case o("AdsRuleFlowTypes").ImpactedObjectType.ADGROUP:
              u.push(
                n(r("AdsCMFilterFieldConfig").CAMPAIGN_GROUP_NAME),
                n(r("AdsCMFilterFieldConfig").CAMPAIGN_NAME),
                n(r("AdsCMFilterFieldConfig").ADGROUP_NAME),
                n(r("AdsCMFilterFieldConfig").BID_AMOUNT),
              );
              break;
          }
          var c = [
            {
              type: "group",
              group: "most_common_conditions",
              label: s._(/*BTDS*/ ""),
              children: a,
            },
          ];
          return (
            c.push({
              type: "group",
              group: "settings",
              label: s._(/*BTDS*/ ""),
              children: u,
            }),
            (c = c.concat([
              {
                type: "group",
                group: "time_based_conditions",
                label: s._(/*BTDS*/ ""),
                children: l,
              },
              {
                type: "group",
                group: "website_conversions",
                label: s._(/*BTDS*/ ""),
                children: [
                  n(r("AdsCMFilterFieldConfig").OFFSITE_CONVERSION),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .OFFSITE_CONVERSION_FB_PIXEL_ADD_PAYMENT_INFO,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .OFFSITE_CONVERSION_FB_PIXEL_ADD_TO_CART,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .OFFSITE_CONVERSION_FB_PIXEL_ADD_TO_WISHLIST,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .OFFSITE_CONVERSION_FB_PIXEL_COMPLETE_REGISTRATION,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .OFFSITE_CONVERSION_FB_PIXEL_INITIATE_CHECKOUT,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .OFFSITE_CONVERSION_FB_PIXEL_LEAD,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .OFFSITE_CONVERSION_FB_PIXEL_PURCHASE,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .OFFSITE_CONVERSION_FB_PIXEL_SEARCH,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .OFFSITE_CONVERSION_FB_PIXEL_VIEW_CONTENT,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .OFFSITE_CONVERSION_FB_PIXEL_OTHER,
                  ),
                ],
              },
              {
                type: "group",
                group: "cost_per_website_conversion",
                label: s._(/*BTDS*/ ""),
                children: [
                  n(r("AdsCMFilterFieldConfig").COST_PER_ADD_PAYMENT_INFO_FB),
                  n(r("AdsCMFilterFieldConfig").COST_PER_ADD_TO_CART_FB),
                  n(r("AdsCMFilterFieldConfig").COST_PER_ADD_TO_WISHLIST_FB),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .COST_PER_COMPLETE_REGISTRATION_FB,
                  ),
                  n(r("AdsCMFilterFieldConfig").COST_PER_INITIATE_CHECKOUT_FB),
                  n(r("AdsCMFilterFieldConfig").COST_PER_LEAD_FB),
                  n(r("AdsCMFilterFieldConfig").COST_PER_PURCHASE_FB),
                  n(r("AdsCMFilterFieldConfig").COST_PER_SEARCH_FB),
                  n(r("AdsCMFilterFieldConfig").COST_PER_VIEW_CONTENT_FB),
                ],
              },
              {
                type: "group",
                group: "mobile_app_events",
                label: s._(/*BTDS*/ ""),
                children: [
                  n(r("AdsCMFilterFieldConfig").APP_CUSTOM_EVENT),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .APP_CUSTOM_EVENT_FB_MOBILE_ACHIEVEMENT_UNLOCKED,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .APP_CUSTOM_EVENT_FB_MOBILE_ACTIVATE_APP,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .APP_CUSTOM_EVENT_FB_MOBILE_ADD_PAYMENT_INFO,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .APP_CUSTOM_EVENT_FB_MOBILE_ADD_TO_CART,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .APP_CUSTOM_EVENT_FB_MOBILE_ADD_TO_WISHLIST,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .APP_CUSTOM_EVENT_FB_MOBILE_COMPLETE_REGISTRATION,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .APP_CUSTOM_EVENT_FB_MOBILE_CONTENT_VIEW,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .APP_CUSTOM_EVENT_FB_MOBILE_INITIATED_CHECKOUT,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .APP_CUSTOM_EVENT_FB_MOBILE_LEVEL_ACHIEVED,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .APP_CUSTOM_EVENT_FB_MOBILE_PURCHASE,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig").APP_CUSTOM_EVENT_FB_MOBILE_RATE,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .APP_CUSTOM_EVENT_FB_MOBILE_SEARCH,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .APP_CUSTOM_EVENT_FB_MOBILE_SPENT_CREDITS,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .APP_CUSTOM_EVENT_FB_MOBILE_TUTORIAL_COMPLETION,
                  ),
                  n(r("AdsCMFilterFieldConfig").APP_CUSTOM_EVENT_OTHER),
                ],
              },
              {
                type: "group",
                group: "cost_per_mobile_app_event",
                label: s._(/*BTDS*/ ""),
                children: [
                  n(
                    r("AdsCMFilterFieldConfig")
                      .COST_PER_MOBILE_ACHIEVEMENT_UNLOCKED,
                  ),
                  n(r("AdsCMFilterFieldConfig").COST_PER_MOBILE_ACTIVATE_APP),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .COST_PER_MOBILE_ADD_PAYMENT_INFO,
                  ),
                  n(r("AdsCMFilterFieldConfig").COST_PER_MOBILE_ADD_TO_CART),
                  n(
                    r("AdsCMFilterFieldConfig").COST_PER_MOBILE_ADD_TO_WISHLIST,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .COST_PER_MOBILE_COMPLETE_REGISTRATION,
                  ),
                  n(r("AdsCMFilterFieldConfig").COST_PER_MOBILE_CONTENT_VIEW),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .COST_PER_MOBILE_INITIATED_CHECKOUT,
                  ),
                  n(r("AdsCMFilterFieldConfig").COST_PER_MOBILE_LEVEL_ACHIEVED),
                  n(r("AdsCMFilterFieldConfig").COST_PER_MOBILE_PURCHASE),
                  n(r("AdsCMFilterFieldConfig").COST_PER_MOBILE_RATE),
                  n(r("AdsCMFilterFieldConfig").COST_PER_MOBILE_SEARCH),
                  n(r("AdsCMFilterFieldConfig").COST_PER_MOBILE_SPENT_CREDITS),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .COST_PER_MOBILE_TUTORIAL_COMPLETION,
                  ),
                ],
              },
              {
                type: "group",
                group: "offline_conversions",
                label: s._(/*BTDS*/ ""),
                children: [
                  n(r("AdsCMFilterFieldConfig").OFFLINE_CONVERSION),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .OFFLINE_CONVERSION_ADD_PAYMENT_INFO,
                  ),
                  n(r("AdsCMFilterFieldConfig").OFFLINE_CONVERSION_ADD_TO_CART),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .OFFLINE_CONVERSION_ADD_TO_WISHLIST,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .OFFLINE_CONVERSION_COMPLETE_REGISTRATION,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .OFFLINE_CONVERSION_INITIATE_CHECKOUT,
                  ),
                  n(r("AdsCMFilterFieldConfig").OFFLINE_CONVERSION_LEAD),
                  n(r("AdsCMFilterFieldConfig").OFFLINE_CONVERSION_OTHER),
                  n(r("AdsCMFilterFieldConfig").OFFLINE_CONVERSION_PURCHASE),
                  n(r("AdsCMFilterFieldConfig").OFFLINE_CONVERSION_SEARCH),
                  n(
                    r("AdsCMFilterFieldConfig").OFFLINE_CONVERSION_VIEW_CONTENT,
                  ),
                ],
              },
              {
                type: "group",
                group: "cost_per_offline_conversion",
                label: s._(/*BTDS*/ ""),
                children: [
                  n(r("AdsCMFilterFieldConfig").COST_PER_OFFLINE_CONVERSION),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .COST_PER_OFFLINE_ADD_PAYMENT_INFO,
                  ),
                  n(r("AdsCMFilterFieldConfig").COST_PER_OFFLINE_ADD_TO_CART),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .COST_PER_OFFLINE_COMPLETE_REGISTRATION,
                  ),
                  n(
                    r("AdsCMFilterFieldConfig")
                      .COST_PER_OFFLINE_INITIATE_CHECKOUT,
                  ),
                  n(r("AdsCMFilterFieldConfig").COST_PER_OFFLINE_LEAD),
                  n(r("AdsCMFilterFieldConfig").COST_PER_OFFLINE_OTHER),
                  n(r("AdsCMFilterFieldConfig").COST_PER_OFFLINE_PURCHASE),
                  n(r("AdsCMFilterFieldConfig").COST_PER_OFFLINE_VIEW_CONTENT),
                ],
              },
              {
                type: "group",
                group: "other_conditions",
                label: s._(/*BTDS*/ ""),
                children: i,
              },
            ])),
            c
          );
        },
        function (e) {
          return e;
        },
        i.id,
      );
    function d() {
      var e;
      return new Set(
        [
          (e = r("AdsCMFilterFieldConfig")).COST_PER_MOBILE_APP_INSTALL,
          e.COST_PER_INITIATE_CHECKOUT_FB,
          e.COST_PER_PURCHASE_FB,
          e.COST_PER_ADD_TO_CART_FB,
          e.COST_PER_LEAD_FB,
          e.COST_PER_ADD_PAYMENT_INFO_FB,
          e.COST_PER_COMPLETE_REGISTRATION_FB,
          e.COST_PER_ADD_TO_WISHLIST_FB,
          e.COST_PER_SEARCH_FB,
          e.COST_PER_VIEW_CONTENT_FB,
          e.COST_PER_LINK_CLICK,
          e.METRIC_CPM,
          e.COST_PER,
        ].map(function (e) {
          return e.field.name;
        }),
      );
    }
    function m(e, t) {
      if (!t) return [];
      var n = new Set(
        c(e)
          .map(function (e) {
            return (e.type === "group" && e.children) || [];
          })
          .reduce(function (e, t) {
            return e.concat(t);
          }),
      );
      return t.values.filter(function (t) {
        var a = t.prefixes || [],
          i = [];
        switch (e) {
          case o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN:
            i = [r("AdsRulePrefixConfig").AD.prefix];
            break;
          case o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN_GROUP:
            i = [
              r("AdsRulePrefixConfig").AD.prefix,
              r("AdsRulePrefixConfig").ADSET.prefix,
            ];
            break;
          case o("AdsRuleFlowTypes").ImpactedObjectType.ADGROUP:
            break;
        }
        return (
          (i = i.map(function (e) {
            return e.toLowerCase();
          })),
          !n.has(t.field.toString()) ||
            a.find(function (e) {
              return e && i.includes(e.toLowerCase());
            }) != null
        );
      });
    }
    var p = r("memoize")(function () {
      return d();
    });
    function _() {
      return new Set(
        [
          r("AdsCMFilterFieldConfig").ADGROUP_STATUS,
          r("AdsCMFilterFieldConfig").BUDGET_RESET_PERIOD,
          r("AdsCMFilterFieldConfig").IS_AUTOBID,
        ].map(function (e) {
          return e.field.name;
        }),
      );
    }
    var f = r("memoize")(function () {
      return _();
    });
    function g(e) {
      var t = e.field.name;
      return p().has(t);
    }
    function h(e) {
      return (
        Object.keys(r("AdsCMFilterFieldConfig")).forEach(function (t) {
          var n = r("AdsCMFilterFieldConfig")[t];
          o("AdsGenericFilterStoreUtil").specializeFieldConfigForAccount(n, e);
        }),
        r("AdsCMFilterFieldConfig")
      );
    }
    function y(e) {
      typeof r("AdsCMFilterFieldConfig").COST_PER.valueRenderer == "string" &&
        h(e);
    }
    function C() {
      return r("AdsCMFilterValueConfig");
    }
    function b(e) {
      return p().has(e);
    }
    function v() {
      return r("AdsCMFilterFieldConfig").NAVIGATION_CAMPAIGN_GROUP_ID.apiField;
    }
    function S() {
      return r("AdsCMFilterFieldConfig").NAVIGATION_CAMPAIGN_ID.apiField;
    }
    function R() {
      return r("AdsCMFilterFieldConfig").NAVIGATION_ADGROUP_ID.apiField;
    }
    function L() {
      return r("AdsCMFilterFieldConfig").BUDGET_RESET_PERIOD.field.name;
    }
    function E() {
      return r("AdsCMFilterFieldConfig").CAMPAIGN_BUDGET_RESET_PERIOD.field
        .name;
    }
    function k(e) {
      var t = [];
      return (
        e &&
          e.values.forEach(function (e) {
            b(e.field.name) && t.push(e);
          }),
        t
      );
    }
    function I(e, t) {
      return T(e) && x(t);
    }
    function T(e) {
      return e
        ? e.values.some(function (e) {
            return b(e.field.name);
          })
        : !1;
    }
    function D(e) {
      return e.field.name === "lifetime_impressions";
    }
    function x(e) {
      var t = e.operator;
      if (t !== r("AdsGenericFilterOperatorConfig").GREATER_THAN.operator)
        return !0;
      var n = r(
        "AdRuleConfig.experimental",
      ).LIFETIME_IMPRESSION_COUNT_FOR_SEMISTABILITY_FILTER;
      return D(e) && e.value < n;
    }
    function $(e) {
      return e ? e.values.some(D) : !1;
    }
    function P(e) {
      return e ? e.values.length : 0;
    }
    function N(e, t) {
      if (!e) return null;
      var n = e.values.map(t);
      return new (r("AdsCMFilterSet"))(n);
    }
    function M(e, t) {
      return D(e)
        ? new (r("AdsCMFilter"))(
            e.field,
            e.operator,
            e.value,
            { hasInlineTooltip: !0 },
            e.prefixes,
          )
        : new (r("AdsCMFilter"))(
            e.field,
            e.operator,
            e.value,
            { tooltip: t },
            e.prefixes,
          );
    }
    function w() {
      return new (r("AdsCMFilter"))(
        r("AdsCMFilterFieldConfig").LIFETIME_IMPRESSIONS.field,
        r("AdsGenericFilterOperatorConfig").GREATER_THAN.operator,
        "" +
          r("AdRuleConfig.experimental")
            .LIFETIME_IMPRESSION_COUNT_FOR_SEMISTABILITY_FILTER,
      );
    }
    function A(e) {
      if (!e) return null;
      var t = new (r("AdsCMFilterSet"))([w()]);
      return r("AdsCMFilterSetUtil").mergeByField(t, e);
    }
    function F(e, t) {
      return T(t) && !T(e) ? A(t) : t;
    }
    function O() {
      var e;
      return r("filterNulls")([
        (e = r("AdsCMFilterFieldConfig")).METRIC_MOBILE_APP_PURCHASE_ROAS,
        e.METRIC_WEBSITE_PURCHASE_ROAS,
        e.COST_PER_MOBILE_APP_INSTALL,
        e.COST_PER_MOBILE_PURCHASE,
        e.COST_PER_PURCHASE_FB,
        e.COST_PER_OFFLINE_PURCHASE,
        e.COST_PER,
        e.METRIC_CPM,
        e.METRIC_CPA,
        e.METRIC_CPC,
      ]);
    }
    function B() {
      return new Set([
        "cpa",
        "cost_per",
        "cost_per_mobile_app_install",
        "cost_per_mobile_achievement_unlocked",
        "cost_per_mobile_activate_app",
        "cost_per_mobile_add_payment_info",
        "cost_per_mobile_add_to_cart",
        "cost_per_mobile_add_to_wishlist",
        "cost_per_mobile_complete_registration",
        "cost_per_mobile_content_view",
        "cost_per_mobile_initiated_checkout",
        "cost_per_mobile_level_achieved",
        "cost_per_mobile_purchase",
        "cost_per_mobile_rate",
        "cost_per_mobile_search",
        "cost_per_mobile_spent_credits",
        "cost_per_mobile_tutorial_completion",
        "cost_per_offline_conversion",
        "cost_per_offline_add_payment_info",
        "cost_per_offline_add_to_cart",
        "cost_per_offline_add_to_wishlist",
        "cost_per_offline_complete_registration",
        "cost_per_offline_initiate_checkout",
        "cost_per_offline_lead",
        "cost_per_offline_other",
        "cost_per_offline_purchase",
        "cost_per_offline_search",
        "cost_per_offline_view_content",
        "cost_per_initiate_checkout_fb",
        "cost_per_purchase_fb",
        "cost_per_add_to_cart_fb",
        "cost_per_lead_fb",
        "cost_per_add_payment_info_fb",
        "cost_per_complete_registration_fb",
        "cost_per_add_to_wishlist_fb",
        "cost_per_search_fb",
        "cost_per_view_content_fb",
        "cost_per_link_click",
        "cost_per_post_engagement",
        "cost_per_video_view",
        "cost_per_messaging_first_reply",
        "cost_per_messaging_reply",
      ]);
    }
    function W(e) {
      return (
        r("AdsGenericFilterFieldConfigUtil").getTypeByFieldName(
          r("AdsCMFilterFieldConfig"),
          e,
        ) === r("AdsGenericFilterFieldType").CURRENCY
      );
    }
    ((l.getConditionSelectorOrdering = c),
      (l.calculateConversionFieldNames = d),
      (l.getInvalidConditionsFromObjectType = m),
      (l.getConversionFieldNames = p),
      (l.calculateSelectionFieldNames = _),
      (l.getSelectionFieldNames = f),
      (l.isConversionField = g),
      (l.localizeGlobalFieldConfig = h),
      (l.maybeLocalizeGlobalFieldConfig = y),
      (l.getAvailableValueConfig = C),
      (l.isConversionFieldName = b),
      (l.getCampaignGroupIDField = v),
      (l.getCampaignIDField = S),
      (l.getAdgroupIDField = R),
      (l.getBudgetResetPeriodField = L),
      (l.getCampaignBudgetResetPeriodField = E),
      (l.getClausesNeedingSemistability = k),
      (l.needsSemistableWarning = I),
      (l.needsSemistableRecommendation = T),
      (l.isSemistableClause = D),
      (l.isSubparSemistableClause = x),
      (l.hasSemistableClause = $),
      (l.getClauseCount = P),
      (l.transformClauses = N),
      (l.addTooltipToClause = M),
      (l.getDefaultStabilityClause = w),
      (l.addDefaultStabilityFilterIfNotSeen = A),
      (l.addOrUpdateSemiStableFiltersIfNecessary = F),
      (l.getTargetFields = O),
      (l.getAllCPAFilterFields = B),
      (l.isTargetTypeCurrencyForTargetField = W));
  },
  226,
);
