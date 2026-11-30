__d(
  "AdAccountBusinessConstraintsPerObjectivePlacementControlsGatingUtils",
  ["AdsPlacementsNSClosedBetaGatingUtils", "gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("gkx")("2936");
    }
    function s() {
      var e, t;
      return o(
        "AdsPlacementsNSClosedBetaGatingUtils",
      ).isAdAccountInNSClosedBetaCohort()
        ? (e = r("qex")._("314")) != null
          ? e
          : !1
        : (t = r("qex")._("2613")) != null
          ? t
          : !1;
    }
    function u() {
      return e() && s();
    }
    function c() {
      var e, t;
      return o(
        "AdsPlacementsNSClosedBetaGatingUtils",
      ).isAdAccountInNSClosedBetaCohort()
        ? (e = r("qex")._("273")) != null
          ? e
          : !1
        : (t = r("qex")._("323")) != null
          ? t
          : !1;
    }
    function d() {
      return e() && c();
    }
    function m() {
      return r("gkx")("29162");
    }
    function p(e) {
      return e === !0 ? d() : u();
    }
    function _() {
      var e,
        t,
        n = r("gkx")("14932");
      return n
        ? o(
            "AdsPlacementsNSClosedBetaGatingUtils",
          ).isAdAccountInNSClosedBetaCohort()
          ? (e = r("qex")._("413")) != null
            ? e
            : !1
          : (t = r("qex")._("2705")) != null
            ? t
            : !1
        : !1;
    }
    ((l.isRolledBackFromPerObjectivePlacementControls = m),
      (l.isPerObjectivePlacementControlsEnabled = p),
      (l.isNewL4PlacementExclusionsEnabled = _));
  },
  98,
);
