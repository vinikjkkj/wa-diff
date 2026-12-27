__d(
  "WhatsAppAdsManagerVirtualNumbersFbts",
  [
    "fbt",
    "BizMsgPlatformUriBuilders",
    "GeoLink.react",
    "WhatsAppLoggingGeoLink.react",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c =
        "https://www.facebook.com/business/help/1095661473946872?id=180505742745347",
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ ""),
      h = s._(/*BTDS*/ ""),
      y = s._(/*BTDS*/ ""),
      C = s._(/*BTDS*/ ""),
      b = s._(/*BTDS*/ ""),
      v = s._(/*BTDS*/ ""),
      S = s._(/*BTDS*/ ""),
      R = s._(/*BTDS*/ ""),
      L = s._(/*BTDS*/ ""),
      E = s._(/*BTDS*/ ""),
      k = s._(/*BTDS*/ ""),
      I = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          u.jsx(r("GeoLink.react"), {
            href: c,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      T = s._(/*BTDS*/ ""),
      D = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          u.jsx(r("GeoLink.react"), {
            href: c,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      x = s._(/*BTDS*/ ""),
      $ = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          u.jsx(r("GeoLink.react"), {
            href: c,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      P = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          u.jsx(r("GeoLink.react"), {
            href: c,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      N = s._(/*BTDS*/ ""),
      M = s._(/*BTDS*/ ""),
      w = s._(/*BTDS*/ ""),
      A = s._(/*BTDS*/ ""),
      F = s._(/*BTDS*/ ""),
      O = function (t) {
        return s._(/*BTDS*/ "", [s._param("tooltip", t)]);
      },
      B = function (t) {
        return s._(/*BTDS*/ "", [s._param("tooltip", t)]);
      },
      W = s._(/*BTDS*/ ""),
      q = s._(/*BTDS*/ ""),
      U = s._(/*BTDS*/ ""),
      V = s._(/*BTDS*/ ""),
      H = s._(/*BTDS*/ ""),
      G = function (t) {
        return s._(/*BTDS*/ "", [
          s._param(
            "link to delete an existing WhatsApp provided number",
            u.jsx(r("WhatsAppLoggingGeoLink.react"), {
              event: "EMBEDDED_SIGNUP_PHONE_DELETION_LINK",
              actionType: 666,
              target: "_blank",
              href: new (o(
                "BizMsgPlatformUriBuilders",
              ).WhatsAppBusinessAccountManagerUriBuilder)({
                businessID: t,
              }).build(),
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]);
      };
    ((l.WHATSAPP_PHONE_NUMBER_TYPE_SELECTOR_LABEL = d),
      (l.WHATSAPP_PHONE_NUMBER_REAL_NUMBER_LABEL = m),
      (l.WHATSAPP_PHONE_CREATION_STEP_HEADING_WITH_VIRTUAL_NUMBER = p),
      (l.WHATSAPP_PHONE_CREATION_STEP_HEADING_WITH_VIRTUAL_NUMBER_FOR_ADS_MANAGER =
        _),
      (l.WHATSAPP_PHONE_CREATION_STEP_HEADING_WITH_VIRTUAL_NUMBER_FOR_AM_TWO_CLICK =
        f),
      (l.PHONE_CREATION_STEP_DESCRIPTION_WITH_SIMPLIFIED_ONBOARDING_ENABLED =
        g),
      (l.PHONE_CREATION_STEP_DESCRIPTION_FOR_ADS_MANAGER = h),
      (l.PHONE_CREATION_STEP_DESCRIPTION_FOR_AM_TWO_CLICK = y),
      (l.WHATSAPP_PHONE_NUMBER_REAL_NUMBER_DESCRIPTION_VERIFICATION_REQUIRED =
        C),
      (l.WHATSAPP_PHONE_NUMBER_REAL_NUMBER_DESCRIPTION_VERIFICATION_POSSIBLE =
        b),
      (l.WHATSAPP_PHONE_NUMBER_NEW_OR_EXISTING_REAL_NUMBER_LABEL = v),
      (l.WHATSAPP_PHONE_NUMBER_NEW_OR_EXISTING_REAL_NUMBER_LABEL_TWO_CLICK = S),
      (l.WHATSAPP_PHONE_NUMBER_REAL_NUMBER_ADS_MANAGER_DESCRIPTION = R),
      (l.WHATSAPP_PHONE_NUMBER_VIRTUAL_NUMBER_LABEL = L),
      (l.WHATSAPP_PHONE_NUMBER_VIRTUAL_NUMBER_DESCRIPTION = E),
      (l.WHATSAPP_PHONE_NUMBER_VIRTUAL_NUMBER_GUIDANCE_CARD_LABEL = k),
      (l.WHATSAPP_PHONE_NUMBER_VIRTUAL_NUMBER_GUIDANCE_CARD_DESCRIPTION = I),
      (l.WHATSAPP_PHONE_NUMBER_VIRTUAL_NUMBER_SUGGESTION_LABEL = T),
      (l.WHATSAPP_PHONE_NUMBER_VIRTUAL_NUMBER_SUGGESTION_DESCRIPTION = D),
      (l.WHATSAPP_PHONE_NUMBER_VIRTUAL_NUMBER_SUGGESTION_BUTTON_LABEL = x),
      (l.WHATSAPP_PHONE_NUMBER_VIRTUAL_NUMBER_GUIDANCE_CARD_DESCRIPTION_CAN_SEND =
        $),
      (l.WHATSAPP_PHONE_NUMBER_VIRTUAL_NUMBER_DISPLAY_NAME_ONLY_GUIDANCE_CARD_DESCRIPTION =
        P),
      (l.WHATSAPP_PHONE_NUMBER_VIRTUAL_NUMBER_MARKETING_DESCRIPTION = N),
      (l.WHATSAPP_PHONE_NUMBER_VIRTUAL_NUMBER_CREATION_ERROR_MESSAGE = M),
      (l.WHATSAPP_PHONE_NUMBER_VIRTUAL_NUMBER_CREATION_ERROR_MESSAGE_MODAL_ONBOARDING =
        w),
      (l.WHATSAPP_PHONE_NUMBER_VIRTUAL_NUMBER_CREATION_LIMIT_ERROR_MESSAGE = A),
      (l.WHATSAPP_PHONE_NUMBER_VIRTUAL_NUMBER_CREATION_LIMIT_ERROR_MESSAGE_FOR_ADS_MANAGER =
        F),
      (l.whatsAppPhoneNumberDisplayNameOnlyLabel = O),
      (l.whatsAppPhoneNumberAMVirtualNumberLabel = B),
      (l.WHATSAPP_PHONE_NUMBER_DISPLAY_NAME_ONLY_DESCRIPTION = W),
      (l.WHATSAPP_DISPLAY_NAME_TOOL_TIP_FOR_ADS_MANAGER_LABEL = q),
      (l.WHATSAPP_DISPLAY_NAME_TOOL_TIP_FOR_ES_LABEL = U),
      (l.WHATSAPP_PHONE_NUMBER_DISPLAY_NAME_ONLY_ES_DESCRIPTION = V),
      (l.WHATSAPP_PHONE_NUMBER_VIRTUAL_NUMBER_AM_DESCRIPTION = H),
      (l.WHATSAPP_PHONE_NUMBER_VIRTUAL_NUMBER_OPTION_DISABLED = G));
  },
  226,
);
