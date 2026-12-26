__d(
  "AdsMgmtCustomLabelsGatingUtils",
  ["gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = { withAI: null, withoutAI: null };
    function s() {
      return !r("gkx")("21669") || r("gkx")("16311")
        ? e
        : { withAI: r("qex")._("4104"), withoutAI: r("qex")._("4148") };
    }
    function u() {
      return !r("gkx")("6661") || r("gkx")("15717")
        ? e
        : { withAI: r("qex")._("4212"), withoutAI: r("qex")._("4239") };
    }
    function c(e) {
      var t = e.withAI,
        n = e.withoutAI;
      return t === !0 || n === !0;
    }
    function d() {
      return c(s());
    }
    function m() {
      return c(u());
    }
    function p() {
      var e = u(),
        t = e.withAI,
        n = e.withoutAI;
      return t != null || n != null;
    }
    function _() {
      return s().withAI === !0;
    }
    ((l.getIsAccountInCustomLabels = d),
      (l.getIsAccountInCustomLabelsWithoutExposure = m),
      (l.getIsAccountEnrolledInCustomLabelsLaunchWithoutExposure = p),
      (l.getIsCustomLabelsAIEnabled = _));
  },
  98,
);
