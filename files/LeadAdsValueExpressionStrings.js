__d(
  "LeadAdsValueExpressionStrings",
  ["fbt", "AdCampaignDestination", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ "");
    function f(e) {
      switch (e) {
        case r("AdCampaignDestination").WEBSITE:
          return s._(/*BTDS*/ "");
        case r("AdCampaignDestination").PHONE_CALL:
          return s._(/*BTDS*/ "");
        default: {
          var t = new Error("Unsupported destination type");
          throw (t.stack, t);
        }
      }
    }
    var g = function () {
        return s._(/*BTDS*/ "");
      },
      h = function () {
        return s._(/*BTDS*/ "");
      },
      y = function () {
        return s._(/*BTDS*/ "", [
          s._implicitParam(
            "=m2",
            u.jsx("strong", { children: s._(/*BTDS*/ "") }),
          ),
          s._implicitParam(
            "=m5",
            u.jsx("strong", { children: s._(/*BTDS*/ "") }),
          ),
        ]);
      },
      C = s._(/*BTDS*/ ""),
      b = s._(/*BTDS*/ ""),
      v = s._(/*BTDS*/ "");
    ((l.VALUE_EXPRESSION_VALUE_RULES_TITLE = c),
      (l.VALUE_EXPRESSION_VALUE_RULES_HEADER_TOOLTIP = d),
      (l.VALUE_EXPRESSION_HEADER_DESCRIPTION = m),
      (l.INCREASE_VALUE = p),
      (l.DECREASE_VALUE = _),
      (l.getValueAdjustmentRowHeading = f),
      (l.getSameWeightOptionLabel = g),
      (l.getDifferentWeightOptionLabel = h),
      (l.getEligibleAdjustmentWeightRangeNotice = y),
      (l.MIN_ADJUSTMENT_WEIGHT_AUTO_CORRECTION_MSG = C),
      (l.MAX_INCREASE_ADJUSTMENT_WEIGHT_AUTO_CORRECTION_MSG = b),
      (l.MAX_DECREASE_ADJUSTMENT_WEIGHT_AUTO_CORRECTION_MSG = v));
  },
  226,
);
