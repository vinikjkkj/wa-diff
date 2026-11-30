__d(
  "AdsBwICampaignGroupUtils",
  ["AdsAPIObjectives"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t;
      if (e == null) return !1;
      var n = (t = e.buy_with_integration_partner) != null ? t : "NONE";
      return (
        (e.objective === r("AdsAPIObjectives").OUTCOME_SALES ||
          e.objective === r("AdsAPIObjectives").LINK_CLICKS) &&
        n !== "NONE"
      );
    }
    l.isBwICampaignGroup = e;
  },
  98,
);
