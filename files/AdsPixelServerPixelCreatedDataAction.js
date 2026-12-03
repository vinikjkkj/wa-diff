__d(
  "AdsPixelServerPixelCreatedDataAction",
  [
    "AdsPixelProvider",
    "AdsPixelServerUpdatePixelsDataReducerPlugins",
    "Laminar",
    "SignalsConversionAdAccountPixelCreatedReducerPlugin",
    "SignalsConversionAdAccountPixelDataProvider",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsPixelServerUpdatePixelsDataReducerPlugins")
              .AdsPixelServerPixelCreatedDataReducerPlugin,
            n("AdsPixelProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("SignalsConversionAdAccountPixelCreatedReducerPlugin"),
            n("SignalsConversionAdAccountPixelDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "PIXEL_CREATED",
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
