__d(
  "shouldShowOmnichannelPromotedObjectTypeOptionSelectorUtils",
  ["AdsAPIObjectives", "isAccountEligibleForThreeCOL2AdEx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, a, i, l, s) {
      var u = n.length === 1,
        c =
          s === r("AdsAPIObjectives").OUTCOME_SALES ||
          s === r("AdsAPIObjectives").WEBSITE_CONVERSIONS;
      return (
        (!l && !a && i && (e || ((u || c) && t))) ||
        (u &&
          o(
            "isAccountEligibleForThreeCOL2AdEx",
          ).isAccountEligibleForThreeCOL2AdEx(
            s != null ? s : r("AdsAPIObjectives").NONE,
          ))
      );
    }
    l.shouldShowOmnichannelPromotedObjectTypeOption = e;
  },
  98,
);
