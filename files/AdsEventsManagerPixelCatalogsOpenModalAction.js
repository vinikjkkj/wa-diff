__d(
  "AdsEventsManagerPixelCatalogsOpenModalAction",
  [
    "AdsEventsManagerPixelCatalogsDataProvider",
    "AdsEventsManagerPixelCatalogsToggleModalReducerPlugins",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsEventsManagerPixelCatalogsToggleModalReducerPlugins")
              .onModalOpen,
            n("AdsEventsManagerPixelCatalogsDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsEventsManagerPixelCatalogsOpenModalActionPlugin",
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
