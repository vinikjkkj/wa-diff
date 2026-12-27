__d(
  "AdsEventsManagerMarketerAssessmentSingleEventBottomSheetToggleAction",
  [
    "AdsEventsManagerMarketerAssessmentSingleEventBottomSheetDataProvider",
    "AdsEventsManagerMarketerAssessmentSingleEventBottomSheetToggleReducerPlugin",
    "Laminar",
    "vulture",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n(
              "AdsEventsManagerMarketerAssessmentSingleEventBottomSheetToggleReducerPlugin",
            ),
            n(
              "AdsEventsManagerMarketerAssessmentSingleEventBottomSheetDataProvider",
            ),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsEventsManagerMarketerAssessmentSingleEventBottomSheetToggleActionPlugin",
      void 0,
      function () {
        return r("vulture")("F2mgm9D81nXuJ_4ggkxcjtRM1gI=");
      },
      function (e) {
        return function (n, r) {
          e(n, r);
        };
      },
    );
    i.exports = e;
  },
  34,
);
