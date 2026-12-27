__d(
  "WhatsAppUtilityIntegrationUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "commercepartnerhub.com",
      l = [
        "whatsapp_business_management",
        "business_management",
        "whatsapp_business_messaging",
      ];
    function s(t) {
      return t.getDomain().endsWith(e);
    }
    var u = "v22.0";
    ((i.COMMERCE_PARTNER_HUB_DOMAIN = e),
      (i.DEFAULT_SCOPES = l),
      (i.isCommercePartnerHubURI = s),
      (i.API_VERSION = u));
  },
  66,
);
