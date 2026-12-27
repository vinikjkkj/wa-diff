__d(
  "SignalsCRMConversionAPISelectPartnerIntegrationTypes",
  ["$InternalEnum"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum").Mirrored([
        "ZAPIER",
        "LEADSBRIDGE",
        "MAKE",
        "LEADCONNECTOR",
        "DATAHASH",
        "HUBSPOT",
        "HUBSPOT_VIA_META",
        "ZOHO",
        "PRIVYR",
        "STAPE",
        "SALESFORCE_APPEXCHANGE",
        "SALESFORCE_DATA_CLOUD",
        "SALESFORCE_WEBHOOK",
        "RD_STATION",
        "BLOTOUT",
        "GOOGLE_SHEETS",
        "TEALIUM",
      ]),
      s = {};
    ((s.zapier = { integrationType: e.ZAPIER, onboardingType: "ZAPIER" }),
      (s.make = { integrationType: e.MAKE, onboardingType: "MAKE" }),
      (s.leadsbridge = {
        integrationType: e.LEADSBRIDGE,
        onboardingType: "LEADSBRIDGE_V2",
      }),
      (s.leadconnector = {
        integrationType: e.LEADCONNECTOR,
        onboardingType: "LEADCONNECTOR",
      }),
      (s.datahash = {
        integrationType: e.DATAHASH,
        onboardingType: "DATAHASH",
      }),
      (s.hubspot = { integrationType: e.HUBSPOT, onboardingType: "HUBSPOT" }),
      (s.meta = {
        integrationType: e.HUBSPOT_VIA_META,
        onboardingType: "HUBSPOT_VIA_META",
      }),
      (s.zoho = { integrationType: e.ZOHO, onboardingType: "ZOHO" }),
      (s.privyr = { integrationType: e.PRIVYR, onboardingType: "PRIVYR" }),
      (s.stape = { integrationType: e.STAPE, onboardingType: "STAPE" }),
      (s["salesforce data cloud"] = {
        integrationType: e.SALESFORCE_DATA_CLOUD,
        onboardingType: "SALESFORCE_DATA_CLOUD",
      }),
      (s["salesforce appexchange"] = {
        integrationType: e.SALESFORCE_APPEXCHANGE,
        onboardingType: "SALESFORCE_APPEXCHANGE",
      }),
      (s["salesforce webhook"] = {
        integrationType: e.SALESFORCE_WEBHOOK,
        onboardingType: "SALESFORCE_WEBHOOK",
      }),
      (s["rd station"] = {
        integrationType: e.RD_STATION,
        onboardingType: "RD_STATION",
      }),
      (s.blotout = { integrationType: e.BLOTOUT, onboardingType: "BLOTOUT" }),
      (s["google sheets"] = {
        integrationType: e.GOOGLE_SHEETS,
        onboardingType: "GSHEETS",
      }),
      (s.tealium = { integrationType: e.TEALIUM, onboardingType: "TEALIUM" }));
    var u = {};
    ((u.LEADSBRIDGE_V2 = e.LEADSBRIDGE),
      (u.ZAPIER = e.ZAPIER),
      (u.MAKE = e.MAKE),
      (u.LEADCONNECTOR = e.LEADCONNECTOR),
      (u.DATAHASH = e.DATAHASH),
      (u.PRIVYR = e.PRIVYR),
      (u.STAPE = e.STAPE),
      (u.SALESFORCE_DATA_CLOUD = e.SALESFORCE_DATA_CLOUD),
      (u.HUBSPOT = e.HUBSPOT),
      (u.HUBSPOT_VIA_META = e.HUBSPOT_VIA_META),
      (u.ZOHO = e.ZOHO),
      (u.SALESFORCE_APPEXCHANGE = e.SALESFORCE_APPEXCHANGE),
      (u.SALESFORCE_WEBHOOK = e.SALESFORCE_WEBHOOK),
      (u.RD_STATION = e.RD_STATION),
      (u.BLOTOUT = e.BLOTOUT),
      (u.TEALIUM = e.TEALIUM));
    var c = function (t) {
        var e;
        return (e = u[t]) != null ? e : null;
      },
      d = function (t) {
        return t === "DIRECT" || t === "HUBSPOT_VIA_META";
      },
      m = function (t) {
        if (t == null) return null;
        var e = t.toLowerCase();
        return e in s ? s[e].integrationType : null;
      },
      p = function (t) {
        var e, n;
        if (t == null) return null;
        var r = t.toLowerCase();
        return (e = (n = s[r]) == null ? void 0 : n.onboardingType) != null
          ? e
          : null;
      };
    ((l.PartnerIntegrationTypes = e),
      (l.integrationTypeToPartnerIntegrationType = c),
      (l.isSetUpInsideMeta = d),
      (l.partnerIntegrationStringToPartnerIntegrationType = m),
      (l.convertPartnerNameToIntegrationType = p));
  },
  98,
);
