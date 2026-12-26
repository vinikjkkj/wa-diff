__d(
  "adsAdvantageAudienceUtilsUtils",
  ["AdsAdvantageAudienceUtils", "adsTargetingRelaxationRolloutSelectors"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return e.some(function (e) {
        return o(
          "AdsAdvantageAudienceUtils",
        ).isCampaignAdavantageAudienceEnabled(e, t(e.id));
      });
    }
    function s(e, t) {
      return (
        (!e ||
          o(
            "adsTargetingRelaxationRolloutSelectors",
          ).passesEnableAutomationForPharmaAdvertiser()) &&
        t
      );
    }
    ((l.containsAnyAdvantageAudienceCampaign = e),
      (l.passesAdvantageAudience = s));
  },
  98,
);
