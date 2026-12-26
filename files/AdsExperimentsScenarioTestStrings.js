__d(
  "AdsExperimentsScenarioTestStrings",
  ["fbt", "AdsObjectUtils", "FBLogger"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = function (t) {
        switch (t) {
          case "CREATIVE_VARIABLE":
            return { label: s._(/*BTDS*/ "") };
          case "AUDIENCE_VARIABLE":
            return { label: s._(/*BTDS*/ "") };
          case "PLACEMENT_VARIABLE":
            return { label: s._(/*BTDS*/ "") };
          case "FREEFORM_DUPLICATE":
            return { label: s._(/*BTDS*/ "") };
          case "RECOMMENDED_SETTING_VARIABLE":
            return { label: s._(/*BTDS*/ "") };
          default:
            return (
              r("FBLogger")(
                "ads_experiments",
                "getScenarioTestTypeStrings",
              ).mustfix(
                "getScenarioTestTypeStrings called with an unsupported usecase %s",
                t,
              ),
              { label: "" }
            );
        }
      },
      u = s._(/*BTDS*/ ""),
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = function (t) {
        return s._(/*BTDS*/ "", [
          s._param(
            "ad object",
            r("AdsObjectUtils").getNameFromAdObjectLevelsType(t, 1),
          ),
        ]);
      },
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ "");
    ((l.getScenarioTestTypeStrings = e),
      (l.CONVERSION_LOCATION_LABEL = u),
      (l.SHOPS_ASSISTED_PURCHASES_LABEL = c),
      (l.DIRECT_WEBSITE_PURCHASES_LABEL = d),
      (l.SHOPS_ASSISTED_PURCHASES_CONVERSION_VALUE_LABEL = m),
      (l.DIRECT_WEBSITE_PURCHASES_CONVERSION_VALUE_LABEL = p),
      (l.getDuplicateButtonText = _),
      (l.TOOLTIP_FOR_DISABLED_CTA_TO_TAL_TEST_CREATION = f),
      (l.TOOLTIP_FOR_ENABLED_CTA_TO_TAL_TEST_CREATION = g));
  },
  226,
);
