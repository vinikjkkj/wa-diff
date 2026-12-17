__d(
  "WAWebHatchM2MConsent",
  [
    "WAWebABProps",
    "WAWebHatchGating",
    "WAWebMobilePlatforms",
    "WAWebPDFNCommonUtils",
    "WAWebPrimaryFeaturesModel",
    "WAWebTos",
  ],
  function (t, n, r, o, a, i, l) {
    var e = /^\d+$/,
      s = ["20261209", "20261210", "20261211"],
      u = !1,
      c,
      d = null;
    function m() {
      return (
        !o("WAWebMobilePlatforms").isSMB() &&
        o("WAWebHatchGating").isHatchIntegrationEnabledForPrimaryFeature({
          primaryAiHatchIntegrationEnabled: o("WAWebPrimaryFeaturesModel")
            .PrimaryFeatures.aiHatchIntegrationEnabled,
        }) &&
        o("WAWebABProps").getABPropConfigValue("ai_hatch_m2m_consent_enabled")
      );
    }
    function p() {
      if (!m()) return null;
      var e = o("WAWebABProps").getABPropConfigValue("ai_hatch_m2m_notice_id");
      return (e !== c && ((c = e), (d = _(e))), d);
    }
    function _(t) {
      var n = typeof t == "string" && e.test(t.trim()) ? Number(t.trim()) : t;
      if (typeof n != "number" || !Number.isSafeInteger(n) || n <= 0)
        return null;
      var r = String(n);
      return s.includes(r) ? r : null;
    }
    function f() {
      m() && C();
    }
    function g() {
      var e = p();
      return e != null && y(e);
    }
    function h() {
      var e = p();
      return e == null || y(e);
    }
    function y(e) {
      return (C(), o("WAWebPDFNCommonUtils").hasAcceptedTos(e));
    }
    function C() {
      u || ((u = !0), o("WAWebTos").TosManager.registerDisclosureNoticeIds(s));
    }
    ((l.HATCH_M2M_NOTICE_IDS = s),
      (l.isHatchM2MConsentEnabled = m),
      (l.getHatchM2MNoticeId = p),
      (l.parseHatchM2MNoticeId = _),
      (l.registerHatchM2MNotice = f),
      (l.hasAcceptedHatchM2MConsent = g),
      (l.isHatchM2MConsentSatisfied = h));
  },
  98,
);
