__d(
  "WhatsAppBusinessSettingsWhatsAppBusinessAccountCreationRequestMessages",
  [
    "fbt",
    "GeoLink.react",
    "PlatformBusinessOauthDialogWhatsAppContants",
    "StaticLinks.brands",
    "gkx",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = "https://www.facebook.com/legal/ads-manager-marketing-messages-terms",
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
      v = r("gkx")("26370")
        ? s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m2",
              u.jsx(r("GeoLink.react"), {
                href: o("PlatformBusinessOauthDialogWhatsAppContants")
                  .FB_TERMS_WHATSAPP_BUSINESS_LINK,
                target: "_blank",
                children: s._(/*BTDS*/ ""),
              }),
            ),
            s._implicitParam(
              "=m5",
              u.jsx(r("GeoLink.react"), {
                href: r("StaticLinks.brands").FB_TERMS,
                target: "_blank",
                children: s._(/*BTDS*/ ""),
              }),
            ),
            s._implicitParam(
              "=m8",
              u.jsx(r("GeoLink.react"), {
                href: c,
                target: "_blank",
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ])
        : s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m2",
              u.jsx(r("GeoLink.react"), {
                href: o("PlatformBusinessOauthDialogWhatsAppContants")
                  .FB_TERMS_WHATSAPP_BUSINESS_LINK,
                target: "_blank",
                children: s._(/*BTDS*/ ""),
              }),
            ),
            s._implicitParam(
              "=m5",
              u.jsx(r("GeoLink.react"), {
                href: r("StaticLinks.brands").FB_TERMS,
                target: "_blank",
                children: s._(/*BTDS*/ ""),
              }),
            ),
            s._implicitParam(
              "=m8",
              u.jsx(r("GeoLink.react"), {
                href: c,
                target: "_blank",
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ]),
      S = r("gkx")("26370")
        ? s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m2",
              u.jsx(r("GeoLink.react"), {
                href: o("PlatformBusinessOauthDialogWhatsAppContants")
                  .FB_TERMS_WHATSAPP_BUSINESS_LINK,
                target: "_blank",
                children: s._(/*BTDS*/ ""),
              }),
            ),
            s._implicitParam(
              "=m5",
              u.jsx(r("GeoLink.react"), {
                href: r("StaticLinks.brands").FB_TERMS,
                target: "_blank",
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ])
        : s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m2",
              u.jsx(r("GeoLink.react"), {
                href: o("PlatformBusinessOauthDialogWhatsAppContants")
                  .FB_TERMS_WHATSAPP_BUSINESS_LINK,
                target: "_blank",
                children: s._(/*BTDS*/ ""),
              }),
            ),
            s._implicitParam(
              "=m5",
              u.jsx(r("GeoLink.react"), {
                href: r("StaticLinks.brands").FB_TERMS,
                target: "_blank",
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ]),
      R = s._(/*BTDS*/ ""),
      L = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param("Name of requestor", u.jsx("strong", { children: t })),
          s._param("wabaName", u.jsx("strong", { children: n })),
        ]);
      },
      E = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param("Name of requestor", u.jsx("strong", { children: t })),
          s._param("wabaName", u.jsx("strong", { children: n })),
        ]);
      },
      k = function (t, n, r) {
        return (r === void 0 && (r = !1), r ? E(t, n) : L(t, n));
      },
      I = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param(
            "Name of end-client business",
            u.jsx("strong", { children: t }),
          ),
          s._param(
            "Name of WhatsApp Business Account",
            u.jsx("strong", { children: n }),
          ),
        ]);
      },
      T = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param(
            "Name of the WhatsApp Business account",
            u.jsx("strong", { children: t }),
          ),
          s._param(
            "Name of the partner business",
            u.jsx("strong", { children: n }),
          ),
        ]);
      },
      D = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param(
            "Name of the WhatsApp account",
            u.jsx("strong", { children: t }),
          ),
          s._param(
            "Name of the partner business",
            u.jsx("strong", { children: n }),
          ),
        ]);
      },
      x = function (t, n, r) {
        return (r === void 0 && (r = !1), r ? D(t, n) : T(t, n));
      },
      $ = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param(
            "Name of the partner business",
            u.jsx("strong", { children: t }),
          ),
          s._param(
            "Name of the WhatsApp Business account",
            u.jsx("strong", { children: n }),
          ),
        ]);
      };
    ((l.UPDATED_OBO_ONBOARDING_ENTRY_POINT_BUTTON_DESCRIPTION = d),
      (l.SETUP_STEP_LABEL = m),
      (l.SETUP_STEP_MODAL_HEADER = p),
      (l.WAME_SETUP_STEP_MODAL_HEADER = _),
      (l.DETAILS_STEP_LABEL = f),
      (l.CLIENT_BUSINESS_ID_INPUT_LABEL_TEXT = g),
      (l.CLIENT_BUSINESS_ID_INPUT_PLACEHOLDER_TEXT = h),
      (l.PERMISSIONS_SELECTION_HEADER = y),
      (l.PERMISSIONS_SELECTION_DESCRIPTION = C),
      (l.WAME_PERMISSIONS_SELECTION_DESCRIPTION = b),
      (l.TERMS_OF_SERVICE_MESSAGE = v),
      (l.TERMS_OF_SERVICE_MESSAGE_WITHOUT_MM = S),
      (l.WABA_OBO_CREATION_REQUEST_REVIEW_BUTTON_LABEL = R),
      (l.getOnBehalfOfCreationRequestDescriptionV2 = k),
      (l.wabaOnBehalfOfCreationRequestSentDescriptionV2 = I),
      (l.getRequestAcceptanceSuccessToastMessage = x),
      (l.requestDeclineSuccessToastMessage = $));
  },
  226,
);
