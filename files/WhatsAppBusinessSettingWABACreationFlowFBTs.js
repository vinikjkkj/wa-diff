__d(
  "WhatsAppBusinessSettingWABACreationFlowFBTs",
  [
    "fbt",
    "ConstUriUtils",
    "GeoLink.react",
    "GeoText.react",
    "WAXWhatsAppLegalSingleDocWAUIControllerRouteBuilder",
    "gkx",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = u || (u = o("react")),
      d = "https://www.facebook.com/legal/ads-manager-marketing-messages-terms",
      m = "https://www.facebook.com/legal/whatsapp_inbox_terms",
      p = "https://www.facebook.com/legal/Meta-Hosting-Terms-Cloud-API",
      _ = r("gkx")("26370")
        ? "https://www.facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform"
        : "https://www.whatsapp.com/legal/FB-terms-whatsapp-business",
      f = "https://www.whatsapp.com/legal/business-policy/",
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
      I = s._(/*BTDS*/ ""),
      T = s._(/*BTDS*/ ""),
      D = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m1",
          c.jsx(r("GeoLink.react"), {
            href:
              (e = r("WAXWhatsAppLegalSingleDocWAUIControllerRouteBuilder")
                .buildUri({ path: "commerce-policy" })
                .qualifyDomain(
                  o("ConstUriUtils").getUri("https://whatsapp.com/"),
                )) == null
                ? void 0
                : e.toString(),
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      x = s._(/*BTDS*/ ""),
      $ = s._(/*BTDS*/ ""),
      P = s._(/*BTDS*/ ""),
      N = s._(/*BTDS*/ ""),
      M = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m0",
          c.jsx(r("GeoText.react"), {
            children: s._(/*BTDS*/ "", [
              s._param(
                "whatsapp_biz_tos",
                c.jsx(r("GeoLink.react"), {
                  href: _,
                  target: "_blank",
                  children: r("gkx")("26370")
                    ? s._(/*BTDS*/ "")
                    : s._(/*BTDS*/ ""),
                }),
              ),
              s._param(
                "cloud_api_tos",
                c.jsx(r("GeoLink.react"), {
                  href: p,
                  target: "_blank",
                  children: r("gkx")("26370")
                    ? s._(/*BTDS*/ "")
                    : s._(/*BTDS*/ ""),
                }),
              ),
            ]),
          }),
        ),
      ]),
      w = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m0",
          c.jsx(r("GeoText.react"), {
            children: s._(/*BTDS*/ "", [
              s._implicitParam(
                "=m1",
                c.jsx(r("GeoLink.react"), {
                  href: d,
                  target: "_blank",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
              s._implicitParam(
                "=m3",
                c.jsx(r("GeoLink.react"), {
                  href: m,
                  target: "_blank",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ]),
          }),
        ),
      ]),
      A = s._(/*BTDS*/ ""),
      F = s._(/*BTDS*/ ""),
      O = s._(/*BTDS*/ ""),
      B = s._(/*BTDS*/ "");
    function W(e) {
      return s._(/*BTDS*/ "", [s._param("phone number", e)]);
    }
    W.displayName = W.name + " [from " + i.id + "]";
    function q(e, t) {
      return t ? I : s._(/*BTDS*/ "", [s._param("phone number", e)]);
    }
    q.displayName = q.name + " [from " + i.id + "]";
    var U = s._(/*BTDS*/ "", [
      s._implicitParam(
        "=m0",
        c.jsx(r("GeoText.react"), {
          children: s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m2",
              c.jsx(r("GeoLink.react"), {
                href: f,
                target: "_blank",
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ]),
        }),
      ),
    ]);
    ((l.MARKETING_MESSAGE_TERMS = d),
      (l.GENERIC_CREATE_WHATSAPP_BUSINESS_ACCOUNT_LABEL = g),
      (l.GENERIC_CREATE_WHATSAPP_BUSINESS_ACCOUNT_DESCRIPTION = h),
      (l.WABA_CREATION_STEP_TITLE = y),
      (l.WABA_CREATION_STEP_TITLE_PERSONAL = C),
      (l.CREATE_WABA_DETAILS_STEP_HEADING = b),
      (l.ADD_PHONE_NUMBER_STEP_LABEL = v),
      (l.MESSAGING_ACCOUNT_CREATION_STEP_LABEL = S),
      (l.PHONE_VERIFICATION_STEP_LABEL = R),
      (l.PHONE_NUMBER_CREATION_STEP_TITLE = L),
      (l.PHONE_CREATED_STEP_LABEL = E),
      (l.WABA_CREATION_COMPLETE_STEP_TITLE = k),
      (l.WABA_CREATION_COMPLETE_STEP_TITLE_BPS = I),
      (l.WABA_AND_PMA_CREATION_COMPLETE_STEP_DESCRIPTION = T),
      (l.WABA_CREATION_COMPLETE_STEP_DESCRIPTION = D),
      (l.WABA_CREATION_COMPLETE_STEP_ADS_MM_TOGGLE_LABEL = x),
      (l.WABA_CREATION_COMPLETE_STEP_ADS_MM_TOGGLE_TITLE = $),
      (l.WABA_CREATION_COMPLETE_STEP_ADS_MM_TOGGLE_DESCRIPTION = P),
      (l.WABA_CREATION_COMPLETE_STEP_FINISH_BUTTON_LABEL = N),
      (l.GENERIC_WABA_CREATION_TOS = M),
      (l.GENERIC_WABA_CREATION_TOS_FOR_MM = w),
      (l.LINK_PHONE_NUMBER_STEP_LABEL = A),
      (l.LINK_PHONE_NUMBER_STEP_DESCRIPTION = F),
      (l.LINK_WHATSAPP_ACCOUNT_STEP_LABEL = O),
      (l.LINK_WHATSAPP_ACCOUNT_STEP_DESCRIPTION = B),
      (l.getLinkedPhoneConfirmationHeader = W),
      (l.getAddedPhoneConfirmationHeader = q),
      (l.LINKED_PHONE_CONFIRMATION_TEXT = U));
  },
  226,
);
