__d(
  "AdsUEditorLiveVideoAdUpdateCampaignConfigReducerPlugin",
  [
    "AdCampaignDestination",
    "AdsAPICampaignGroupRecordUtils",
    "AdsCampaignDraftFragmentStore",
    "AdsCampaignOptimizationPluginResolver",
    "AdsLiveVideoAdCampaignAutomationMutators",
    "AdsLiveVideoAdCampaignConfigMutators",
    "AdsLiveVideoAdUtils",
    "AdsMutators",
    "AdsOptimizationMutationUtils",
    "AdsPromotedObjectTypes",
    "AdsUEditorCampaignGroupSelectors",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectors",
    "AdsUEditorHostIDs",
    "AdsUEditorLiveVideoAdUpdateCampaignConfigActionFlux",
    "adsUEditorAccountSelector",
    "adsUEditorCampaignBudgetPluginSelector",
    "adsUEditorCampaignIGLiveVideoSelector",
    "gkx",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {
            account: r("adsUEditorAccountSelector"),
            campaignGroupsByCampaignID: o(
              "AdsUEditorCampaignSelectors",
            ).adObjectsList.mapTransform(function (e) {
              var t = e.campaignGroup;
              return t;
            }),
            isIGLiveVideoAd: r("adsUEditorCampaignIGLiveVideoSelector"),
            budgetPlugin: r("adsUEditorCampaignBudgetPluginSelector"),
            isCBOEnabled: o(
              "AdsUEditorCampaignGroupSelectors",
            ).campaignGroups.everyPlainObject(
              o("AdsAPICampaignGroupRecordUtils").hasBudget,
            ),
          },
          function (e, t, n) {
            var a = n.account,
              i = n.budgetPlugin,
              l = n.campaignGroupsByCampaignID,
              s = n.isCBOEnabled,
              u = n.isIGLiveVideoAd;
            return (t.liveCadence != null && !r("gkx")("23552")) ||
              ((t.liveCadence != null || t.declaredLiveHours !== void 0) &&
                t.hostID !== r("AdsUEditorHostIDs").CREATION &&
                t.campaignIDs.some(function (e) {
                  return !r("AdsCampaignDraftFragmentStore").isNew(e);
                }))
              ? e
              : o("AdsMutators").mutateEach(e, t.campaignIDs, function (e, n) {
                  var c;
                  if (t.liveCadence != null || t.declaredLiveHours !== void 0) {
                    var d,
                      m = l.get(n),
                      p =
                        m == null || (d = m.promoted_object) == null
                          ? void 0
                          : d.live_video_destination;
                    return p !== "FACEBOOK" && p !== "INSTAGRAM"
                      ? e
                      : o(
                          "AdsLiveVideoAdCampaignAutomationMutators",
                        ).updateLiveVideoCampaignAutomationConfig({
                          account: a,
                          campaign: e,
                          declaredLiveHours: t.declaredLiveHours,
                          isIGLiveVideoAd: p === "INSTAGRAM",
                          liveCadence: t.liveCadence,
                        });
                  }
                  var _ =
                      t.updateAction ===
                        o("AdsLiveVideoAdUtils").LiveVideoAdConfigUpdateAction
                          .OPT_IN && t.isTransitionToFB === !0,
                    f =
                      _ &&
                      e.destination_type ===
                        r("AdCampaignDestination").INSTAGRAM_LIVE &&
                      o(
                        "AdsLiveVideoAdCampaignConfigMutators",
                      ).getLiveVideoAdCadence(e) === "MULTIPLE_LIVES" &&
                      (t.hostID === r("AdsUEditorHostIDs").CREATION ||
                        r("AdsCampaignDraftFragmentStore").isNew(n)) &&
                      r("gkx")("23552"),
                    g = o("AdsLiveVideoAdUtils").updateLiveVideoCampaignConfig({
                      account: a,
                      campaign: e,
                      facebookAdgroupIDs:
                        (c = t.facebookAdgroupIDsByCampaign) == null
                          ? void 0
                          : c.get(n),
                      hostID: t.hostID,
                      isTransitionToFB: t.isTransitionToFB,
                      liveVideoAdType: t.liveVideoAdType,
                      restoreWebsiteForInstagramMultipleLives: f,
                      updateAction: t.updateAction,
                      isIGLiveVideoAd: u,
                      budgetPlugin: i,
                      isCBOEnabled: s,
                    }),
                    h =
                      f ||
                      (_ &&
                        e.destination_type ===
                          r("AdCampaignDestination")
                            .FACEBOOK_AND_INSTAGRAM_LIVE);
                  if (!h) return g;
                  var y = r("nullthrows")(l.get(n)),
                    C = y.objective,
                    b = r("AdsPromotedObjectTypes").PIXEL,
                    v = r("AdsCampaignOptimizationPluginResolver").resolve({
                      objective: C,
                      promotedObjectType: b,
                      destinationType: r("AdCampaignDestination").WEBSITE,
                    }),
                    S =
                      v.getSupportedOptimizationGoals == null
                        ? void 0
                        : v.getSupportedOptimizationGoals({
                            account: a,
                            objective: C,
                            promotedObjectType: b,
                            destinationType: r("AdCampaignDestination").WEBSITE,
                          });
                  return S != null && S.includes(g.optimization_goal)
                    ? g
                    : o(
                        "AdsOptimizationMutationUtils",
                      ).resetOptimizationRelatedFields(
                        a,
                        g,
                        v,
                        C,
                        {
                          account: a,
                          campaign: g,
                          campaignGroup: y,
                          hasBackingApplication: !1,
                          promotedObjectType: b,
                        },
                        b,
                      );
                });
          },
          r("AdsUEditorLiveVideoAdUpdateCampaignConfigActionFlux").actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
