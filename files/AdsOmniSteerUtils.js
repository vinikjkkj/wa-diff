__d(
  "AdsOmniSteerUtils",
  ["invariant", "$InternalEnum", "gkx"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = n("$InternalEnum").Mirrored([
        "WEB_RELIANT",
        "BALANCED",
        "STORE_RELIANT",
      ]),
      u = n("$InternalEnum").Mirrored([
        "STEER_WEB",
        "STEER_BALANCED",
        "STEER_OFFLINE",
      ]);
    function c(e) {
      return !e;
    }
    function d() {
      return r("gkx")("25917")
        ? e.STORE_RELIANT
        : r("gkx")("25918")
          ? e.WEB_RELIANT
          : e.BALANCED;
    }
    function m() {
      return r("gkx")("25967");
    }
    function p() {
      return m() ? u.STEER_WEB : u.STEER_BALANCED;
    }
    var _ = new Map([
      [e.WEB_RELIANT, { offline: 100, web: 90 }],
      [e.BALANCED, { offline: 100, web: 90 }],
      [e.STORE_RELIANT, { offline: 100, web: 90 }],
    ]);
    function f(e, t) {
      if (e === u.STEER_BALANCED)
        return { adjustment_sign: "INCREASE", adjustment_weight: 0 };
      var n = _.get(t);
      return (
        n != null || s(0, 179473),
        e === u.STEER_OFFLINE
          ? { adjustment_sign: "INCREASE", adjustment_weight: n.offline }
          : { adjustment_sign: "DECREASE", adjustment_weight: n.web }
      );
    }
    var g = new Map([
      [u.STEER_WEB, { max: 90, min: 1 }],
      [u.STEER_OFFLINE, { max: 100, min: 1 }],
    ]);
    function h(e) {
      var t;
      return (t = g.get(e)) != null ? t : null;
    }
    function y(e, t) {
      return t == null || t === 0
        ? u.STEER_BALANCED
        : e === "DECREASE"
          ? u.STEER_WEB
          : u.STEER_OFFLINE;
    }
    ((l.OmniCohort = e),
      (l.OmniSteer = u),
      (l.shouldShowOmniSteerDropdown = c),
      (l.getOmniAdvertiserCohort = d),
      (l.getDefaultSteer = p),
      (l.getOmniSteerAdjustment = f),
      (l.getOmniSteerWeightRange = h),
      (l.getOmniSteerFromRule = y));
  },
  98,
);
