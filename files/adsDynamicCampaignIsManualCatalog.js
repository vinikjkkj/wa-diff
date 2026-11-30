__d(
  "adsDynamicCampaignIsManualCatalog",
  ["AdsApplicationIDs"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t;
      return (
        e.name.toLowerCase() === "Manually Added Products".toLowerCase() &&
        ((t = e.source_app) == null ? void 0 : t.id) ===
          r("AdsApplicationIDs").ADS_POWER_EDITOR
      );
    }
    l.default = e;
  },
  98,
);
