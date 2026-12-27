__d(
  "AhpGatewayProductParam",
  ["$InternalEnum", "AhpGatewayProduct"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum")({
      CONVERSIONS_API_GATEWAY: "conversions_api_gateway",
      CONVERSIONS_API_GATEWAY_TEST_DRIVE: "conversions_api_gateway_test_drive",
      SIGNALS_GATEWAY: "signals_gateway",
    });
    function s(t) {
      if (t == null) return null;
      switch (t) {
        case r("AhpGatewayProduct").CAPIG:
          return e.CONVERSIONS_API_GATEWAY;
        case r("AhpGatewayProduct").CAPIG_TESTDRIVE:
          return e.CONVERSIONS_API_GATEWAY_TEST_DRIVE;
        case r("AhpGatewayProduct").SGW:
          return e.SIGNALS_GATEWAY;
      }
    }
    ((l.AhpGatewayProductParam = e),
      (l.getAhpGatewayProductParamFromProduct = s));
  },
  98,
);
