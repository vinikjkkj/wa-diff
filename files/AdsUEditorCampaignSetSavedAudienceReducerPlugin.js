__d(
  "AdsUEditorCampaignSetSavedAudienceReducerPlugin",
  [
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPIObjectives",
    "AdsAdvantageAudienceReducerUtils",
    "AdsAdvantageAudienceUtils",
    "AdsCampaignRecordAccessors",
    "AdsMutators",
    "AdsPersonaFidelityExperiment",
    "AdsPlacementTargetingFields",
    "AdsTargetingPGDIndividualSettingUtils",
    "AdsUEditorCampaignGroupAdObjectsUtils",
    "AdsUEditorCampaignGroupBulkSelectors",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectors",
    "AdsUEditorCampaignSetSavedAudienceActionFlux",
    "AdsUEditorCampaignSetSavedAudienceReducerUtils",
    "AdsUEditorHostIDs",
    "adsDSABeneficiaryAndPayorAutofillValuesSelector",
    "adsTargetingFlatPageSetIDsSelector",
    "adsUEditorAccountSelector",
    "adsUEditorCampaignTargetingAudienceDefaultSpecSelector",
    "adsUEditorCampaignTargetingDefaultMinAgeSelector",
    "adsUEditorProductAudienceBulkTargetingTypeIsRetargetingSelector",
    "maybeUpdateCampaignDSASpec",
    "maybeUpdateCampaignRegulationsSpec",
    "whitelistObjectKeys",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = function (t, n, r) {
        var e,
          a =
            !o(
              "AdsAdvantageAudienceUtils",
            ).isAdvantageAudienceEnabledInTargetSpec(n.targetingSpec) &&
            (n.savedAudienceID != null ||
              (n.enableAdvantageAudience !== !0 &&
                n.enableTargetingRelaxation !== !0 &&
                n.resetTargetingRelaxation !== !0 &&
                ((e = t.targeting) == null ||
                (e = e.targeting_automation) == null
                  ? void 0
                  : e.advantage_audience) === 0)) &&
            o("AdsPersonaFidelityExperiment").isPersonaFidelityTreatment(
              t.optimization_goal,
              r,
              !0,
            );
        return {
          shouldApplySavedAudienceDirectly: a,
          targetingAction: a
            ? babelHelpers.extends({}, n, {
                resetTargetingRelaxation: !1,
                enableTargetingRelaxation: !1,
                enableAdvantageAudience: !1,
                initAgeRange: !1,
                initAutomationIndividualSettings: !1,
              })
            : n,
        };
      },
      s = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {
            bulkPromotedPageID: o(
              "AdsUEditorCampaignGroupBulkSelectors",
            ).selectorByCampaignGroupFn(
              o("AdsAPICampaignGroupRecordUtils").getPromotedObjectPageID,
            ),
            flatPageSetIDsLoadObject: r("adsTargetingFlatPageSetIDsSelector"),
            objectiveMap: o(
              "AdsUEditorCampaignSelectors",
            ).adObjectsList.mapTransform(
              o("AdsUEditorCampaignGroupAdObjectsUtils").getObjective,
            ),
            regulatedCategoriesMap: o(
              "AdsUEditorCampaignSelectors",
            ).adObjectsList.mapTransform(
              o("AdsUEditorCampaignGroupAdObjectsUtils").getRegulatedCategories,
            ),
            adAccount: r("adsUEditorAccountSelector"),
            autofillValues: o("adsDSABeneficiaryAndPayorAutofillValuesSelector")
              .adsDSABeneficiaryAndPayorAutofillValuesSelector,
            defaultMinAge: r(
              "adsUEditorCampaignTargetingDefaultMinAgeSelector",
            ),
            defaultTargetingSpec: r(
              "adsUEditorCampaignTargetingAudienceDefaultSpecSelector",
            ),
            targetingTypeIsRetargeting: r(
              "adsUEditorProductAudienceBulkTargetingTypeIsRetargetingSelector",
            ),
          },
          function (t, n, a) {
            var i = a.adAccount,
              l = a.autofillValues,
              s = a.bulkPromotedPageID,
              u = a.defaultMinAge,
              c = a.defaultTargetingSpec,
              d = a.flatPageSetIDsLoadObject,
              m = a.objectiveMap,
              p = a.regulatedCategoriesMap,
              _ = a.targetingTypeIsRetargeting;
            return o("AdsMutators").mutateEach(
              t,
              n.campaignIDs,
              function (t, a) {
                var i,
                  f = m.get(a, r("AdsAPIObjectives").NONE),
                  g = e(t, n, (i = p.get(a)) == null ? void 0 : i.toArray()),
                  h = g.shouldApplySavedAudienceDirectly,
                  y = g.targetingAction,
                  C = t.targeting || {};
                return o("AdsMutators").chain(
                  r("AdsCampaignRecordAccessors").saved_audience_id.set(
                    n.savedAudienceID,
                  ),
                  r("AdsCampaignRecordAccessors").saved_audience.id.set(
                    n.savedAudienceID,
                  ),
                  r("AdsCampaignRecordAccessors").saved_audience.name.set(
                    n.savedAudienceName,
                  ),
                  function (e) {
                    return o(
                      "AdsUEditorCampaignSetSavedAudienceReducerUtils",
                    ).campaignSetTargeting({
                      campaign: e,
                      objective: f,
                      oldTargetingSpec: C,
                      newTargetingSpec: n.targetingSpec,
                      savedAudienceID: n.savedAudienceID,
                    });
                  },
                  function (e) {
                    return h
                      ? r(
                          "AdsCampaignRecordAccessors",
                        ).targeting.targeting_automation.advantage_audience.set(
                          0,
                          e,
                        )
                      : e;
                  },
                  function (e) {
                    if (y.resetTargetingRelaxation === !0)
                      switch (n.targetingRelaxationType) {
                        case "lookalike":
                          return r(
                            "AdsCampaignRecordAccessors",
                          ).targeting.targeting_relaxation_types.delete(e);
                        case "detailed_targeting":
                          return r(
                            "AdsCampaignRecordAccessors",
                          ).targeting.targeting_optimization.delete(e);
                        default:
                          return e;
                      }
                    else return e;
                  },
                  function (e) {
                    return y.enableTargetingRelaxation === !0
                      ? r(
                          "AdsCampaignRecordAccessors",
                        ).targeting.targeting_optimization.set(
                          "expansion_all",
                          e,
                        )
                      : e;
                  },
                  function (e) {
                    return y.enableAdvantageAudience === !0
                      ? o(
                          "AdsAdvantageAudienceReducerUtils",
                        ).setTargetingAutomationFlag(e, 1)
                      : e;
                  },
                  function (e) {
                    return y.initAgeRange === !0
                      ? o(
                          "AdsAdvantageAudienceReducerUtils",
                        ).turnAgeMinMaxIntoAgeRange(e, u, c)
                      : y.enableAdvantageAudience === !0
                        ? o(
                            "AdsAdvantageAudienceReducerUtils",
                          ).resetAgeMinAndAgeMax(e, u, c)
                        : e;
                  },
                  function (e) {
                    return o(
                      "AdsAdvantageAudienceReducerUtils",
                    ).maybeRemoveRetargetingOptions(
                      e,
                      o(
                        "AdsAdvantageAudienceUtils",
                      ).isAdvantageAudienceEnabledInTargetSpec(n.targetingSpec)
                        ? 1
                        : 0,
                      _,
                    );
                  },
                  function (e) {
                    return y.initAutomationIndividualSettings === !0
                      ? o(
                          "AdsTargetingPGDIndividualSettingUtils",
                        ).applyDefaultTargetingAutomationIndividualSetting(e)
                      : e;
                  },
                  function (e) {
                    return n.hostID === r("AdsUEditorHostIDs").CREATION
                      ? e
                      : r("AdsCampaignRecordAccessors").placement.set(
                          r("whitelistObjectKeys")(
                            C,
                            r("AdsPlacementTargetingFields"),
                          ),
                          e,
                        );
                  },
                  function (e) {
                    var t,
                      a,
                      i,
                      u,
                      c = o(
                        "AdsUEditorCampaignSetSavedAudienceReducerUtils",
                      ).setFlatPageSetIfRequired(
                        e,
                        s,
                        d,
                        ((t = n.targetingSpec) == null
                          ? void 0
                          : t.geo_locations) != null,
                      );
                    return (
                      (c = r("maybeUpdateCampaignDSASpec")(c, {
                        defaultDSABeneficiary: l.beneficiary,
                        defaultDSAPayor: l.payor,
                        locationApiSpec:
                          (a = c.targeting) == null ||
                          (a = a.geo_locations) == null
                            ? void 0
                            : a.toJS(),
                      })),
                      (c = r("maybeUpdateCampaignRegulationsSpec")(c, {
                        excludedLocations:
                          (i = c.targeting) == null ||
                          (i = i.excluded_geo_locations) == null
                            ? void 0
                            : i.toJS(),
                        includedLocations:
                          (u = c.targeting) == null ||
                          (u = u.geo_locations) == null
                            ? void 0
                            : u.toJS(),
                      })),
                      c
                    );
                  },
                )(t);
              },
            );
          },
          o("AdsUEditorCampaignSetSavedAudienceActionFlux").actionType,
        ),
      },
      u = s;
    l.default = u;
  },
  98,
);
