__d(
  "AdsAutoScaleMutationUtils",
  [
    "AdsCampaignGroupRecordAccessors",
    "AdsCampaignRecordAccessors",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return r("AdsCampaignRecordAccessors").auto_scale_config.get(e) == null
        ? e
        : r("AdsCampaignRecordAccessors").auto_scale_config.is_enabled.set(
            !1,
            e,
          );
    }
    function s(e) {
      return (e == null ? void 0 : e.is_enabled) === !0 ? e : null;
    }
    function u(e) {
      return r("AdsCampaignGroupRecordAccessors").auto_scale_config.get(e) ==
        null
        ? e
        : r("AdsCampaignGroupRecordAccessors").auto_scale_config.set(
            r("immutable").fromJS({ is_enabled: !1 }),
            e,
          );
    }
    ((l.disableCampaignAutoScale = e),
      (l.getEnabledAutoScaleConfig = s),
      (l.disableCampaignGroupAutoScale = u));
  },
  98,
);
