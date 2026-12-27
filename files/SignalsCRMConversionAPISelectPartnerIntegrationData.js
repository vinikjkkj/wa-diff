__d(
  "SignalsCRMConversionAPISelectPartnerIntegrationData",
  [
    "fbt",
    "SalesforceUpsellUtils",
    "SignalsCRMConversionAPISelectPartnerIntegrationTypes",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = s._(/*BTDS*/ ""),
      u = s._(/*BTDS*/ ""),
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
      b =
        "https://docs.tealium.com/server-side-connectors/facebook-conversions-connector/#send-crm-capi-event",
      v = function (n) {
        switch (n) {
          case o("SignalsCRMConversionAPISelectPartnerIntegrationTypes")
            .PartnerIntegrationTypes.LEADSBRIDGE:
            return {
              CTA_BASE_URL: "https://app.leadsbridge.com/",
              DESCRIPTION: _,
              HELP_URL:
                "https://help.leadsbridge.com/s/article/how-to-build-conversion-leads-bridge",
              NAME: "LeadsBridge",
              SPECIAL_LEARN_MORE_URL:
                "https://leadsbridge.com/partnerships/facebook-leadsbridge/",
            };
          case o("SignalsCRMConversionAPISelectPartnerIntegrationTypes")
            .PartnerIntegrationTypes.ZAPIER:
            return {
              CTA_BASE_URL: "https://zapier.com/",
              DESCRIPTION: p,
              HELP_URL:
                "https://developers.facebook.com/docs/marketing-api/conversions-api/conversion-leads-integration/zapier",
              NAME: "Zapier",
            };
          case o("SignalsCRMConversionAPISelectPartnerIntegrationTypes")
            .PartnerIntegrationTypes.MAKE:
            return {
              CTA_BASE_URL:
                "https://www.make.com/en/integrations/facebook-conversion-leads?utm_source=meta&utm_medium=partner&utm_campaign=meta-partner-program",
              DESCRIPTION: m,
              HELP_URL:
                "https://www.make.com/en/help/app/facebook-conversion-leads",
              NAME: "Make",
            };
          case o("SignalsCRMConversionAPISelectPartnerIntegrationTypes")
            .PartnerIntegrationTypes.LEADCONNECTOR:
            return {
              CTA_BASE_URL: "https://app.leadconnectorhq.com/",
              HELP_URL:
                "https://help.gohighlevel.com/support/solutions/articles/48001233833-facebook-conversion-leads-walkthrough",
              NAME: "LeadConnector",
            };
          case o("SignalsCRMConversionAPISelectPartnerIntegrationTypes")
            .PartnerIntegrationTypes.DATAHASH:
            return {
              CTA_BASE_URL: "https://www.datahash.com/",
              DESCRIPTION: d,
              HELP_URL:
                "https://www.datahash.com/docs/meta-conversion-leads-implementations/",
              NAME: "DataHash",
            };
          case o("SignalsCRMConversionAPISelectPartnerIntegrationTypes")
            .PartnerIntegrationTypes.HUBSPOT:
            return {
              CTA_BASE_URL: "https://app.hubspot.com/l/ads/events",
              DESCRIPTION: e,
              HELP_URL:
                "https://knowledge.hubspot.com/ads/share-event-and-website-data-with-facebook-with-the-conversions-api",
              NAME: "HubSpot",
              SPECIAL_LEARN_MORE_URL:
                "https://www.youtube.com/watch?v=jRX1SAzq_Ag",
            };
          case o("SignalsCRMConversionAPISelectPartnerIntegrationTypes")
            .PartnerIntegrationTypes.HUBSPOT_VIA_META:
            return {
              CTA_BASE_URL: "",
              DESCRIPTION: u,
              HELP_URL: "",
              NAME: "HubSpot on Meta",
            };
          case o("SignalsCRMConversionAPISelectPartnerIntegrationTypes")
            .PartnerIntegrationTypes.ZOHO:
            return {
              CTA_BASE_URL:
                "https://marketplace.zoho.com/app/crm/leadchain-for-zoho-crm",
              HELP_URL: "https://help.zoho.com/portal/kb/zoho-lead-chain",
              NAME: "Zoho",
              SPECIAL_LEARN_MORE_URL:
                "https://help.zoho.com/portal/kb/zoho-lead-chain",
            };
          case o("SignalsCRMConversionAPISelectPartnerIntegrationTypes")
            .PartnerIntegrationTypes.PRIVYR:
            return {
              CTA_BASE_URL:
                "https://web.privyr.com/account/facebook-conversion-api",
              HELP_URL:
                " https://help.privyr.com/knowledge-base/facebook-conversions-api",
              NAME: "Privyr",
            };
          case o("SignalsCRMConversionAPISelectPartnerIntegrationTypes")
            .PartnerIntegrationTypes.STAPE:
            return {
              CTA_BASE_URL: "https://stape.io/apps#crm",
              DESCRIPTION: c,
              HELP_URL:
                "https://help.stape.io/.../21007121314333-Meta-CAPI-for-CRMs",
              NAME: "Stape",
            };
          case o("SignalsCRMConversionAPISelectPartnerIntegrationTypes")
            .PartnerIntegrationTypes.SALESFORCE_DATA_CLOUD:
            return {
              CTA_BASE_URL: o("SalesforceUpsellUtils")
                .SALESFORCE_DATA_CLOUD_INSTALL_GUIDE_URL,
              DESCRIPTION: f,
              HELP_URL: o("SalesforceUpsellUtils")
                .SALESFORCE_DATA_CLOUD_INSTALL_GUIDE_URL,
              NAME: "Salesforce Data Cloud",
            };
          case o("SignalsCRMConversionAPISelectPartnerIntegrationTypes")
            .PartnerIntegrationTypes.SALESFORCE_APPEXCHANGE:
            return {
              CTA_BASE_URL: o(
                "SalesforceUpsellUtils",
              ).getSalesforceAppExchangeInstallURL(),
              DESCRIPTION: g,
              HELP_URL: o("SalesforceUpsellUtils")
                .SALESFORCE_APPEXCHANGE_HELP_URL,
              NAME: "Salesforce Conversion Leads",
            };
          case o("SignalsCRMConversionAPISelectPartnerIntegrationTypes")
            .PartnerIntegrationTypes.SALESFORCE_WEBHOOK:
            return {
              CTA_BASE_URL:
                "https://login.salesforce.com/?ec=302&startURL=%2Flightning%2Fsetup%2FWorkflowOutboundMessaging%2Fhome",
              DESCRIPTION: h,
              HELP_URL:
                "https://developers.facebook.com/docs/marketing-api/conversions-api/conversion-leads-integration/",
              NAME: "Salesforce Webhooks",
            };
          case o("SignalsCRMConversionAPISelectPartnerIntegrationTypes")
            .PartnerIntegrationTypes.RD_STATION:
            return {
              CTA_BASE_URL:
                "https://ajuda.rdstation.com/s/article/Configure-a-API-Capi-CRM-do-Meta-Ads-no-RD-Station-Marketing",
              HELP_URL:
                "https://ajuda.rdstation.com/s/article/Configure-a-API-Capi-CRM-do-Meta-Ads-no-RD-Station-Marketing",
              NAME: "RD Station",
            };
          case o("SignalsCRMConversionAPISelectPartnerIntegrationTypes")
            .PartnerIntegrationTypes.BLOTOUT:
            return {
              CTA_BASE_URL: "https://smblead.ai/meta",
              DESCRIPTION: y,
              HELP_URL: "https://smblead.ai/meta",
              NAME: "Blotout",
            };
          case o("SignalsCRMConversionAPISelectPartnerIntegrationTypes")
            .PartnerIntegrationTypes.GOOGLE_SHEETS:
            return {
              CTA_BASE_URL: "https://docs.google.com/",
              HELP_URL: "https://docs.google.com/",
              NAME: "Google Sheets",
            };
          case o("SignalsCRMConversionAPISelectPartnerIntegrationTypes")
            .PartnerIntegrationTypes.TEALIUM:
            return {
              CTA_BASE_URL: b,
              DESCRIPTION: C,
              HELP_URL: b,
              NAME: "Tealium",
            };
        }
      };
    l.getCRMPartnerIntegrationData = v;
  },
  226,
);
