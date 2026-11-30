__d(
  "AdsUEditorCampaignSelectIGProfileAndFBPagePromotedObjectTypeReducerPlugin",
  [
    "AdsAPICampaignRecordUtils",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsCampaignRecordAccessors",
    "AdsDataAtom",
    "AdsInstagramBrandedContentUtils",
    "AdsInstagramUserIdMigrationUtils",
    "AdsMutators",
    "AdsPageInstagramAccountStore_RELAY",
    "AdsPageUtils",
    "AdsPlacementReducerUtils",
    "AdsProfileVisitPageDefaultingUtils",
    "AdsProfileVisitSABRBudgetUtils",
    "AdsProfileVisitSABRCreationUtils",
    "AdsProfileVisitSABRDefaultedCampaignsProvider",
    "AdsProfileVisitSABRSetMarkerAction",
    "AdsPromotedObjectTypes",
    "AdsReachFrequencyGKUtils",
    "AdsUEditorCampaignMutators",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectIGProfileAndFBPagePromotedObjectTypeDataActionFlux",
    "AdsUEditorCampaignSelectors",
    "AdsUEditorCampaignSetPageIdDataAction",
    "AdsUEditorPageSelector",
    "AdsUnifiedProfileVisitUtils",
    "adsUEditorAccountSelector",
    "first",
    "isUPVL2InstagramPickerEnabled",
    "nullthrows",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = o("AdsUEditorCampaignSelectors").adObjectsList.mapTransform(
        function (e) {
          var t = e.campaignGroup;
          return t;
        },
      ),
      u = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {
            campaignGroupsByCampaignID: s,
            account: r("adsUEditorAccountSelector"),
            eligibilityInformation: o("AdsUEditorCampaignSelectors")
              .eligibilityInformationSelector,
            getPageInstagramAccount: r(
              "AdsPageInstagramAccountStore_RELAY",
            ).fluxGetSelector(),
            pagesMapLO: o("AdsUEditorPageSelector").pagesMapSelector,
          },
          function (t, n, a) {
            var l,
              s = n.adgroupIDs,
              u = n.adgroups,
              c = n.campaignIDs,
              d = n.hostID,
              m = n.instagramAccountLoadObject,
              p = a.account,
              _ = a.campaignGroupsByCampaignID,
              f = a.eligibilityInformation,
              g = a.getPageInstagramAccount,
              h = a.pagesMapLO,
              y = babelHelpers.extends({}, f, {
                promotedObjectType: r("AdsPromotedObjectTypes")
                  .IG_PROFILE_AND_FB_PAGE,
              }),
              C = (l = u.getValue()) != null ? l : [],
              b = r("first")(C.filter(Boolean)),
              v = o("AdsPageUtils").getPageID(b),
              S = h == null ? void 0 : h.getValue(),
              R = new Map(),
              L = r("AdsProfileVisitSABRDefaultedCampaignsProvider")(),
              E = o("AdsMutators").mutateEach(t, c, function (e, t) {
                var n = e,
                  a = r("nullthrows")(_.get(t)),
                  l = a.objective,
                  u = r(
                    "AdsCampaignRecordAccessors",
                  ).promoted_object.page_id.get(e),
                  f = u != null ? u : v,
                  C =
                    f != null
                      ? o(
                          "AdsProfileVisitPageDefaultingUtils",
                        ).maybeSwapToIGLinkedPage(f, h, g)
                      : f,
                  b = C != null && S != null ? S[C] : null,
                  E =
                    (b == null
                      ? void 0
                      : b.is_instagram_account_backed_page) === !0,
                  k = o(
                    "AdsUnifiedProfileVisitUtils",
                  ).getDefaultSelectedDestination(m, E),
                  I =
                    l === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT &&
                    (o(
                      "AdsReachFrequencyGKUtils",
                    ).isAccountEligibleForProfileAndPageEngagement() ||
                      o(
                        "AdsUnifiedProfileVisitUtils",
                      ).isUPVProfileAndPageEngagementEnabledForIGLogin(p));
                n = o("AdsMutators").chain(
                  r("AdsCampaignRecordAccessors").promoted_object.delete,
                  r("AdsCampaignRecordAccessors").targeting.user_os.delete,
                  r("AdsCampaignRecordAccessors").targeting.user_device.delete,
                  r("AdsCampaignRecordAccessors").targeting
                    .is_whatsapp_destination_ad.delete,
                  r("AdsCampaignRecordAccessors").targeting.app_install_state
                    .delete,
                  r("AdsCampaignRecordAccessors").destination_type.set(k),
                  r("AdsCampaignRecordAccessors").optimization_goal.set(
                    I
                      ? r("AdsAPIOptimizationGoals").PROFILE_AND_PAGE_ENGAGEMENT
                      : r("AdsAPIOptimizationGoals").PROFILE_VISIT,
                  ),
                  r(
                    "AdsCampaignRecordAccessors",
                  ).is_dynamic_creative_optimization.set(!1),
                  r("AdsCampaignRecordAccessors").is_dynamic_creative.set(!1),
                )(n);
                var T = o("AdsAPICampaignRecordUtils").getPromotedObjectType(
                  l,
                  n,
                );
                if (
                  C != null &&
                  ((n = r(
                    "AdsCampaignRecordAccessors",
                  ).promoted_object.page_id.set(C, n)),
                  r("isUPVL2InstagramPickerEnabled")())
                ) {
                  var D = o(
                    "AdsInstagramUserIdMigrationUtils",
                  ).convertIGIDV2FromStrongTypeToString(
                    o(
                      "AdsInstagramBrandedContentUtils",
                    ).getInstagramUserIDFromPage(C, g),
                  );
                  D != null &&
                    (n = r(
                      "AdsCampaignRecordAccessors",
                    ).promoted_object.instagram_actor_id.set(D, n));
                }
                (C != null &&
                  C !== f &&
                  r("setTimeout")(function () {
                    r("AdsUEditorCampaignSetPageIdDataAction").dispatch(
                      { adgroupIDs: s, campaignIDs: c, hostID: d, pageID: C },
                      {
                        line: "247",
                        module:
                          "AdsUEditorCampaignSelectIGProfileAndFBPagePromotedObjectTypeReducerPlugin.js",
                        moduleID: i.id,
                      },
                    );
                  }, 0),
                  (n = o(
                    "AdsUEditorCampaignMutators",
                  ).updateConversionWindowLength(n, l, T)),
                  (n = o("AdsPlacementReducerUtils").resetPlacement(n, y)));
                var x = L.get(t);
                if (
                  n.daily_budget != null &&
                  (x == null ? void 0 : x.userEdited) !== !0 &&
                  o(
                    "AdsProfileVisitSABRCreationUtils",
                  ).getIsProfileVisitSABREnabled(
                    p.account_id,
                    l,
                    T,
                    !0,
                    "AdsUEditorCampaignSelectIGProfileAndFBPagePromotedObjectTypeReducerPlugin",
                  )
                ) {
                  var $ = n.daily_budget;
                  n = o(
                    "AdsProfileVisitSABRBudgetUtils",
                  ).setDefaultBudgetForCampaign(p, n, l, T);
                  var P = n.daily_budget;
                  P != null &&
                    P !== $ &&
                    !L.has(t) &&
                    R.set(t, { prior: $, sabrSet: P });
                }
                return n;
              });
            if (R.size > 0) {
              var k = Array.from(R.keys()),
                I = k.map(function (e) {
                  return r("nullthrows")(R.get(e));
                });
              (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(
                function () {
                  r("AdsProfileVisitSABRSetMarkerAction").dispatch(
                    { campaignIDs: k, markers: I, marked: !0 },
                    {
                      line: "322",
                      module:
                        "AdsUEditorCampaignSelectIGProfileAndFBPagePromotedObjectTypeReducerPlugin.js",
                      moduleID: i.id,
                    },
                  );
                },
              );
            }
            return E;
          },
          r(
            "AdsUEditorCampaignSelectIGProfileAndFBPagePromotedObjectTypeDataActionFlux",
          ).actionType,
        ),
      },
      c = u;
    l.default = c;
  },
  98,
);
