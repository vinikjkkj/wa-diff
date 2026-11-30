__d(
  "AdsUEditorCampaignResetTargetingAutomationIndividualSettingReducerPlugin",
  [
    "AdsMutators",
    "AdsPersonaFidelityAudienceDefaults",
    "AdsTargetingPGDIndividualSettingUtils",
    "AdsUEditorCampaignGroupAdObjectsUtils",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignResetTargetingAutomationIndividualSettingActionFlux",
    "AdsUEditorCampaignSelectors",
    "adsUEditorAccountSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {
            account: r("adsUEditorAccountSelector"),
            campaignIDToRegulatedCategoriesMap: o(
              "AdsUEditorCampaignSelectors",
            ).adObjectsList.mapTransform(
              o("AdsUEditorCampaignGroupAdObjectsUtils").getRegulatedCategories,
            ),
            campaignIDToObjectivesMap: o(
              "AdsUEditorCampaignSelectors",
            ).adObjectsList.mapTransform(
              o("AdsUEditorCampaignGroupAdObjectsUtils").getObjective,
            ),
          },
          function (e, t, n) {
            var r = n.account,
              a = n.campaignIDToObjectivesMap,
              i = n.campaignIDToRegulatedCategoriesMap;
            return o("AdsMutators").mutateEach(e, t.campaignIDs, function (e) {
              var n,
                l = (n = i.get(e.id)) == null ? void 0 : n.toArray(),
                s =
                  t.isAutomaticDefault === !0
                    ? o(
                        "AdsPersonaFidelityAudienceDefaults",
                      ).defaultPersonaFidelityAudience(e, l)
                    : e;
              return o(
                "AdsTargetingPGDIndividualSettingUtils",
              ).maybeApplyTargetingAutomationIndividualSetting(
                r,
                s,
                a.get(e.id),
                l,
              );
            });
          },
          r(
            "AdsUEditorCampaignResetTargetingAutomationIndividualSettingActionFlux",
          ).actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
