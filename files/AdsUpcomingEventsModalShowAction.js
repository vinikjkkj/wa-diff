__d(
  "AdsUpcomingEventsModalShowAction",
  [
    "AdsUpcomingEventsModalProvider",
    "AdsUpcomingEventsModalReducerPlugins",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsUpcomingEventsModalReducerPlugins").onOpen,
            n("AdsUpcomingEventsModalProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsUpcomingEventsModalShowActionPlugin",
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
