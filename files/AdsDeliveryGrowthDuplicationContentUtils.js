__d(
  "AdsDeliveryGrowthDuplicationContentUtils",
  [
    "StandardEventsDetails",
    "enumObjectKeys",
    "firstx",
    "isTruthy",
    "nullthrows",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (e === null)
        return r("observeRuntimeType")(
          null,
          "AdsDeliveryGrowthDuplicationContentUtils.getEventNameFromPromotedObjects.return",
        );
      var t = Object.values(r("nullthrows")(e)),
        n = new Set(
          t
            .map(function (e) {
              return e == null ? void 0 : e.custom_event_type;
            })
            .filter(function (e) {
              return e;
            }),
        );
      if (n.size !== 1)
        return r("observeRuntimeType")(
          null,
          "AdsDeliveryGrowthDuplicationContentUtils.getEventNameFromPromotedObjects.return",
        );
      var o = r("firstx")(n.values());
      return o == null
        ? r("observeRuntimeType")(
            null,
            "AdsDeliveryGrowthDuplicationContentUtils.getEventNameFromPromotedObjects.return",
          )
        : r("observeRuntimeType")(
            s(o),
            "AdsDeliveryGrowthDuplicationContentUtils.getEventNameFromPromotedObjects.return",
          );
    }
    function s(e) {
      var t = r("enumObjectKeys")(r("StandardEventsDetails")).find(
        function (t) {
          return r("StandardEventsDetails")[t].custom_event_type === e;
        },
      );
      return r("isTruthy")(t) ? r("StandardEventsDetails")[t].name : null;
    }
    ((l.getEventNameFromPromotedObjects = e),
      (l.getEventNameFromCustomEvent = s));
  },
  98,
);
