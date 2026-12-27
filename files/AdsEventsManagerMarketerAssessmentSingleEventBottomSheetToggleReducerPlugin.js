__d(
  "AdsEventsManagerMarketerAssessmentSingleEventBottomSheetToggleReducerPlugin",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          var e = n.eventName,
            r = n.isBottomSheetShown;
          return e != null
            ? babelHelpers.extends({}, t, n)
            : { eventName: null, isBottomSheetShown: r };
        },
      },
      l = e;
    i.default = l;
  },
  66,
);
