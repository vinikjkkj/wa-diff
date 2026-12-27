__d(
  "WhatsAppAdsManagerSimplifiedOnboardingFbts",
  [
    "fbt",
    "BizMsgPlatformUriBuilders",
    "WhatsAppBizxPlatformL10nUtils",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ ""),
      m = function (t) {
        return s._(/*BTDS*/ "", [
          s._implicitParam(
            "=m2",
            u.jsx("strong", {
              children: s._(/*BTDS*/ "", [s._param("time remaining", t)]),
            }),
          ),
        ]);
      },
      p = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param("length of phone OTP code", n),
          s._param(
            "phone number",
            o("WhatsAppBizxPlatformL10nUtils").isolateLTR(t),
          ),
        ]);
      },
      _ = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param("length of phone OTP code", n),
          s._param(
            "phone number",
            o("WhatsAppBizxPlatformL10nUtils").isolateLTR(t),
          ),
        ]);
      },
      f = function (t) {
        return s._(/*BTDS*/ "", [
          s._param(
            "display name guidelines",
            u.jsx(t, {
              href: "https://www.facebook.com/business/help/757569725593362",
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]);
      },
      g = function (t) {
        return s._(/*BTDS*/ "", [
          s._param(
            "link to learn more about migrating whatsapp number",
            u.jsx(t, {
              href: String(
                new (o(
                  "BizMsgPlatformUriBuilders",
                ).BizMsgPlatformDeveloperDocumentationUriBuilder)(
                  "whatsapp/cloud-api/get-started/migrate-existing-whatsapp-number-to-a-business-account",
                ).build(),
              ),
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]);
      };
    ((l.SIMPLIFIED_ONBOARDING_WHATSAPP_PHONE_PROFILE_DISPLAY_NAME_INPUT_LABEL =
      c),
      (l.SIMPLIFIED_ONBOARDING_WHATSAPP_PHONE_VERIFICATION_METHOD_SOMEONE_ELSE_DESCRIPTION =
        d),
      (l.simplifiedOnboardingWhatsappPhoneVerificationRetryCountdown = m),
      (l.simplifiedOnboardingWhatsappPhoneVerificationStepDescriptionForPhoneCallWithoutBack =
        p),
      (l.simplifiedOnboardingWhatsappPhoneVerificationStepDescriptionForTextMessageWithoutBack =
        _),
      (l.simplifiedOnboardingDisplayNameDescription = f),
      (l.phoneNumberInputDescriptionWithSimplifiedOnboardingEnbaled = g));
  },
  226,
);
