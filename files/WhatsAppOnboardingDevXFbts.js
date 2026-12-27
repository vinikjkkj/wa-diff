__d(
  "WhatsAppOnboardingDevXFbts",
  ["fbt", "GeoLink.react", "WhatsAppOnboardingDirectSignupUtils", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ ""),
      h = s._(/*BTDS*/ ""),
      y = s._(/*BTDS*/ ""),
      C = s._(/*BTDS*/ ""),
      b = function (t) {
        return s._(/*BTDS*/ "", [
          s._param(
            "Create a WhatsApp Business account.",
            u.jsx(r("GeoLink.react"), { href: t, children: s._(/*BTDS*/ "") }),
          ),
        ]);
      },
      v = function (t, n, o) {
        return s._(/*BTDS*/ "", [
          s._param("warning text", t),
          s._implicitParam(
            "=m2",
            u.jsx(r("GeoLink.react"), {
              href: o,
              target: "_blank",
              children: s._(/*BTDS*/ "", [s._param("pricing page info", n)]),
            }),
          ),
        ]);
      },
      S = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          u.jsx(r("GeoLink.react"), {
            href: o(
              "WhatsAppOnboardingDirectSignupUtils",
            ).getWhatsAppPricingURI(),
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      R = function (t) {
        return t > 10
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "", [s._param("count", t)]);
      },
      L = s._(/*BTDS*/ ""),
      E = function (t) {
        return s._(/*BTDS*/ "", [
          s._implicitParam(
            "=m2",
            u.jsx(r("GeoLink.react"), {
              target: "_blank",
              href: t,
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]);
      },
      k = s._(/*BTDS*/ ""),
      I = s._(/*BTDS*/ ""),
      T = s._(/*BTDS*/ ""),
      D = s._(/*BTDS*/ ""),
      x = s._(/*BTDS*/ ""),
      $ = s._(/*BTDS*/ "", [
        s._param(
          "link to learn more",
          u.jsx(r("GeoLink.react"), {
            href: o("WhatsAppOnboardingDirectSignupUtils")
              .getAIEnabledNumbersDevDocsURI()
              .setFragment("unsupported-countries"),
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]);
    ((l.TO = c),
      (l.PHONE_NUMBER = d),
      (l.CANNOT_SEND_MESSAGES = m),
      (l.SEE_STATUS = p),
      (l.GO_TO_SECURITY_CENTER = _),
      (l.DEVX_REGISTRATION_OR_SUBSCRIPTION_ERROR_TOAST_DESCRIPTION = f),
      (l.DEVX_PHONE_NUMBER_ADD_PAYMENT_MESSAGE = g),
      (l.DEVX_QUICKSTART_3PD_ONBOARDING_HEADING = h),
      (l.DEVX_QUICKSTART_3PD_UPGRADE_HEADING = y),
      (l.DEVX_QUICKSTART_3PD_ONBOARDING_BUTTON_START = C),
      (l.DEVX_QUICKSTART_DISABLED_TILE_TOOLTIP_MESSAGE = b),
      (l.DEVX_WARNING_MISSING_PAYEMENT_DESCRIPTION = v),
      (l.DEVX_WARNING_MISSING_PAYMENT_INLINE_DESCRIPTION = S),
      (l.DEVX_WARNING_MISSING_PAYMENT_INLINE_HEADING = R),
      (l.DEVX_ADD_PAYMENT_METHOD = L),
      (l.deleteBusinessConfirmationMessage = E),
      (l.DEVX_CONFIG_DELETE_BUSINESS_EMPLOYEE_CONFIRMATION_MESSAGE = k),
      (l.DEVX_CONFIG_DELETE_TEST_BUSINESS_DISABLED_MESSAGE = I),
      (l.DEVX_DELETE_TEST_BUSINESS_DESCRIPTION_MESSAGE = T),
      (l.DEVX_DELETE_TEST_BUSINESS_DESCRIPTION_MESSAGE_WAME = D),
      (l.DEVX_DELETE_BUSINESS_HEADING = x),
      (l.WHATSAPP_PHONE_NUMBER_AI_ENABLE_TOGGLE_DISABLED_TOOLTIP = $));
  },
  226,
);
