__d(
  "WhatsAppBizxPlatformVirtualNumberUtils",
  [
    "GeoTooltip.react",
    "WhatsAppAdsManagerVirtualNumbersFbts",
    "WhatsAppBizxPlatformPhoneNumberTypeOptions",
    "gkx",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = r("gkx")("10814"),
      c = function (t, n, r, a, i) {
        i === void 0 && (i = !1);
        var e = i || a;
        return (function (e) {
          if (Array.isArray(e) && e.length === 4 && e[0] === !0 && e[1] === !0)
            return o("WhatsAppBizxPlatformPhoneNumberTypeOptions")
              .WhatsAppBizxPlatformPhoneNumberTypeOptions.VIRTUAL_NUMBER;
          if (Array.isArray(e) && e.length === 4 && e[0] === !0 && e[1] === !1)
            return o("WhatsAppBizxPlatformPhoneNumberTypeOptions")
              .WhatsAppBizxPlatformPhoneNumberTypeOptions.REAL_NUMBER;
          if (Array.isArray(e) && e.length === 4 && e[0] === !1 && e[2] === !0)
            return o("WhatsAppBizxPlatformPhoneNumberTypeOptions")
              .WhatsAppBizxPlatformPhoneNumberTypeOptions.VIRTUAL_NUMBER;
          if (
            Array.isArray(e) &&
            e.length === 4 &&
            e[0] === !1 &&
            e[2] === !1 &&
            e[3] === !0
          )
            return o("WhatsAppBizxPlatformPhoneNumberTypeOptions")
              .WhatsAppBizxPlatformPhoneNumberTypeOptions.REAL_NUMBER;
          if (
            Array.isArray(e) &&
            e.length === 4 &&
            e[0] === !1 &&
            e[2] === !1 &&
            e[3] === !1
          )
            return null;
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              e,
          );
        })([t, n, e, r]);
      },
      d = function (t) {
        return t === "ADS_MANAGER" && u
          ? o("WhatsAppAdsManagerVirtualNumbersFbts")
              .WHATSAPP_PHONE_NUMBER_VIRTUAL_NUMBER_AM_DESCRIPTION
          : o("WhatsAppAdsManagerVirtualNumbersFbts")
              .WHATSAPP_PHONE_NUMBER_DISPLAY_NAME_ONLY_ES_DESCRIPTION;
      },
      m = function (t, n) {
        n === void 0 && (n = !0);
        var e =
            t === "ADS_MANAGER"
              ? o("WhatsAppAdsManagerVirtualNumbersFbts")
                  .WHATSAPP_DISPLAY_NAME_TOOL_TIP_FOR_ADS_MANAGER_LABEL
              : o("WhatsAppAdsManagerVirtualNumbersFbts")
                  .WHATSAPP_DISPLAY_NAME_TOOL_TIP_FOR_ES_LABEL,
          a = n ? s.jsx(r("GeoTooltip.react"), { content: e }) : null;
        return t === "ADS_MANAGER" && u
          ? o(
              "WhatsAppAdsManagerVirtualNumbersFbts",
            ).whatsAppPhoneNumberAMVirtualNumberLabel(a)
          : o(
              "WhatsAppAdsManagerVirtualNumbersFbts",
            ).whatsAppPhoneNumberDisplayNameOnlyLabel(a);
      },
      p = function (t) {
        return t === "ADS_MANAGER"
          ? u
            ? o("WhatsAppAdsManagerVirtualNumbersFbts")
                .WHATSAPP_PHONE_CREATION_STEP_HEADING_WITH_VIRTUAL_NUMBER_FOR_AM_TWO_CLICK
            : o("WhatsAppAdsManagerVirtualNumbersFbts")
                .WHATSAPP_PHONE_CREATION_STEP_HEADING_WITH_VIRTUAL_NUMBER_FOR_ADS_MANAGER
          : o("WhatsAppAdsManagerVirtualNumbersFbts")
              .WHATSAPP_PHONE_CREATION_STEP_HEADING_WITH_VIRTUAL_NUMBER;
      },
      _ = function (t) {
        return t === "ADS_MANAGER"
          ? u
            ? o("WhatsAppAdsManagerVirtualNumbersFbts")
                .PHONE_CREATION_STEP_DESCRIPTION_FOR_AM_TWO_CLICK
            : o("WhatsAppAdsManagerVirtualNumbersFbts")
                .PHONE_CREATION_STEP_DESCRIPTION_FOR_ADS_MANAGER
          : o("WhatsAppAdsManagerVirtualNumbersFbts")
              .PHONE_CREATION_STEP_DESCRIPTION_WITH_SIMPLIFIED_ONBOARDING_ENABLED;
      },
      f = function (t, n) {
        return (
          n === void 0 && (n = !1),
          t === "ADS_MANAGER"
            ? o("WhatsAppAdsManagerVirtualNumbersFbts")
                .WHATSAPP_PHONE_NUMBER_VIRTUAL_NUMBER_DISPLAY_NAME_ONLY_GUIDANCE_CARD_DESCRIPTION
            : n === !0
              ? o("WhatsAppAdsManagerVirtualNumbersFbts")
                  .WHATSAPP_PHONE_NUMBER_VIRTUAL_NUMBER_GUIDANCE_CARD_DESCRIPTION_CAN_SEND
              : o("WhatsAppAdsManagerVirtualNumbersFbts")
                  .WHATSAPP_PHONE_NUMBER_VIRTUAL_NUMBER_GUIDANCE_CARD_DESCRIPTION
        );
      },
      g = function (t, n, r) {
        return t === "ADS_MANAGER" && u
          ? o("WhatsAppAdsManagerVirtualNumbersFbts")
              .WHATSAPP_PHONE_NUMBER_NEW_OR_EXISTING_REAL_NUMBER_LABEL_TWO_CLICK
          : t === "ADS_MANAGER" || (n === !0 && r === !0)
            ? o("WhatsAppAdsManagerVirtualNumbersFbts")
                .WHATSAPP_PHONE_NUMBER_NEW_OR_EXISTING_REAL_NUMBER_LABEL
            : o("WhatsAppAdsManagerVirtualNumbersFbts")
                .WHATSAPP_PHONE_NUMBER_REAL_NUMBER_LABEL;
      },
      h = function (t, n, r) {
        return t === "ADS_MANAGER"
          ? u
            ? o("WhatsAppAdsManagerVirtualNumbersFbts")
                .WHATSAPP_PHONE_NUMBER_REAL_NUMBER_DESCRIPTION_VERIFICATION_REQUIRED
            : o("WhatsAppAdsManagerVirtualNumbersFbts")
                .WHATSAPP_PHONE_NUMBER_REAL_NUMBER_ADS_MANAGER_DESCRIPTION
          : n === !0 && r === !0
            ? o("WhatsAppAdsManagerVirtualNumbersFbts")
                .WHATSAPP_PHONE_NUMBER_REAL_NUMBER_DESCRIPTION_VERIFICATION_POSSIBLE
            : o("WhatsAppAdsManagerVirtualNumbersFbts")
                .WHATSAPP_PHONE_NUMBER_REAL_NUMBER_DESCRIPTION_VERIFICATION_REQUIRED;
      };
    ((l.getInitialPhoneNumberType = c),
      (l.getVirtualPhoneNumberDescription = d),
      (l.getVirtualPhoneNumberLabel = m),
      (l.getVirtualPhoneNumberHeader = p),
      (l.getVirtualPhoneNumberHeaderDescription = _),
      (l.getGuidanceCardDescription = f),
      (l.getRealPhoneNumberLabel = g),
      (l.getRealPhoneNumberDescription = h));
  },
  98,
);
