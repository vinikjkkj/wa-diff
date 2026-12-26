__d(
  "getWhatsAppManagerLink",
  [
    "AdsPERouterHelper",
    "XBizWebCometWhatsAppManagerOverviewControllerRouteBuilder",
    "XBizWebCometWhatsAppManagerPhoneNumbersControllerRouteBuilder",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var o,
        a = e,
        i = r("AdsPERouterHelper").getRouter(),
        l = (o = i == null ? void 0 : i.getQueryParams()) != null ? o : {},
        s = l.business_id;
      s != null && (a = s);
      var u = r(
        t === !0
          ? "XBizWebCometWhatsAppManagerPhoneNumbersControllerRouteBuilder"
          : "XBizWebCometWhatsAppManagerOverviewControllerRouteBuilder",
      );
      return u
        .buildUri(
          babelHelpers.extends({}, n != null ? { asset_id: n } : {}, {
            business_id: a != null ? a : "",
            nav_ref: "ads_manager_l1_mm_phone_display_name_status_link",
          }),
        )
        .toString();
    }
    l.default = e;
  },
  98,
);
