__d(
  "AdsMgmtValueOptimizationQuickViewExperimentUtils",
  ["gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 2;
    function s() {
      return _() ? !0 : !!c();
    }
    function u() {
      return _() ? !0 : !!c();
    }
    function c() {
      return d() || r("gkx")("17783");
    }
    function d() {
      return r("gkx")("7139");
    }
    function m() {
      return _() ? !0 : p() ? u() : !1;
    }
    function p() {
      var e;
      return d() && r("gkx")("7154")
        ? !0
        : (e = r("qex")._("5429")) != null
          ? e
          : !1;
    }
    function _() {
      return r("gkx")("16836");
    }
    ((l.VO_QV_NUX_IMPRESSION_LIMIT = e),
      (l.getIsAccountInQuickViewsValueOptimized = s),
      (l.getIsAccountInQuickViewsValueOptimizedWithoutExposure = u),
      (l.getIsAccountInValueOptimizationSuggestedColumns = m));
  },
  98,
);
