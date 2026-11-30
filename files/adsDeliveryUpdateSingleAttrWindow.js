__d(
  "adsDeliveryUpdateSingleAttrWindow",
  [
    "AccountAttributionEvent",
    "AdsAPIOptimizationGoals",
    "AdvertiserSiloedValueOptimizationGoalGating",
    "adsDeliveryUpdateClickThroughAttributionWindow",
    "adsDeliveryUpdateEngagedVideoViewAttributionWindow",
    "adsDeliveryUpdateViewThroughAttributionWindow",
    "immutable",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, a) {
      return o(
        "AdvertiserSiloedValueOptimizationGoalGating",
      ).isAdvertiserSiloedValueOptimizationGoalEnabled() &&
        (a == null ||
          a === r("AdsAPIOptimizationGoals").ADVERTISER_SILOED_VALUE ||
          !r("justknobx")._("8368"))
        ? r("immutable").fromJS([])
        : t === r("AccountAttributionEvent").CLICK_THROUGH
          ? r("immutable").fromJS(
              r("adsDeliveryUpdateClickThroughAttributionWindow")(e, n),
            )
          : t === r("AccountAttributionEvent").ENGAGED_VIDEO_VIEW
            ? r("immutable").fromJS(
                r("adsDeliveryUpdateEngagedVideoViewAttributionWindow")(e, n),
              )
            : r("immutable").fromJS(
                r("adsDeliveryUpdateViewThroughAttributionWindow")(e, n),
              );
    }
    l.default = e;
  },
  98,
);
