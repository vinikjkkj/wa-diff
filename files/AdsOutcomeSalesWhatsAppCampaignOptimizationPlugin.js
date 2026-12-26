__d(
  "AdsOutcomeSalesWhatsAppCampaignOptimizationPlugin",
  [
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPICampaignRecordUtils",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsBulkValueUtils",
    "AdsCFFindEligiblePageStoreUtils",
    "AdsConversionsWhatsAppCampaignOptimizationPlugin",
    "AdsInterfacesLogger",
    "AdsLandingPageViewsUtils",
    "AdsPromotedObjectTypes",
    "AdsSmartDefaultPageUtils",
    "AdsUEditorMessagingDestinationUtils",
    "AdsWhatsAppFeatureGating",
    "AdsWhatsAppUtils",
    "CTWAAdsOptimizationStoreUtils",
    "CTXDefaultingStoreUtils",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      if ((e == null ? void 0 : e.has_whatsapp_business_number) === !0)
        return !1;
      var n =
        typeof t == "string"
          ? t
          : o("AdsBulkValueUtils").getUniformValueOrDefault(t, null);
      return (
        n != null &&
        o("AdsWhatsAppUtils").getIsSelectedPageMultiNumberBusiness(n, e)
      );
    }
    function s() {
      return r("qex")._("1774") === !0;
    }
    var u = babelHelpers.extends(
        {},
        r("AdsConversionsWhatsAppCampaignOptimizationPlugin"),
        {
          type: "campaign/optimization",
          key: "outcome_sales_whatsapp",
          pivots: {
            objective: r("AdsAPIObjectives").OUTCOME_SALES,
            promotedObjectType: r("AdsPromotedObjectTypes").WHATSAPP,
          },
          getSupportedOptimizationGoals: function (n) {
            var t,
              a,
              i,
              l = o("AdsUEditorMessagingDestinationUtils").isMultiDestination(
                n.destinationType,
              ),
              u =
                n.pageID != null
                  ? o("AdsCFFindEligiblePageStoreUtils").getPage(
                      (t = n.pageID) == null ? void 0 : t.getValues()[0],
                    )
                  : null;
            if (l)
              return [
                r("AdsAPIOptimizationGoals").CONVERSATIONS,
                r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS,
              ].concat(
                o("AdsLandingPageViewsUtils").shouldUseLPVToVisitsRebranding()
                  ? []
                  : [r("AdsAPIOptimizationGoals").LINK_CLICKS],
                [
                  r("AdsAPIOptimizationGoals").REACH,
                  r("AdsAPIOptimizationGoals").IMPRESSIONS,
                ],
              );
            var c = n.objective === r("AdsAPIObjectives").OUTCOME_SALES,
              d =
                o("AdsUEditorMessagingDestinationUtils").isWA(
                  n.destinationType,
                ) &&
                c &&
                o(
                  "CTWAAdsOptimizationStoreUtils",
                ).getIsCTWAPurchaseConversionsOptimizationGoalEligible(
                  u == null ? void 0 : u.id,
                  !0,
                )
                  ? [r("AdsAPIOptimizationGoals").MESSAGING_PURCHASE_CONVERSION]
                  : [],
              m =
                ((a = n.enableConversationsOptimizationForWhatsApp) != null
                  ? a
                  : !1) &&
                ((u == null ? void 0 : u.has_whatsapp_business_number) === !0 ||
                  (e(
                    u,
                    (i = n.promotedObject) == null
                      ? void 0
                      : i.page_whatsapp_number_id,
                  ) &&
                    s()));
            return [].concat(
              m ? [r("AdsAPIOptimizationGoals").CONVERSATIONS] : [],
              [r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS],
              o("AdsLandingPageViewsUtils").shouldUseLPVToVisitsRebranding()
                ? []
                : [r("AdsAPIOptimizationGoals").LINK_CLICKS],
              [
                r("AdsAPIOptimizationGoals").IMPRESSIONS,
                r("AdsAPIOptimizationGoals").REACH,
              ],
              d,
            );
          },
          getDefaultOptimizationGoal: function (n) {
            var t,
              a,
              i,
              l = o("AdsUEditorMessagingDestinationUtils").isMultiDestination(
                (t = n.campaign) == null ? void 0 : t.destination_type,
              ),
              u =
                (a = n.campaign) == null || (a = a.promoted_object) == null
                  ? void 0
                  : a.page_id,
              c =
                u != null
                  ? o("AdsCFFindEligiblePageStoreUtils").getPage(u)
                  : null,
              d = n.account,
              m = n.campaign,
              p = n.campaignGroup,
              _ = n.pageID;
            if (m && p) {
              var f = o("AdsSmartDefaultPageUtils").getDefaultPageID(m, d, p),
                g = o("AdsAPICampaignRecordUtils").getDestinationType(m),
                h = o("AdsAPICampaignGroupRecordUtils").getObjective(p),
                y = o(
                  "CTXDefaultingStoreUtils",
                ).getDefaultOptimizationGoalByObjectiveAndPageID(
                  h,
                  g,
                  _ != null ? _ : f,
                  null,
                  { campaignIDs: [m.id] },
                );
              if (y != null) {
                var C,
                  b = y[0],
                  v = y[1];
                return (
                  o("CTWAAdsOptimizationStoreUtils").logCTWADFODefaultingEvent(
                    _,
                    d,
                    h,
                    b,
                    v,
                  ),
                  r("AdsInterfacesLogger").log({
                    eventName: "ctx_optimization_goal_defaulting",
                    data:
                      ((C = {}),
                      (C.caller = "plugin_default_optimization_goal"),
                      (C.campaign_destination_type = g),
                      (C.objective = h),
                      (C.optimization_goal = b),
                      (C.page_id = _ != null ? _ : f),
                      (C.source = v),
                      (C.campaign_id = m == null ? void 0 : m.id),
                      C),
                  }),
                  b
                );
              }
            }
            return l ||
              ((c == null ? void 0 : c.has_whatsapp_business_number) === !0 &&
                o(
                  "AdsWhatsAppFeatureGating",
                ).shouldSalesObjectiveWhatsAppDefaultConversations()) ||
              (e(
                c,
                (i = n.campaign) == null || (i = i.promoted_object) == null
                  ? void 0
                  : i.page_whatsapp_number_id,
              ) &&
                o(
                  "AdsWhatsAppFeatureGating",
                ).shouldSalesObjectiveWhatsAppDefaultConversations() &&
                s())
              ? r("AdsAPIOptimizationGoals").CONVERSATIONS
              : u != null
                ? o("AdsLandingPageViewsUtils").shouldUseLPVToVisitsRebranding()
                  ? r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS
                  : r("AdsAPIOptimizationGoals").LINK_CLICKS
                : r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS;
          },
        },
      ),
      c = u;
    l.default = c;
  },
  98,
);
