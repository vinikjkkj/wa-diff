__d(
  "WhatsAppAdsManagerTermsOfServiceMessages",
  [
    "fbt",
    "GeoLink.react",
    "GeoTooltip.react",
    "PlatformBusinessOauthDialogWhatsAppContants",
    "XBizSuiteControllerRouteBuilder",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = "https://www.facebook.com/legal/ads-manager-marketing-messages-terms";
    function d(e) {
      return s._(/*BTDS*/ "", [
        s._param(
          "meta business tools terms",
          u.jsx(r("GeoLink.react"), {
            href: "https://business.facebook.com/legal/technology_terms",
            target: "_blank",
            children: "Meta Business Tools Terms",
          }),
        ),
        s._param(
          "business settings link",
          u.jsx(r("GeoLink.react"), {
            href: r("XBizSuiteControllerRouteBuilder").buildURL({
              business_id: e,
              nav_ref: "settings_whatsapp_account",
              rest: "settings/whatsapp_account",
            }),
            target: "_blank",
            children: "Business settings",
          }),
        ),
        s._param(
          "tooltip",
          u.jsx(r("GeoTooltip.react"), {
            content: s._(/*BTDS*/ ""),
            "data-testid": void 0,
          }),
        ),
        s._implicitParam(
          "=m1",
          u.jsx(r("GeoLink.react"), {
            href: c,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
        s._implicitParam(
          "=m3",
          u.jsx(r("GeoLink.react"), {
            href: o("PlatformBusinessOauthDialogWhatsAppContants")
              .WHATSAPP_INBOX_TERMS_LINK,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]);
    }
    d.displayName = d.name + " [from " + i.id + "]";
    function m(e) {
      return d(e);
    }
    function p(e) {
      return s._(/*BTDS*/ "", [
        s._param(
          "Business settings link",
          u.jsx(r("GeoLink.react"), {
            href: r("XBizSuiteControllerRouteBuilder").buildURL({
              business_id: e,
              nav_ref: "marketing_message_onboarding_tos",
              rest: "settings/ad_accounts",
            }),
            target: "_blank",
            children: "Business settings",
          }),
        ),
      ]);
    }
    p.displayName = p.name + " [from " + i.id + "]";
    function _(e) {
      var t;
      return s._(/*BTDS*/ "", [
        s._param(
          "meta business tools terms",
          u.jsx((t = r("GeoLink.react")), {
            href: "https://business.facebook.com/legal/technology_terms",
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
        s._param(
          "Business settings link",
          u.jsx(t, {
            href: r("XBizSuiteControllerRouteBuilder").buildURL({
              business_id: e,
              nav_ref: "marketing_message_onboarding_tos",
              rest: "settings/ad_accounts",
            }),
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
        s._implicitParam(
          "=m1",
          u.jsx(t, { href: c, target: "_blank", children: s._(/*BTDS*/ "") }),
        ),
        s._implicitParam(
          "=m3",
          u.jsx(t, {
            href: o("PlatformBusinessOauthDialogWhatsAppContants")
              .WHATSAPP_INBOX_TERMS_LINK,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]);
    }
    _.displayName = _.name + " [from " + i.id + "]";
    function f(e) {
      var t;
      return s._(/*BTDS*/ "", [
        s._param(
          "meta business tools terms",
          u.jsx((t = r("GeoLink.react")), {
            href: "https://business.facebook.com/legal/technology_terms",
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
        s._param(
          "Business settings link",
          u.jsx(t, {
            href: r("XBizSuiteControllerRouteBuilder").buildURL({
              business_id: e,
              nav_ref: "marketing_message_onboarding_tos",
              rest: "settings/ad_accounts",
            }),
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
        s._implicitParam(
          "=m1",
          u.jsx(t, { href: c, target: "_blank", children: s._(/*BTDS*/ "") }),
        ),
        s._implicitParam(
          "=m3",
          u.jsx(t, {
            href: o("PlatformBusinessOauthDialogWhatsAppContants")
              .WHATSAPP_INBOX_TERMS_LINK,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]);
    }
    ((f.displayName = f.name + " [from " + i.id + "]"),
      (l.getAdsManagerTermsOfServiceWith3PD = d),
      (l.getLatestAdsManagerMarketingMessageTermsOfService = m),
      (l.getLatestAdsManagerMarketingMessageTOSExtraMessage = p),
      (l.getAdsManagerMarketingMessagesTOSMessageTwoClickOnboardingNewWABA = _),
      (l.getAdsManagerMarketingMessagesTOSMessageStreamlinedOnboarding = f));
  },
  226,
);
