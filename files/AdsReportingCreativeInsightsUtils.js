__d(
  "AdsReportingCreativeInsightsUtils",
  ["gkx", "justknobx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "video_hook_rate:video_view",
      s = "video_hold_rate:video_view";
    function u() {
      return r("gkx")("14335");
    }
    function c() {
      return u();
    }
    function d() {
      return r("gkx")("5348") ? !0 : r("qex")._("4722") === !0;
    }
    function m() {
      return r("gkx")("5348") ? !0 : r("qex")._("1993") === !0;
    }
    function p() {
      return r("gkx")("5348") ? !0 : r("qex")._("4130") === !0;
    }
    function _(t) {
      return t === e || t === s;
    }
    function f() {
      return r("gkx")("5348") ? !0 : r("qex")._("4804") === !0;
    }
    function g() {
      return r("gkx")("5348") ? !0 : r("qex")._("4763") === !0;
    }
    function h(e) {
      return y();
    }
    function y() {
      return r("gkx")("11835") || r("justknobx")._("4233")
        ? !0
        : r("qex")._("5805") === !0;
    }
    ((l.HOOK_RATE_COLUMN_ID = e),
      (l.HOLD_RATE_COLUMN_ID = s),
      (l.isInCreativeInsightsTargetingGK = u),
      (l.shouldDisableNoReportRedirect = c),
      (l.shouldShowHookAndHoldRateMetrics = d),
      (l.shouldShowHookAndHoldRateMetricsWithoutExposure = m),
      (l.isHookAndHoldRateAllocatedWithoutExposure = p),
      (l.isHookOrHoldRateMetric = _),
      (l.shouldShowVideoCtrBySecond = f),
      (l.isVideoCtrAllocatedWithoutExposure = g),
      (l.shouldShowCreativeInsights = h));
  },
  98,
);
