__d(
  "isEligibleForMAIBANullStatePersonalization",
  ["MAIBASurfacesUtils", "gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e = o("MAIBASurfacesUtils").getCurrentAutoLoggingTool();
      return (
        e != null &&
        o("MAIBASurfacesUtils").ADS_MANAGER_SURFACES.has(e) &&
        e !== "Billing & Payments"
      );
    }
    function s() {
      var t;
      return !e() ||
        !o("MAIBASurfacesUtils").getIsAdsAIBetaM2AvailableOnCurrentSurface(
          "isEligibleForMAIBANullStatePersonalization",
          !1,
        )
        ? !1
        : r("gkx")("23501")
          ? !0
          : (t = r("qex")._("2578")) != null
            ? t
            : !1;
    }
    ((l.isOnAdsManagerForMAIBANullState = e),
      (l.isEligibleForMAIBANullStatePersonalizationWithoutExposure = s));
  },
  98,
);
