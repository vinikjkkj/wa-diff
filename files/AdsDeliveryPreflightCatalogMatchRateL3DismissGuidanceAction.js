__d(
  "AdsDeliveryPreflightCatalogMatchRateL3DismissGuidanceAction",
  [
    "AdsDeliveryPreflightCatalogMatchRateL3DismissGuidanceReducerPlugin",
    "AdsDeliveryPreflightGuidanceDismissalProvider",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n(
              "AdsDeliveryPreflightCatalogMatchRateL3DismissGuidanceReducerPlugin",
            ),
            n("AdsDeliveryPreflightGuidanceDismissalProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsDeliveryPreflightCatalogMatchRateL3DismissGuidanceActionPlugin",
      void 0,
      void 0,
      function (e) {
        return function (n, r) {
          e(n, r);
        };
      },
    );
    a.exports = e;
  },
  null,
);
