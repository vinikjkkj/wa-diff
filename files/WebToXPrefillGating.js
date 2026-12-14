__d(
  "WebToXPrefillGating",
  ["CtxAdvertiserQeHbtExposureFalcoEvent", "gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (r("gkx")("20279")) {
        var t = r("gkx")("25278");
        return (u(t, e), t);
      }
      return !1;
    }
    function s(e) {
      if (r("gkx")("20279")) {
        var t = r("gkx")("25278");
        return (u(t, e), t);
      }
      return !1;
    }
    function u(e, t) {
      if (t != null) {
        var n = r("gkx")("11835");
        n === !1 &&
          r("CtxAdvertiserQeHbtExposureFalcoEvent").log(function () {
            return {
              condition: e === !0 ? "test" : "control",
              feature_name: "existing_post_prefill",
              hbt_name: "bmxm_enablement_guidance_wtwa_wave2_bundle",
              unit_id: t,
              unit_type: "ad_account_id",
            };
          });
      }
    }
    function c(e, t) {
      if (t != null) {
        var n = r("gkx")("11835");
        n === !1 &&
          r("CtxAdvertiserQeHbtExposureFalcoEvent").log(function () {
            return {
              condition: e === !0 ? "test" : "control",
              feature_name: "sales_prefill",
              hbt_name: "bmx_enablement_ctx_guidance_wtwa_wave2_bundle",
              unit_id: t,
              unit_type: "ad_account_id",
            };
          });
      }
    }
    function d() {
      return r("qex")._("2521") === !0;
    }
    function m() {
      return r("qex")._("3396") === !0;
    }
    function p(e, t) {
      if (t != null) {
        var n = r("gkx")("11835");
        n === !1 &&
          r("CtxAdvertiserQeHbtExposureFalcoEvent").log(function () {
            return {
              condition: e === !0 ? "test" : "control",
              feature_name: "ig_existing_post_prefill",
              hbt_name: "bmxm_enablement_guidance_wtwa_wave2_bundle",
              unit_id: t,
              unit_type: "ad_account_id",
            };
          });
      }
    }
    function _(e) {
      var t = r("gkx")("11835");
      if (t === !0) return d();
      var n = r("gkx")("25279");
      return (p(n === !0, e), n === !0);
    }
    ((l.isInAdsManagerCTAWEblinkPrefillQETest1or2 = e),
      (l.isInAdsManagerCTAWEblinkPrefillQETest2 = s),
      (l.existingPostPrefillExposureLogging = u),
      (l.salesPrefillExposureLogging = c),
      (l.isInAdsManagerIGPostCTAWeblinkDefaultingQE = d),
      (l.isInAdsManagerIGPostCTAWeblinkDefaultingFrequentQE = m),
      (l.igExistingPostPrefillExposureLogging = p),
      (l.isInAdsManagerIGExistingPostWeblinkPrefillEnabled = _));
  },
  98,
);
