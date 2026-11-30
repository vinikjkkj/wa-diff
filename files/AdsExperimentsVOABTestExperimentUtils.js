__d(
  "AdsExperimentsVOABTestExperimentUtils",
  ["gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e === void 0 ? {} : e,
        n = t.disableLogging,
        o = n === void 0 ? !1 : n;
      if (o ? r("gkx")("17890") : r("gkx")("16890")) return !0;
      var a = o ? r("qex")._("1900") : r("qex")._("2052");
      return a === !0;
    }
    l.getIsInVOABTestGroup = e;
  },
  98,
);
