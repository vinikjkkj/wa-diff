__d(
  "getMAIBABoostAdsSummaryDeeplinkInstruction",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = /^\d+$/;
    function l(t) {
      return t == null || !e.test(t)
        ? "Refer to the Ads Summary page by name without a link."
        : "Include a link to the Ads Summary page using exactly this URL, unchanged: https://business.facebook.com/latest/ad_center/ads_summary?asset_id=" +
            t +
            ". Do not use any other URL for Ads Summary.";
    }
    i.default = l;
  },
  66,
);
