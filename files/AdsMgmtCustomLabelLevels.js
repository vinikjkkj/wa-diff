__d(
  "AdsMgmtCustomLabelLevels",
  [],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e === "ad_set" ? "ad_set" : "campaign";
    }
    function s(e) {
      return e === "CAMPAIGN_GROUP"
        ? "campaign"
        : e === "CAMPAIGN"
          ? "ad_set"
          : null;
    }
    function u(e) {
      return e === "ad_set" ? "CAMPAIGN" : "CAMPAIGN_GROUP";
    }
    ((l.adsMgmtGetCustomLabelLevel = e),
      (l.adsMgmtGetCustomLabelLevelFromAPI = s),
      (l.adsMgmtGetCustomLabelAPILevel = u));
  },
  98,
);
