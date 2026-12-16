__d(
  "WebToXFlexibleFormatGating",
  ["CtxAdvertiserQeHbtExposureFalcoEvent", "WebToXFeatureGating", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var r = s(!1);
      return (
        o("WebToXFeatureGating").shouldEnableWTXFlexibleFormat(e, t, n) && r
      );
    }
    function s(e, t) {
      var n = !0,
        o = r("gkx")("3887") === !0;
      return (
        e
          ? o && ((n = r("gkx")("3929") === !0), u(n, t))
          : o && (n = r("gkx")("3970") === !0),
        n
      );
    }
    function u(e, t) {
      if (t != null) {
        var n = r("gkx")("11865") === !0;
        n === !0 &&
          r("CtxAdvertiserQeHbtExposureFalcoEvent").log(function () {
            return {
              condition: e ? "test" : "control",
              feature_name: "wtwa_flexible_format_enablement_sales",
              hbt_name:
                "bmxm_enablement_ctx_guidance_wtwa_wave0_bundle_backtest",
              unit_id: t,
              unit_type: "ad_account_id",
            };
          });
      }
    }
    ((l.shouldEnableFlexibleFormatForWebsiteExtensions = e),
      (l.shouldEnableWebToWhatsAppFlexibleFormat = s),
      (l.exposeWTWAFlexibleFormatToExposureTable = u));
  },
  98,
);
