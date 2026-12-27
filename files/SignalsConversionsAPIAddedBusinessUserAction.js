__d(
  "SignalsConversionsAPIAddedBusinessUserAction",
  [
    "Laminar",
    "SignalsConversionsAPIAddedBusinessUserDataProvider",
    "SignalsConversionsAPIAddedBusinessUserReducerPlugin",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("SignalsConversionsAPIAddedBusinessUserReducerPlugin"),
            n("SignalsConversionsAPIAddedBusinessUserDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "CONVERSIONS_API_MARKETER_ASSESSMENT.INVITED_NEW_USER_TO_BUSINESS",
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
