__d(
  "ClickToMessagingStrings",
  [
    "fbt",
    "AHGHelpTrayLink2.react",
    "AdsInterfacesLogger",
    "AdsLearnMore.react",
    "AdsMessagingHelpTrayQELink.react",
    "AdsUnificationConversionContent",
    "AdsWhatsAppConnectAccountDialogOpenDialogDataAction",
    "GeoLink.react",
    "geoMargin",
    "react",
    "stylex",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = u || (u = o("react")),
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = o(
        "AdsUnificationConversionContent",
      ).getMessagingAppsMessageDestinationDescriptionStringOrDefault(
        s._(/*BTDS*/ ""),
      ),
      _ = s._(/*BTDS*/ "");
    function f() {
      return s._(/*BTDS*/ "", [
        s._param(
          "help center article link",
          c.jsx(r("AdsMessagingHelpTrayQELink.react"), {
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]);
    }
    f.displayName = f.name + " [from " + i.id + "]";
    var g = s._(/*BTDS*/ ""),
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
      D = s._(/*BTDS*/ ""),
      x = s._(/*BTDS*/ ""),
      $ = s._(/*BTDS*/ ""),
      P = s._(/*BTDS*/ ""),
      N = s._(/*BTDS*/ ""),
      M = s._(/*BTDS*/ ""),
      w = s._(/*BTDS*/ ""),
      A = s._(/*BTDS*/ ""),
      F = s._(/*BTDS*/ ""),
      O = s._(/*BTDS*/ ""),
      B = o(
        "AdsUnificationConversionContent",
      ).getMessagingAppsFacebookDescriptionStringOrDefault(w),
      W = s._(/*BTDS*/ ""),
      q = s._(/*BTDS*/ ""),
      U = s._(/*BTDS*/ ""),
      V = s._(/*BTDS*/ ""),
      H = s._(/*BTDS*/ ""),
      G = s._(/*BTDS*/ ""),
      z = s._(/*BTDS*/ ""),
      j = s._(/*BTDS*/ ""),
      K = s._(/*BTDS*/ "", [
        s._param(
          "help center link",
          c.jsx(r("AdsLearnMore.react"), {
            cmsID: "125897810822573",
            onClick: function () {
              r("AdsInterfacesLogger").log({
                eventName: "can_not_find_page_help_center_link_clicked",
              });
            },
          }),
        ),
      ]),
      Q = s._(/*BTDS*/ ""),
      X = s._(/*BTDS*/ "", [
        s._param(
          "help center link",
          c.jsx(r("AdsLearnMore.react"), { cmsID: "1125825714110549" }),
        ),
      ]);
    function Y(e) {
      return s._(/*BTDS*/ "", [s._param("Page name", e.name)]);
    }
    Y.displayName = Y.name + " [from " + i.id + "]";
    function J(e) {
      return e != null
        ? s._(/*BTDS*/ "", [s._param("Business name", e)])
        : null;
    }
    var Z = "740584787427208";
    function ee(t, n, o) {
      return o
        ? s._(/*BTDS*/ "", [s._plural(n, "number"), s._param("Page name", t)])
        : s._(/*BTDS*/ "", [
            s._plural(n, "number"),
            s._param("Page name", t),
            s._param(
              "learnMoreLink",
              c.jsx(
                "div",
                babelHelpers.extends(
                  {},
                  (e || (e = r("stylex"))).props(r("geoMargin").top8),
                  {
                    children: c.jsx(r("AHGHelpTrayLink2.react"), {
                      helpCenterID: Z,
                      label: s._(/*BTDS*/ ""),
                    }),
                  },
                ),
              ),
            ),
          ]);
    }
    function te(e, t) {
      return e == null
        ? t
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "")
        : t
          ? s._(/*BTDS*/ "", [s._plural(e, "number")])
          : s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    te.displayName = te.name + " [from " + i.id + "]";
    var ne = s._(/*BTDS*/ ""),
      re = s._(/*BTDS*/ ""),
      oe = s._(/*BTDS*/ ""),
      ae = s._(/*BTDS*/ ""),
      ie = s._(/*BTDS*/ ""),
      le = s._(/*BTDS*/ ""),
      se = s._(/*BTDS*/ ""),
      ue = "https://www.instagram.com/",
      ce = s._(/*BTDS*/ ""),
      de = s._(/*BTDS*/ ""),
      me = s._(/*BTDS*/ ""),
      pe = s._(/*BTDS*/ ""),
      _e = s._(/*BTDS*/ ""),
      fe = s._(/*BTDS*/ ""),
      ge = s._(/*BTDS*/ ""),
      he = s._(/*BTDS*/ ""),
      ye = s._(/*BTDS*/ ""),
      Ce = s._(/*BTDS*/ ""),
      be = s._(/*BTDS*/ ""),
      ve = s._(/*BTDS*/ ""),
      Se = s._(/*BTDS*/ ""),
      Re = s._(/*BTDS*/ ""),
      Le = s._(/*BTDS*/ "");
    function Ee(e, t, n) {
      return s._(/*BTDS*/ "", [
        s._param(
          "Connect Another Number",
          n
            ? c.jsxs(r("GeoLink.react"), {
                onClick: function () {
                  r(
                    "AdsWhatsAppConnectAccountDialogOpenDialogDataAction",
                  ).dispatch(
                    { pageID: e, pageToken: t },
                    {
                      line: "625",
                      module: "ClickToMessagingStrings.js",
                      moduleID: i.id,
                    },
                  );
                },
                showUnderline: "hover",
                children: [c.jsx("br", {}), s._(/*BTDS*/ "")],
              })
            : "",
        ),
      ]);
    }
    Ee.displayName = Ee.name + " [from " + i.id + "]";
    function ke() {
      return s._(/*BTDS*/ "");
    }
    ke.displayName = ke.name + " [from " + i.id + "]";
    function Ie(e, t, n) {
      return s._(/*BTDS*/ "", [
        s._param(
          "Connect Another Number",
          n
            ? c.jsxs(r("GeoLink.react"), {
                onClick: function () {
                  r(
                    "AdsWhatsAppConnectAccountDialogOpenDialogDataAction",
                  ).dispatch(
                    { pageID: e, pageToken: t },
                    {
                      line: "666",
                      module: "ClickToMessagingStrings.js",
                      moduleID: i.id,
                    },
                  );
                },
                showUnderline: "hover",
                children: [c.jsx("br", {}), s._(/*BTDS*/ "")],
              })
            : "",
        ),
      ]);
    }
    ((Ie.displayName = Ie.name + " [from " + i.id + "]"),
      (l.MESSAGE_DESTINATIONS_HEADER_LABEL = d),
      (l.MESSAGE_DESTINATIONS_DESCRIPTION = m),
      (l.MESSAGING_APP_DESTINATION_DESCRIPTION = p),
      (l.MESSAGE_DESTINATION_LABEL = _),
      (l.getMessagingAppDestinationDescriptionForDynamicMessaging = f),
      (l.MESSAGING_APP_AUTOMATIC_DESTINATION_TITLE = g),
      (l.MESSAGING_APP_PGD_AUTOMATIC_DESTINATION_LABEL = h),
      (l.MESSAGING_APP_AUTOMATIC_DESTINATION_RAIOD_BUTTON_LABEL = y),
      (l.MESSAGING_APP_AUTOMATIC_DESTINATION_DESCRIPTION = C),
      (l.MESSAGING_APP_MANUAL_DESTINATION_TITLE = b),
      (l.MESSAGING_APP_MANUAL_DESTINATION_RAIOD_BUTTON_LABEL = v),
      (l.MESSAGING_APP_MANUAL_DESTINATION_DESCRIPTION = S),
      (l.WHATSAPP_ACCOUNT_NUMBER_RADIO_OPTION_TITLE = R),
      (l.WHATSAPP_ACCOUNT_NUMBER_RADIO_OPTION_DESCRIPTION = L),
      (l.WHATSAPP_STORE_SET_RADIO_OPTION_TITLE = E),
      (l.WHATSAPP_STORE_SET_RADIO_OPTION_DESCRIPTION = k),
      (l.WHATSAPP_ACCOUNT_NUMBER_DISABLED_RADIO_OPTION_TOOLTIP_TITLE = I),
      (l.WHATSAPP_ACCOUNT_NUMBER_DISABLED_RADIO_OPTION_TOOLTIP_DESCRIPTION = T),
      (l.WHATSAPP_STORE_SET_DISABLED_DUE_TO_LACK_OF_WA_RADIO_OPTION_TOOLTIP_TITLE =
        D),
      (l.WHATSAPP_STORE_SET_DISABLED_DUE_TO_LACK_OF_WA_RADIO_OPTION_TOOLTIP_DESCRIPTION =
        x),
      (l.WHATSAPP_STORE_SET_DISABLED_RADIO_DUE_TO_MULTI_APP_SELECTION_OPTION_TOOLTIP_TITLE =
        $),
      (l.WHATSAPP_STORE_SET_DISABLED_RADIO_DUE_TO_MULTI_APP_SELECTION_OPTION_TOOLTIP_DESCRIPTION =
        P),
      (l.FACEBOOK_PAGE_LABEL = N),
      (l.INSTAGRAM_ACCOUNT_LABEL = M),
      (l.INSTAGRAM_ACCOUNT_DESCRIPTION = A),
      (l.BUSINESS_ASSETS_LABEL = F),
      (l.BUSINESS_ASSETS_DESCRIPTION = O),
      (l.FACEBOOK_PAGE_DESCRIPTION = B),
      (l.INVALID_PREVIEW_MESSENGER = W),
      (l.INVALID_PREVIEW_WHATSAPP = q),
      (l.INVALID_PREVIEW_INSTAGRAM_DIRECT = U),
      (l.DETAILED_TARGETING_EXPANSION_TIP_FOR_CLICK_TO_MESSAGE_AD = V),
      (l.DETAILED_TARGETING_EXPANSION_TIP_FOR_CLICK_TO_WHATSAPP_AD = H),
      (l.ENFORCE_EXPANSION_ON_FOR_CLICK_TO_MESSAGE_AD_TITLE = G),
      (l.ENFORCE_EXPANSION_ON_FOR_CLICK_TO_MESSAGE_AD_BODY = z),
      (l.DEFAULT_HEADLINE = j),
      (l.PAGE_DROPDOWN_FOOTER_WITH_LOGGING = K),
      (l.CONTINUE_WITHOUT_PAGE_BUTTON_LABEL = Q),
      (l.INTAGRAM_DROPDOWN_FOOTER = X),
      (l.getConnectedPageSubtitle = Y),
      (l.getConnectedBusinessSubtitle = J),
      (l.BUSINESS_MESSAGING_HELPCENTER_ID = Z),
      (l.getMessagingFeatureLimitWarning = ee),
      (l.getMessagingFeatureLimitWarningForCampaignTable = te),
      (l.MESSAGING_RESTRICTED_CHANGE_START_DATE = ne),
      (l.MESSAGING_RESTRICTED_SCHEDULE_CHANGED_SUCCESS_TOAST = re),
      (l.MESSAGING_FEATURE_LIMIT_WARNING_HEADER_FOR_CAMPAIGN_TABLE = oe),
      (l.MESSAGING_FEATURE_LIMIT_WARNING_ACTION_HEADER_FOR_CAMPAIGN_TABLE = ae),
      (l.MESSAGING_FEATURE_LIMIT_WARNING_ACTION_FOR_CAMPAIGN_TABLE = ie),
      (l.MESSAGING_FEATURE_LIMIT_WARNING_CTA_FOR_CAMPAIGN_TABLE = le),
      (l.CONNECT_INSTAGRAM_ACCOUNT = se),
      (l.DEFAULT_INSTAGRAM_LINK = ue),
      (l.CTDOnFBHeadlineTooltip = ce),
      (l.MESSAGING_APPS_ODAX_CONVERSION_CHANNEL_STRING_ENGAGEMENT = de),
      (l.MESSAGING_APPS_ODAX_CONVERSION_CHANNEL_STRING_SALES = me),
      (l.MESSAGING_APPS_ODAX_CONVERSION_CHANNEL_STRING_TRAFFIC = pe),
      (l.INSTAGRAM_DIRECT_ODAX_CONVERSION_CHANNEL_STRING_ENGAGEMENT = _e),
      (l.INSTAGRAM_DIRECT_ODAX_CONVERSION_CHANNEL_STRING_SALES = fe),
      (l.INSTAGRAM_DIRECT_ODAX_CONVERSION_CHANNEL_STRING_TRAFFIC = ge),
      (l.MESSAGING_APPS_PAGE_REQUIREMENT_STRING = he),
      (l.DISABLE_WHATSAPP_DESTINATION_HOVER_STRING = ye),
      (l.PAGELESS_DISABLE_WHATSAPP_DESTINATION_HOVER_STRING = Ce),
      (l.READ_ONLY_PAGE_LABEL = be),
      (l.EMPTY_FBT_STRING = ve),
      (l.CONNECTED_CLOUD_API_SUBTITLE = Se),
      (l.CLOUD_API_NUMBERS_STATUS_PENDING_PILL = Re),
      (l.CTWA_IG_LINKED_WHATSAPP_NUMBER_LABEL = Le),
      (l.getCloudAPINumberStatusPendingToolTipWithLink = Ee),
      (l.getNonCloudAPINumberPagelessCTWAToolTip = ke),
      (l.getPageLinkedCloudAPINumberStatusPendingToolTipWithLink = Ie));
  },
  226,
);
