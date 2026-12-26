__d(
  "LeadAdsCombinedOTPDefaultingGating",
  ["AdsScopeUtils", "QE2Logger", "gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = s(e),
        n = (e ? r("gkx")("26600") : r("gkx")("26601")) === !0;
      return t || n;
    }
    function s(e) {
      var t = r("gkx")("4544") === !0;
      if (t && r("gkx")("30297") === !0) {
        if (!e && o("AdsScopeUtils").getAdAccountState().hasMisMatches !== !0) {
          var n = o("AdsScopeUtils").getSelectedAccountID();
          n != null &&
            o("QE2Logger").logExposureForAdAccountID(
              "lead_ads_otp_defaulting_combined",
              n,
            );
        }
        return r("qex")._("415") === !0;
      }
      return (e ? r("gkx")("12751") : r("gkx")("13166")) === !0;
    }
    l.isInCombinedOTPDefaultingTreatment = e;
  },
  98,
);
