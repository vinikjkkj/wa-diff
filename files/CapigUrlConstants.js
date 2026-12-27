__d(
  "CapigUrlConstants",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "https://business.facebook.com/web_conversions_api",
      l = "https://www.facebook.com/business/help/1861378164396295",
      s = "https://business.facebook.com/conversions_api_gateway_demo";
    function u(e, t) {
      var n =
        "https://business.facebook.com/events_manager2/list/dataset/" +
        e +
        "/settings?settings_section=s2s_setup";
      return t != null ? n + "&act=" + t : n;
    }
    ((i.CAPIG_WEB_CONVERSIONS_API_URL = e),
      (i.CAPIG_LEARN_HOW_IT_WORKS_URL = l),
      (i.CAPIG_DEMO_SETTINGS_URL = s),
      (i.getCapigDatasetSettingsURL = u));
  },
  66,
);
