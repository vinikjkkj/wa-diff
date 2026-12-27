__d(
  "WhatsAppBizxPlatformComponentFbtsLinks",
  ["fbt", "GeoLink.react", "WhatsAppBizxPlatformL10nUtils", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = function (t, n, a) {
        return s._(/*BTDS*/ "", [
          s._param(
            "phone number",
            o("WhatsAppBizxPlatformL10nUtils").isolateLTR(t),
          ),
          s._param("length of phone OTP code", n),
          s._implicitParam(
            "=m7",
            u.jsx(r("GeoLink.react"), {
              onClick: a,
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]);
      },
      d = function (t, n, a) {
        return s._(/*BTDS*/ "", [
          s._param(
            "phone number",
            o("WhatsAppBizxPlatformL10nUtils").isolateLTR(t),
          ),
          s._param("length of phone OTP code", n),
          s._implicitParam(
            "=m8",
            u.jsx(r("GeoLink.react"), {
              onClick: a,
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]);
      },
      m = function (t, n, a) {
        return s._(/*BTDS*/ "", [
          s._param(
            "phone number",
            o("WhatsAppBizxPlatformL10nUtils").isolateLTR(t),
          ),
          s._param("length of phone OTP code", n),
          s._implicitParam(
            "=m8",
            u.jsx(r("GeoLink.react"), {
              onClick: a,
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]);
      },
      p = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m1",
          u.jsx(r("GeoLink.react"), {
            href: "https://www.facebook.com/business/help",
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]);
    ((l.whatsappPhoneVerificationStepDescriptionForPhoneCall = c),
      (l.whatsappPhoneVerificationStepDescriptionForWhatsAppMessage = d),
      (l.whatsappPhoneVerificationStepDescriptionForTextMessage = m),
      (l.ACCOUNT_SETUP_FAIL_INTEGRITY_SUBHEADING = p));
  },
  226,
);
