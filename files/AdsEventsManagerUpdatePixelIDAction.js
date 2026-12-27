__d(
  "AdsEventsManagerUpdatePixelIDAction",
  [
    "AdsEventsManagerUpdatePixelIDDataProvider",
    "AdsEventsManagerUpdatePixelIDReducerPlugins",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsEventsManagerUpdatePixelIDReducerPlugins")
              .AdsEventsManagerUpdatePixelIDReducerPlugin,
            n("AdsEventsManagerUpdatePixelIDDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "UPDATE_PIXEL_ID",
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
