__d(
  "AudienceLabelsGKUtils",
  ["gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("gkx")("11004");
    }
    function s() {
      return r("gkx")("25365");
    }
    function u() {
      return r("gkx")("17027");
    }
    function c() {
      return r("qex")._("1589") === !0;
    }
    function d() {
      return r("gkx")("1420") || c();
    }
    function m() {
      return s() ? r("gkx")("9270") || c() : !1;
    }
    function p() {
      return r("gkx")("255") || c();
    }
    function _() {
      return r("gkx")("19004");
    }
    ((l.isAudienceLabelsTaxonomyExpansionGKEnabled = e),
      (l.isAudienceLabelsAdoptionGKEnabled = s),
      (l.isAudienceLabelsActionableInsightsGKEnabled = u),
      (l.isNCALabelsExclusionQEEnabled = c),
      (l.isL2CustomAudienceLabelingGKEnabled = d),
      (l.isL2CustomAudienceLabelSelectionGKEnabled = m),
      (l.isLabelingConfirmationModalCLSGKEnabled = p),
      (l.isAudienceLabelsVARBetaGKEnabled = _));
  },
  98,
);
