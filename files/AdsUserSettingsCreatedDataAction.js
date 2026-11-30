__d(
  "AdsUserSettingsCreatedDataAction",
  [
    "AdsAccountSettingsIdAdsUserSettingsCreatedDataReducerPlugin",
    "AdsAccountSettingsIdProvider",
    "AdsUserProvider",
    "AdsUserSettingsCreatedDataReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsAccountSettingsIdAdsUserSettingsCreatedDataReducerPlugin"),
            n("AdsAccountSettingsIdProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsUserSettingsCreatedDataReducerPlugin"),
            n("AdsUserProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "USER_SETTINGS.CREATED",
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
