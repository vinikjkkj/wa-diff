__d(
  "AdsEventsManagerSGWNavigationHelper",
  [
    "AdsEventsManagerRouteName",
    "AdsEventsManagerUpdatePixelIDAction",
    "AdsInterfacesRouter",
    "AhpGatewayProductParam",
    "PartnerIntegrationSelectedPixelIDAction",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.pixelID,
        n = e.gatewaySelectedFlavor,
        a = e.gatewayType,
        l =
          a === void 0
            ? o("AhpGatewayProductParam").AhpGatewayProductParam
                .CONVERSIONS_API_GATEWAY
            : a,
        s = e.setSelectedDatasourceID;
      (t != null &&
        (r("AdsEventsManagerUpdatePixelIDAction").dispatch(
          { pixelID: t },
          {
            line: "36",
            module: "AdsEventsManagerSGWNavigationHelper.js",
            moduleID: i.id,
          },
        ),
        s != null && s(t)),
        r("PartnerIntegrationSelectedPixelIDAction").dispatch(
          { pixelID: null },
          {
            line: "43",
            module: "AdsEventsManagerSGWNavigationHelper.js",
            moduleID: i.id,
          },
        ));
      var u = r("AdsInterfacesRouter").get(),
        c = n == null ? {} : { gateway_selected_flavor: n },
        d = t == null ? c : babelHelpers.extends({}, c, { pixel_id: t }),
        m = window.location.hash.slice(1);
      u.navigateTo(
        r("AdsEventsManagerRouteName").GATEWAY_ONBOARDING,
        babelHelpers.extends({}, d, { gateway_type: l }),
        m !== "" ? { fragment: m } : void 0,
      );
    }
    l.navigateToGatewayOnboardingPage = e;
  },
  98,
);
