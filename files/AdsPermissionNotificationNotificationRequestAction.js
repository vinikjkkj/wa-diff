__d(
  "AdsPermissionNotificationNotificationRequestAction",
  [
    "AdsPermissionNotificationLastDeliveryDateProvider",
    "AdsPermissionNotificationLastDeliveryDateReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsPermissionNotificationLastDeliveryDateReducerPlugin"),
            n("AdsPermissionNotificationLastDeliveryDateProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsPermissionNotificationNotificationRequestActionPlugin",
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
