__d(
  "isAPlusCDefaultingCatalogEnabled",
  [
    "AdsCatalogSelectorOptimisationUtils",
    "AdsPCAUnificationUtils",
    "AdsPCAUnifiedFormatEligibilityUtils",
    "gkx",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = !1;
    function s() {
      return e;
    }
    function u() {
      e = !1;
    }
    function c() {
      e = !0;
    }
    function d(e) {
      var t = e.silent;
      return t ? r("gkx")("10055") : r("gkx")("11301");
    }
    function m() {
      return r("gkx")("13853") || r("gkx")("231");
    }
    function p(e) {
      e === void 0 && (e = !1);
      var t = o(
        "AdsPCAUnifiedFormatEligibilityUtils",
      ).isGKEnabledForPCAUWS2ScaledAlphaForAllTestCells();
      return !t;
    }
    function _(e) {
      return (
        e === void 0 && (e = !1),
        r("justknobx")._("5717")
          ? !1
          : e
            ? r("gkx")("22627")
            : r("gkx")("22629")
      );
    }
    function f() {
      return (
        o("AdsPCAUnificationUtils").AdsIsPcaUnificationWs1GKEnabled() ||
        o("AdsPCAUnificationUtils").AdsIsPcaUnificationWs1BetaGKEnabled(!0) ||
        o(
          "AdsCatalogSelectorOptimisationUtils",
        ).isCatalogPreloadOptimisationEnabled() ||
        m() ||
        r("gkx")("27698") ||
        r("gkx")("27699")
      );
    }
    ((l.getIsAPlusCADefaultingL3CatalogExperimentExposed = s),
      (l.ResetAPlusCADefaultingL3CatalogExperimentExposed = u),
      (l.setAPlusCADefaultingL3CatalogExperimentExposed = c),
      (l.isAPlusCADefaultingL3CatalogEnabled = d),
      (l.isAPlusCADefaultingL1CatalogEnabled = p),
      (l.isAPlusCADefaultingL2CatalogEnabledForLeadGen = _),
      (l.isCreationDataPreloadingEnabled = f));
  },
  98,
);
