__d(
  "AdsAPFUserExperienceQEUtils",
  ["AdsScopeUtils", "QE2Logger", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "apf_user_experience_improvement_2026h2",
      s = "enabled";
    function u() {
      var e,
        t = o("AdsScopeUtils").getSelectedAccountID();
      if (t == null) return !1;
      var n = (e = r("qex")._("5888")) != null ? e : !1;
      return (
        o("QE2Logger").logExposureForAdAccountIDImmediately(
          "apf_user_experience_improvement_2026h2",
          t,
        ),
        n
      );
    }
    ((l.APF_USER_EXPERIENCE_QE_UNIVERSE = e),
      (l.APF_USER_EXPERIENCE_QE_PARAM = s),
      (l.isInAPFUserExperienceTestGroup = u));
  },
  98,
);
