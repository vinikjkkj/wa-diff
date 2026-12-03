__d(
  "AdsPersonaFidelityAudienceDefaults",
  [
    "AdsCampaignRecordAccessors",
    "AdsHECAdvantageAudienceUtils",
    "AdsMutators",
    "AdsPersonaFidelityExperiment",
    "AdsTargetAsSignal",
    "AdsTargetingAutomationSpecMutators",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var a;
      if (
        e.optimization_goal === n ||
        e.saved_audience_id != null ||
        ((a = e.saved_audience) == null ? void 0 : a.id) != null ||
        !o("AdsPersonaFidelityExperiment").isPersonaFidelityTreatment(
          e.optimization_goal,
          t,
          !0,
        )
      )
        return e;
      var i = s(e);
      return o(
        "AdsHECAdvantageAudienceUtils",
      ).isCampaignGroupRegulatedAndIneligibleForAutomationUnification(
        t == null ? void 0 : t.slice(),
      )
        ? r(
            "AdsCampaignRecordAccessors",
          ).targeting.targeting_automation.individual_setting.delete(i)
        : i;
    }
    function s(e) {
      return o("AdsMutators").chain(
        r(
          "AdsCampaignRecordAccessors",
        ).targeting.targeting_automation.advantage_audience.set(0),
        o("AdsTargetingAutomationSpecMutators")
          .applyDisabledTargetingAutomationIndividualSettingForUpperFunnel,
        function (e) {
          var t, n;
          return ((t = e.targeting) == null ? void 0 : t.age_min) == null &&
            ((n = e.targeting) == null ? void 0 : n.age_range) != null
            ? r("AdsCampaignRecordAccessors").targeting.age_min.set(
                e.targeting.age_range.first(),
                e,
              )
            : e;
        },
        o("AdsTargetingAutomationSpecMutators").turnAgeRangeIntoAgeMinMax,
      )(e);
    }
    function u(e) {
      var t = e.targeting,
        n = t == null ? void 0 : t.targeting_automation,
        o = n == null ? void 0 : n.individual_setting;
      return (n == null ? void 0 : n.advantage_audience) != null ||
        (o == null ? void 0 : o.age) != null ||
        (o == null ? void 0 : o.gender) != null ||
        (o == null ? void 0 : o.detailed_targeting) != null ||
        (o == null ? void 0 : o.custom_audience) != null ||
        (t == null ? void 0 : t.targeting_optimization) === "expansion_all" ||
        e.targeting_as_signal === r("AdsTargetAsSignal").DTAAS ||
        e.targeting_as_signal === r("AdsTargetAsSignal").DTAAS_AND_LALAAS
        ? e
        : s(e);
    }
    ((l.applyDisabledTargetingAutomationIndividualSettingForUpperFunnel = o(
      "AdsTargetingAutomationSpecMutators",
    ).applyDisabledTargetingAutomationIndividualSettingForUpperFunnel),
      (l.turnAgeRangeIntoAgeMinMax = o(
        "AdsTargetingAutomationSpecMutators",
      ).turnAgeRangeIntoAgeMinMax),
      (l.defaultPersonaFidelityAudience = e),
      (l.initializePersonaFidelityAudience = u));
  },
  98,
);
