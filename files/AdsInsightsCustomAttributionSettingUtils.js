__d(
  "AdsInsightsCustomAttributionSettingUtils",
  ["fbt", "observeRuntimeType"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = ["1d_passback", "7d_passback", "28d_passback", "custom"];
    function u(t) {
      return e.includes(t);
    }
    function c(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsCustomAttributionSettingUtils.getCustomAttributionSettingLabel.attributionSetting",
        ),
        r("observeRuntimeType")(
          e === "1d_passback"
            ? s._(/*BTDS*/ "")
            : e === "7d_passback"
              ? s._(/*BTDS*/ "")
              : e === "28d_passback" || e === "custom"
                ? s._(/*BTDS*/ "")
                : null,
          "AdsInsightsCustomAttributionSettingUtils.getCustomAttributionSettingLabel.return",
        )
      );
    }
    ((l.isCustomAttributionSetting = u),
      (l.getCustomAttributionSettingLabel = c));
  },
  226,
);
