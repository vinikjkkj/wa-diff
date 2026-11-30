__d(
  "AdsUEditorCampaignSetPageIdReducerPlugin",
  [
    "AccountAttributionEvent",
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsCampaignRecordAccessors",
    "AdsConversionWindowUtils",
    "AdsDataAtom",
    "AdsLeadGenLeadNurturingCLOUtil",
    "AdsLiveVideoAdUtils",
    "AdsMutators",
    "AdsPEAdgroupSelectors",
    "AdsPageStore",
    "AdsPlacementAPISpecReaderUtils",
    "AdsUEditorCampaignGroupAdObjectsUtils",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectors",
    "AdsUEditorCampaignSetPageIdDataActionFlux",
    "AdsUnifiedProfileVisitUtils",
    "AdsWhatsAppFeatureGating",
    "CTXLeadDefinitionPageChangeMutator",
    "CallOptimizationGoalGating",
    "adsGetUniformValueSelector",
    "adsUEditorAccountSelector",
    "adsUEditorODAXTranslatedObjectivesForSelectedCampaignsSelector",
    "immutable",
    "isUPVBPScopedPickersEnabled",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e) {
      return e
        ? function (e) {
            return r(
              "AdsCampaignRecordAccessors",
            ).promoted_object.instagram_actor_id.set(null, e);
          }
        : function (e) {
            return e;
          };
    }
    function u(e, t) {
      var n = o("AdsPEAdgroupSelectors").getByFieldsSelector();
      return e.filter(function (e) {
        var r,
          o = n(e, { adset_id: null, creative: null }).getValue();
        return (
          o != null &&
          o.adset_id === t &&
          ((r = o.creative) == null ? void 0 : r.media_type) !==
            "INSTAGRAM_LIVE_VIDEO"
        );
      });
    }
    function c(t, n) {
      var a;
      ((a = t.live_video_ad_campaign_config) == null
        ? void 0
        : a.live_video_ad_type) !== "CURRENT_LIVE" ||
        t.destination_type === r("AdCampaignDestination").INSTAGRAM_LIVE ||
        (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(function () {
          var e =
            t.destination_type ===
            r("AdCampaignDestination").FACEBOOK_AND_INSTAGRAM_LIVE
              ? u(n.adgroupIDs, t.id)
              : void 0;
          o("AdsLiveVideoAdUtils").updateFBLiveVideoDefault(
            t,
            n.hostID,
            "CURRENT_LIVE",
            "CURRENT_LIVE",
            e,
          );
        });
    }
    var d = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {
            account: r("adsUEditorAccountSelector"),
            getPage: r("AdsPageStore").getSelector,
            objectives: o(
              "AdsUEditorCampaignSelectors",
            ).adObjectsList.mapTransform(
              o("AdsUEditorCampaignGroupAdObjectsUtils").getObjective,
            ),
            translatedObjective: r("adsGetUniformValueSelector")(
              r(
                "adsUEditorODAXTranslatedObjectivesForSelectedCampaignsSelector",
              ),
              o("AdsAPIObjectives").NONE,
            ),
          },
          function (e, t, n) {
            var a = t.campaignIDs.some(function (t) {
                var n,
                  a = (n = e.get(t)) == null ? void 0 : n.getValue();
                return (
                  a != null &&
                  o(
                    "AdsUnifiedProfileVisitUtils",
                  ).getIsUnifiedProfileVisitsDestination(
                    r("AdsCampaignRecordAccessors").destination_type.get(a),
                  )
                );
              }),
              i = a && r("isUPVBPScopedPickersEnabled")();
            return o("AdsMutators").mutateEach(e, t.campaignIDs, function (e) {
              var a = r(
                  "AdsCampaignRecordAccessors",
                ).promoted_object.page_id.get(e),
                l = o(
                  "AdsUnifiedProfileVisitUtils",
                ).getIsUnifiedProfileVisitsDestination(
                  r("AdsCampaignRecordAccessors").destination_type.get(e),
                ),
                u = s(!l || !i);
              return o("AdsMutators").chain(
                o(
                  "CTXLeadDefinitionPageChangeMutator",
                ).getLeadDefinitionPageChangeMutator(t.pageID),
                function (e) {
                  return r(
                    "AdsCampaignRecordAccessors",
                  ).promoted_object.page_id.set(t.pageID, e);
                },
                r("AdsCampaignRecordAccessors").promoted_object
                  .place_page_set_id.delete,
                u,
                function (e) {
                  return a !== t.pageID &&
                    (r(
                      "AdsCampaignRecordAccessors",
                    ).promoted_object.page_whatsapp_number_id.get(e) != null ||
                      r(
                        "AdsCampaignRecordAccessors",
                      ).promoted_object.whats_app_business_phone_number_id.get(
                        e,
                      ) != null) &&
                    o("AdsWhatsAppFeatureGating").shouldClearPWANOnPageSwitch()
                    ? o("AdsMutators").chain(
                        r("AdsCampaignRecordAccessors").promoted_object
                          .page_whatsapp_number_id.delete,
                        r("AdsCampaignRecordAccessors").promoted_object
                          .whats_app_business_phone_number_id.delete,
                      )(e)
                    : e;
                },
                function (e) {
                  var a = n.getPage(t.pageID),
                    i = r("AdsCampaignRecordAccessors").destination_type.get(e);
                  if (
                    i !== r("AdCampaignDestination").WHATSAPP ||
                    n.objectives.get(e.id) ===
                      o("AdsAPIObjectives").OUTCOME_LEADS
                  )
                    return e;
                  var l = e.attribution_spec,
                    s =
                      (a == null ? void 0 : a.has_whatsapp_business_number) ===
                        !0 &&
                      n.translatedObjective ===
                        o("AdsAPIObjectives").CONVERSIONS &&
                      o(
                        "AdsWhatsAppFeatureGating",
                      ).shouldSalesObjectiveWhatsAppDefaultConversations();
                  if (
                    !o("AdsWhatsAppFeatureGating").isWaBusinessUpsellEligible(
                      n.account,
                      n.translatedObjective,
                    ) &&
                    !o(
                      "AdsWhatsAppFeatureGating",
                    ).isConversationEnabledForTrafficObjectiveWhatsappForNonEU(
                      n.account,
                      n.translatedObjective,
                      a != null ? a.has_whatsapp_business_number : null,
                    ) &&
                    !s
                  )
                    return o("AdsMutators").chain(
                      r("AdsCampaignRecordAccessors").attribution_spec.set(
                        r("immutable").fromJS(
                          o("AdsConversionWindowUtils").updateSingleAttrWindow(
                            l ? l.toJS() : [],
                            r("AccountAttributionEvent").CLICK_THROUGH,
                            1,
                          ),
                        ),
                      ),
                      r("AdsCampaignRecordAccessors").optimization_goal.set(
                        r("AdsAPIOptimizationGoals").LINK_CLICKS,
                      ),
                    )(e);
                  if (a != null) {
                    if (a.has_whatsapp_business_number === !0)
                      return r(
                        "AdsCampaignRecordAccessors",
                      ).optimization_goal.set(
                        r("AdsAPIOptimizationGoals").CONVERSATIONS,
                        e,
                      );
                    if (a.has_whatsapp_number === !0)
                      return o("AdsMutators").chain(
                        r("AdsCampaignRecordAccessors").attribution_spec.set(
                          r("immutable").fromJS(
                            o(
                              "AdsConversionWindowUtils",
                            ).updateSingleAttrWindow(
                              l ? l.toJS() : [],
                              r("AccountAttributionEvent").CLICK_THROUGH,
                              1,
                            ),
                          ),
                        ),
                        r("AdsCampaignRecordAccessors").optimization_goal.set(
                          r("AdsAPIOptimizationGoals").LINK_CLICKS,
                        ),
                      )(e);
                  }
                  return e;
                },
                function (e) {
                  var t = r("AdsCampaignRecordAccessors").destination_type.get(
                      e,
                    ),
                    a = n.objectives.get(e.id),
                    i = e.promoted_object,
                    l = r("AdsCampaignRecordAccessors").optimization_goal.get(
                      e,
                    );
                  return o(
                    "AdsLeadGenLeadNurturingCLOUtil",
                  ).isLeadgenPlusWhatsAppOptimization(
                    a,
                    t,
                    l,
                    i == null ? void 0 : i.lead_ads_follow_up_event,
                    i == null ? void 0 : i.lead_ads_form_event_source_type,
                  )
                    ? o("AdsMutators").chain(
                        r("AdsCampaignRecordAccessors").promoted_object
                          .page_whatsapp_number_id.delete,
                        r("AdsCampaignRecordAccessors").promoted_object
                          .whats_app_business_phone_number_id.delete,
                      )(e)
                    : e;
                },
                function (e) {
                  var a = n.account,
                    i = n.getPage(t.pageID),
                    l = r("AdsCampaignRecordAccessors").destination_type.get(e),
                    s = n.objectives.get(e.id),
                    u = o(
                      "AdsPlacementAPISpecReaderUtils",
                    ).convertCampaignToPlacementSpec(e);
                  return o(
                    "CallOptimizationGoalGating",
                  ).shouldDefaultForCallOptimization(a, i, s, l, [u])
                    ? o("AdsMutators").chain(
                        r("AdsCampaignRecordAccessors").optimization_goal.set(
                          r("AdsAPIOptimizationGoals").MEANINGFUL_CALL_ATTEMPT,
                        ),
                      )(e)
                    : e;
                },
                function (e) {
                  return (c(e, t), e);
                },
              )(e);
            });
          },
          o("AdsUEditorCampaignSetPageIdDataActionFlux").actionType,
        ),
      },
      m = d;
    l.default = m;
  },
  98,
);
