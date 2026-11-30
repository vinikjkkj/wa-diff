__d(
  "AdsSmartDefaultIncrementalAttributionUtils",
  ["AdsIncrementalAttributionGKUtils", "URIInitDataUtil"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      return e != null && t() ? e === "INCREMENTAL_ATTRIBUTION" : n();
    }
    function s(t) {
      return o("URIInitDataUtil").getIsIncrementalAttributionEnabled()
        ? !0
        : e(
            t,
            o("AdsIncrementalAttributionGKUtils")
              .logL4AttributionModelDefaultGKExposure,
            function () {
              return (
                o("AdsIncrementalAttributionGKUtils").logIADefaultGKExposure(),
                o(
                  "AdsIncrementalAttributionGKUtils",
                ).isAccountInIADefaultGKWithoutLogging()
              );
            },
          );
    }
    function u(t) {
      return e(
        t,
        o("AdsIncrementalAttributionGKUtils")
          .isAccountInL4AttributionModelDefaultGKWithoutLogging,
        o("AdsIncrementalAttributionGKUtils")
          .isAccountInIADefaultGKWithoutLogging,
      );
    }
    ((l.shouldDefaultNewCampaignToIncrementalAttribution = s),
      (l.isAccountDefaultedToIncrementalAttributionWithoutLogging = u));
  },
  98,
);
