__d(
  "AdsFlexibleFormatFDOGatingUtils",
  ["gkx", "justknobx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("justknobx")._("9113");
    }
    function s() {
      return r("justknobx")._("9114");
    }
    function u(e) {
      return e === !0 ? r("gkx")("27451") : r("gkx")("27452");
    }
    function c(e) {
      return e === !0 ? r("gkx")("22187") : r("gkx")("12123");
    }
    function d() {
      return r("gkx")("25532");
    }
    ((l.isBig6AgencyFDOEntryEnabled = e),
      (l.isSensitiveTierFDOEntryEnabled = s),
      (l.isFDOConsentBasedSourceLabelEnabled = u),
      (l.passGKForFDOSection = c),
      (l.isSASingleCollageFDOSectionRequired = d));
  },
  98,
);
