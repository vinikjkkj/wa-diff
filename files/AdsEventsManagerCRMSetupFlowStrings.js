__d(
  "AdsEventsManagerCRMSetupFlowStrings",
  [
    "fbt",
    "ix",
    "GeoPill.react",
    "GeoTooltip.react",
    "SignalsCRMConversionAPISelectPartnerIntegrationData",
    "SignalsCRMConversionAPISelectPartnerIntegrationTypes",
    "SignalsCRMConversionAPISetupActions",
    "react",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c = e || (e = o("react"));
    function d() {
      return c.jsx(r("GeoTooltip.react"), { content: s._(/*BTDS*/ "") });
    }
    d.displayName = d.name + " [from " + i.id + "]";
    var m = Object.freeze({
        BENEFITS_HEADER: s._(/*BTDS*/ ""),
        BENEFITS_ITEM_1: s._(/*BTDS*/ ""),
        BENEFITS_ITEM_3: s._(/*BTDS*/ ""),
        BENEFITS_ITEM_4: s._(/*BTDS*/ ""),
        BENEFITS_ITEM_5: s._(/*BTDS*/ ""),
        OVERVIEW_TITLE: s._(/*BTDS*/ ""),
      }),
      p = Object.freeze({
        AI_ASSIST_AVAILABLE_PILL: s._(/*BTDS*/ ""),
        BACK_BUTTON_LABEL: s._(/*BTDS*/ ""),
        CLOSE_BUTTON_LABEL: s._(/*BTDS*/ ""),
        CONNECT_MANUALLY: s._(/*BTDS*/ ""),
        CONNECT_TITLE: s._(/*BTDS*/ ""),
        CRM_3RD_PARTY_INTEGRATION_DESCRIPTION: s._(/*BTDS*/ ""),
        CRM_CAPI_G_INTEGRATION_DESCRIPTION: s._(/*BTDS*/ ""),
        CRM_DIRECT_INTEGRATION_DESCRIPTION: s._(/*BTDS*/ ""),
        CRM_DIRECT_INTEGRATION_TITLE_TAIL: s._(/*BTDS*/ ""),
        DO_THE_CODE_MANUALLY_YOURSELF_DESCRIPTION: s._(/*BTDS*/ ""),
        HUBSPOT_ON_HUBSPOT_DESCRIPTION: s._(/*BTDS*/ ""),
        HUBSPOT_ON_HUBSPOT_TITLE: s._(/*BTDS*/ ""),
        HUBSPOT_ON_META_TITLE: s._(/*BTDS*/ ""),
        INSTANT_FORM_ONLY: s._(/*BTDS*/ ""),
        INSTANT_FORM_ONLY_WARNING_DESCRIPTION: s._(/*BTDS*/ ""),
        INSTANT_FORM_ONLY_WARNING_TITLE: s._(/*BTDS*/ ""),
        INVITE_A_DEVELOPER_DESCRIPTION: s._(/*BTDS*/ ""),
        INVITE_A_DEVELOPER_TITLE: s._(/*BTDS*/ ""),
        MORE_DETAILS: s._(/*BTDS*/ ""),
        MOST_POPULAR_PARTNERS: s._(/*BTDS*/ ""),
        NEXT_BUTTON_LABEL: s._(/*BTDS*/ ""),
        NO_PARTNERS_MATCH_DESCRIPTION: s._(/*BTDS*/ ""),
        NO_PARTNERS_MATCH_HEADING: s._(/*BTDS*/ ""),
        PII_UPSELL_MESSAGE: s._(/*BTDS*/ ""),
        RECOMMEND_CRM_PARTNER: s._(/*BTDS*/ ""),
        RECOMMENDED_PILL: s._(/*BTDS*/ ""),
        SEARCH_PARTNER_INPUT_PLACEHOLDER_LABEL: s._(/*BTDS*/ ""),
        SELECT_A_DATASET_TO_CONTINUE: s._(/*BTDS*/ ""),
        SELECT_A_PARTNER: s._(/*BTDS*/ ""),
        SELECT_A_PARTNER_AND_DATASET_TO_CONTINUE: s._(/*BTDS*/ ""),
        SELECT_A_PARTNER_DESCRIPTION: s._(/*BTDS*/ ""),
        SELECT_A_PARTNER_TO_CONTINUE: s._(/*BTDS*/ ""),
        UPLOAD_CSV_DESCRIPTION: s._(/*BTDS*/ ""),
        UPLOAD_CSV_TITLE: s._(/*BTDS*/ ""),
        ZAPIER_CARD_DESCRIPTION: s._(/*BTDS*/ ""),
      });
    function _(e) {
      return s._(/*BTDS*/ "", [s._param("partnerName", e)]);
    }
    function f(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("partnerName", c.jsx("strong", { children: e })),
        s._param("connectManuallyLink", t),
      ]);
    }
    f.displayName = f.name + " [from " + i.id + "]";
    function g(e) {
      if (e.description != null) return e.description;
      var t = o(
        "SignalsCRMConversionAPISelectPartnerIntegrationTypes",
      ).partnerIntegrationStringToPartnerIntegrationType(e.connectorName);
      if (t == null) return "";
      var n = o(
        "SignalsCRMConversionAPISelectPartnerIntegrationData",
      ).getCRMPartnerIntegrationData(t);
      return n.DESCRIPTION != null
        ? n.DESCRIPTION
        : e.isRecommended
          ? p.CRM_DIRECT_INTEGRATION_DESCRIPTION
          : p.CRM_3RD_PARTY_INTEGRATION_DESCRIPTION;
    }
    function h(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("partnerName", e),
        s._param("connectorName", t),
      ]);
    }
    h.displayName = h.name + " [from " + i.id + "]";
    var y = function () {
        return s._(/*BTDS*/ "", [
          s._param(
            "integration_recommendation",
            c.jsx(r("GeoPill.react"), {
              label: "Recommended integration",
              status: "interactive",
              value: "Recommended",
            }),
          ),
        ]);
      },
      C = Object.freeze({ GET_PIXEL_LIST_ERROR: s._(/*BTDS*/ "") }),
      b = Object.freeze({ CONTENT: s._(/*BTDS*/ "") }),
      v = Object.freeze({
        CHECKBOX_LABEL: s._(/*BTDS*/ ""),
        EMAIL_INPUT_PLACEHOLDER: s._(/*BTDS*/ ""),
        MANUALLY_IMPLEMENT_CARD_DESCRIPTION: s._(/*BTDS*/ ""),
        MANUALLY_IMPLEMENT_CARD_TITLE: s._(/*BTDS*/ ""),
        OPEN_GUIDE_LINK_TEXT: s._(/*BTDS*/ ""),
        PREVIEW_EMAIL_LINK_TEXT: s._(/*BTDS*/ ""),
        SEND_EMAIL_BODY: s._(/*BTDS*/ ""),
        SEND_EMAIL_FAIL_BODY: s._(/*BTDS*/ ""),
        SEND_EMAIL_FAIL_TITLE: s._(/*BTDS*/ ""),
        SEND_INSTRUCTIONS_CARD_DESCRIPTION: s._(/*BTDS*/ ""),
        SEND_INSTRUCTIONS_CARD_TITLE: s._(/*BTDS*/ ""),
        TO: s._(/*BTDS*/ "", [
          s._implicitParam(
            "=m0",
            c.jsx("strong", { children: s._(/*BTDS*/ "") }),
          ),
        ]),
      }),
      S = Object.freeze({
        CHECKBOX_LABEL: s._(/*BTDS*/ ""),
        EMAIL_INPUT_PLACEHOLDER: s._(/*BTDS*/ ""),
        MANUALLY_IMPLEMENT_CARD_DESCRIPTION: s._(/*BTDS*/ ""),
        MANUALLY_IMPLEMENT_CARD_TITLE: s._(/*BTDS*/ ""),
        MODAL_TITLE: s._(/*BTDS*/ ""),
        OPEN_GUIDE_LINK_TEXT: s._(/*BTDS*/ ""),
        SEE_INSTRUCTIONS_DESCRIPTION: s._(/*BTDS*/ ""),
        SEND_BUTTON_LABEL: s._(/*BTDS*/ ""),
        SEND_EMAIL_FAIL_BODY: s._(/*BTDS*/ ""),
        SEND_EMAIL_FAIL_TITLE: s._(/*BTDS*/ ""),
        SEND_INSTRUCTIONS_CARD_DESCRIPTION: s._(/*BTDS*/ ""),
        SEND_INSTRUCTIONS_CARD_TITLE: s._(/*BTDS*/ ""),
        TO: s._(/*BTDS*/ "", [
          s._implicitParam(
            "=m0",
            c.jsx("strong", { children: s._(/*BTDS*/ "") }),
          ),
        ]),
      }),
      R = Object.freeze({
        LINK_LABEL: s._(/*BTDS*/ ""),
        PIXEL_SEARCH_BAR_PLACEHOLDER: s._(/*BTDS*/ ""),
        SEARCH_BAR_ASSET: u("719447"),
        SELECT_DESCRIPTION: s._(/*BTDS*/ ""),
        SUBTITLE: s._(/*BTDS*/ ""),
        TITLE: s._(/*BTDS*/ "", [s._param("Tooltip icon", d())]),
      }),
      L = Object.freeze({
        CONNECT_CRM: s._(/*BTDS*/ ""),
        CREATE_PIXEL: s._(/*BTDS*/ ""),
        DEFINE_FUNNEL: s._(/*BTDS*/ ""),
      }),
      E = Object.freeze({
        CONNECT_CRM: s._(/*BTDS*/ ""),
        CREATE_PIXEL: s._(/*BTDS*/ ""),
        DEFINE_FUNNEL: s._(/*BTDS*/ ""),
      }),
      k = Object.freeze({
        CONNECT_CRM: s._(/*BTDS*/ ""),
        CREATE_PIXEL: s._(/*BTDS*/ ""),
        DEFINE_FUNNEL: s._(/*BTDS*/ ""),
      }),
      I = Object.freeze({
        CONNECT_CRM: s._(/*BTDS*/ ""),
        CREATE_PIXEL: s._(/*BTDS*/ "", [s._param("Tooltip icon", d())]),
        DEFINE_FUNNEL: s._(/*BTDS*/ ""),
      }),
      T = Object.freeze({
        DISABLE_PARTNER_INTEGRATION_BUTTON_TOOLTIP: s._(/*BTDS*/ ""),
        MANUAL_INSTALL_SSAPI_BUTTON_LABEL: s._(/*BTDS*/ ""),
        MANUAL_INSTALL_SSAPI_TITLE: s._(/*BTDS*/ ""),
        S2S_SET_UP_MODAL_HEADING: s._(/*BTDS*/ ""),
        SSAPI_PARTNER_INTEGRATION_BUTTON_LABEL: s._(/*BTDS*/ ""),
        SSAPI_PARTNER_INTEGRATION_TITLE: s._(/*BTDS*/ ""),
        SSAPISetupSubtitle: s._(/*BTDS*/ ""),
        getSSAPIManualSetupDescription: function () {
          return s._(/*BTDS*/ "");
        },
        getSSAPIPISetupDescription: function () {
          return s._(/*BTDS*/ "");
        },
      }),
      D = Object.freeze({
        DISABLE_PARTNER_INTEGRATION_BUTTON_TOOLTIP: s._(/*BTDS*/ ""),
        MANUAL_INSTALL_SSAPI_BUTTON_LABEL: s._(/*BTDS*/ ""),
        MANUAL_INSTALL_SSAPI_TITLE: s._(/*BTDS*/ ""),
        S2S_SET_UP_MODAL_HEADING: s._(/*BTDS*/ ""),
        SSAPI_PARTNER_INTEGRATION_BUTTON_LABEL: s._(/*BTDS*/ ""),
        SSAPI_PARTNER_INTEGRATION_TITLE: s._(/*BTDS*/ ""),
        SSAPISetupSubtitle: s._(/*BTDS*/ ""),
        getSSAPIManualSetupDescription: function () {
          return s._(/*BTDS*/ "");
        },
        getSSAPIPISetupDescription: function () {
          return s._(/*BTDS*/ "");
        },
      }),
      x = [
        {
          description: I.CREATE_PIXEL,
          icon: u("1585336"),
          title: E.CREATE_PIXEL,
        },
        {
          description: I.CONNECT_CRM,
          icon: u("1614593"),
          title: E.CONNECT_CRM,
        },
        {
          description: I.DEFINE_FUNNEL,
          icon: u("1599091"),
          title: E.DEFINE_FUNNEL,
        },
      ],
      $ = [
        {
          description: k.CREATE_PIXEL,
          icon: u("396622"),
          title: L.CREATE_PIXEL,
        },
        { description: k.CONNECT_CRM, icon: u("396622"), title: L.CONNECT_CRM },
        {
          description: k.DEFINE_FUNNEL,
          icon: u("1599090"),
          title: L.DEFINE_FUNNEL,
        },
      ],
      P = Object.freeze({
        DESCRIPTION: s._(/*BTDS*/ ""),
        HEADING: s._(/*BTDS*/ ""),
        LINK_LABEL: s._(/*BTDS*/ ""),
        LINK_ONCLICK: o("SignalsCRMConversionAPISetupActions")
          .openSendingEmailModal,
      }),
      N = Object.freeze({
        DESCRIPTION: s._(/*BTDS*/ ""),
        HEADING: s._(/*BTDS*/ ""),
      }),
      M = Object.freeze({
        DESCRIPTION: s._(/*BTDS*/ ""),
        DIRECT_DESCRIPTION: s._(/*BTDS*/ ""),
        DIRECT_HEADING: s._(/*BTDS*/ ""),
        HEADING: s._(/*BTDS*/ ""),
        PLUGIN_DESCRIPTION: s._(/*BTDS*/ ""),
        PLUGIN_HEADING: s._(/*BTDS*/ ""),
        RECOMMENDED_PILL_LABEL: s._(/*BTDS*/ ""),
        RECOMMENDED_PILL_VALUE: s._(/*BTDS*/ ""),
        TITLE: s._(/*BTDS*/ ""),
        TITLE_V2: s._(/*BTDS*/ ""),
      }),
      w = Object.freeze({
        POST_SUBMISSION_CONTINUE_BUTTON: s._(/*BTDS*/ ""),
        POST_SUBMISSION_EM_BUTTON: s._(/*BTDS*/ ""),
        REQUEST_SUPPORT_LINK: s._(/*BTDS*/ ""),
      }),
      A = Object.freeze({
        NEXT_BUTTON_TEXT: s._(/*BTDS*/ ""),
        TITLE: s._(/*BTDS*/ ""),
      });
    ((l.OverviewV2Content = m),
      (l.CRMConnectContent = p),
      (l.getAvailableConnections = _),
      (l.getCrmDetectionMessage = f),
      (l.getPartnerDescription = g),
      (l.getCRM3rdPartyIntegrationTitle = h),
      (l.CRM_ONBOARDING_V3_MANUAL_SETUP_HEADER = y),
      (l.CRMCreateContent = C),
      (l.CRMSettingNuxContent = b),
      (l.AssignMappingContent = v),
      (l.CRMConversionAPISendingInstructionContent = S),
      (l.CRMSelectPixelContent = R),
      (l.CRMSetupMethodContentPostZapier = T),
      (l.CRMSetupMethodContent = D),
      (l.OverviewStepV2Content = x),
      (l.LeadGenQualityOverviewStepContent = $),
      (l.CRMEventsTableEmptyStateContent = P),
      (l.CRMEventsTableEmptyStatePartnerContent = N),
      (l.CRMConnectionMethodContent = M),
      (l.CRMHelpFormContent = w),
      (l.CRMRequestSupportDialogueContent = A));
  },
  226,
);
