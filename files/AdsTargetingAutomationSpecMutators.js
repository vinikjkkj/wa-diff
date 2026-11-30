__d(
  "AdsTargetingAutomationSpecMutators",
  ["AdsCampaignRecordAccessors", "AdsMutators"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = function (t) {
        var e = r("AdsCampaignRecordAccessors").targeting_as_signal.get(t);
        return e == null
          ? t
          : e === 3
            ? r("AdsCampaignRecordAccessors").targeting_as_signal.set(2, t)
            : e === 1
              ? r("AdsCampaignRecordAccessors").targeting_as_signal.delete(t)
              : t;
      },
      s = function (n) {
        var t;
        return o("AdsMutators").chain(
          (t = r(
            "AdsCampaignRecordAccessors",
          )).targeting.targeting_automation.individual_setting.age.set(0),
          t.targeting.targeting_automation.individual_setting.gender.set(0),
          t.targeting.targeting_automation.individual_setting.detailed_targeting.set(
            0,
          ),
          t.targeting.targeting_optimization.set("none"),
          e,
        )(n);
      };
    function u(e) {
      var t,
        n = e,
        o = (t = n.targeting) == null ? void 0 : t.age_range;
      if (o != null) {
        var a, i, l;
        if (
          ((a = n.targeting) == null ? void 0 : a.age_min) != null &&
          ((i = n.targeting) == null ? void 0 : i.age_min) < o.first()
        ) {
          var s;
          n =
            (s = r("AdsCampaignRecordAccessors").targeting) == null
              ? void 0
              : s.age_min.set(o.first(), n);
        }
        return (
          (n =
            (l = r("AdsCampaignRecordAccessors").targeting) == null
              ? void 0
              : l.age_max.set(o.last(), n)),
          r("AdsCampaignRecordAccessors").targeting.age_range.delete(n)
        );
      }
      return n;
    }
    ((l.applyDisabledTargetingAutomationIndividualSettingForUpperFunnel = s),
      (l.turnAgeRangeIntoAgeMinMax = u));
  },
  98,
);
