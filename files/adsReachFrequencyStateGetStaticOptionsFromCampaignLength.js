__d(
  "adsReachFrequencyStateGetStaticOptionsFromCampaignLength",
  [
    "AdsDeliveryPredictableOptionConstants",
    "AdsReachFrequencyEnvironment",
    "adsReachFrequencyStateGetFrequencyOption",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      switch (e) {
        case 1:
          if (!t) {
            var a;
            return [
              r("adsReachFrequencyStateGetFrequencyOption")(
                1,
                1,
                (a = o("AdsDeliveryPredictableOptionConstants"))
                  .OPTION_LABEL_DEPRECATED.STANDARD,
                a.OPTION_TOOLTIP_DEPRECATED.STANDARD,
              ),
              r("adsReachFrequencyStateGetFrequencyOption")(
                1,
                1,
                a.OPTION_LABEL_DEPRECATED.HIGH_REACH,
                a.OPTION_TOOLTIP_DEPRECATED.HIGH_REACH,
                !0,
              ),
              r("adsReachFrequencyStateGetFrequencyOption")(
                1,
                1,
                a.OPTION_LABEL_DEPRECATED.HIGH_FREQUENCY,
                a.OPTION_TOOLTIP_DEPRECATED.HIGH_FREQUENCY,
                !0,
              ),
            ];
          }
          return [
            r("adsReachFrequencyStateGetFrequencyOption")(
              1,
              1,
              o("AdsDeliveryPredictableOptionConstants").OPTION_LABEL_DEPRECATED
                .HIGH_REACH,
              o("AdsDeliveryPredictableOptionConstants")
                .OPTION_TOOLTIP_DEPRECATED.HIGH_REACH,
            ),
            r("adsReachFrequencyStateGetFrequencyOption")(
              1,
              1,
              o("AdsDeliveryPredictableOptionConstants").OPTION_LABEL_DEPRECATED
                .HIGH_FREQUENCY,
              o("AdsDeliveryPredictableOptionConstants")
                .OPTION_TOOLTIP_DEPRECATED.HIGH_FREQUENCY,
            ),
            r("adsReachFrequencyStateGetFrequencyOption")(
              1,
              1,
              o("AdsDeliveryPredictableOptionConstants").OPTION_LABEL_DEPRECATED
                .BALANCED,
              o("AdsDeliveryPredictableOptionConstants")
                .OPTION_TOOLTIP_DEPRECATED.STANDARD,
            ),
          ];
        case 2:
          if (!t) {
            var a;
            return [
              r("adsReachFrequencyStateGetFrequencyOption")(
                2,
                1,
                (a = o("AdsDeliveryPredictableOptionConstants"))
                  .OPTION_LABEL_DEPRECATED.STANDARD,
                a.OPTION_TOOLTIP_DEPRECATED.STANDARD,
              ),
              r("adsReachFrequencyStateGetFrequencyOption")(
                2,
                1,
                a.OPTION_LABEL_DEPRECATED.HIGH_REACH,
                a.OPTION_TOOLTIP_DEPRECATED.HIGH_REACH,
                !0,
              ),
              r("adsReachFrequencyStateGetFrequencyOption")(
                2,
                2,
                a.OPTION_LABEL_DEPRECATED.HIGH_FREQUENCY,
                a.OPTION_TOOLTIP_DEPRECATED.HIGH_FREQUENCY,
              ),
            ];
          }
          return [
            r("adsReachFrequencyStateGetFrequencyOption")(
              2,
              1,
              o("AdsDeliveryPredictableOptionConstants").OPTION_LABEL_DEPRECATED
                .HIGH_REACH,
              o("AdsDeliveryPredictableOptionConstants")
                .OPTION_TOOLTIP_DEPRECATED.HIGH_REACH,
            ),
            r("adsReachFrequencyStateGetFrequencyOption")(
              2,
              2,
              o("AdsDeliveryPredictableOptionConstants").OPTION_LABEL_DEPRECATED
                .HIGH_FREQUENCY,
              o("AdsDeliveryPredictableOptionConstants")
                .OPTION_TOOLTIP_DEPRECATED.HIGH_FREQUENCY,
            ),
            r("adsReachFrequencyStateGetFrequencyOption")(
              2,
              1,
              o("AdsDeliveryPredictableOptionConstants").OPTION_LABEL_DEPRECATED
                .BALANCED,
              o("AdsDeliveryPredictableOptionConstants")
                .OPTION_TOOLTIP_DEPRECATED.STANDARD,
            ),
          ];
        case 3:
        case 4:
        case 5:
        case 6:
          if (!t) {
            var a;
            return [
              r("adsReachFrequencyStateGetFrequencyOption")(
                e,
                2,
                (a = o("AdsDeliveryPredictableOptionConstants"))
                  .OPTION_LABEL_DEPRECATED.STANDARD,
                a.OPTION_TOOLTIP_DEPRECATED.STANDARD,
              ),
              r("adsReachFrequencyStateGetFrequencyOption")(
                e,
                1,
                a.OPTION_LABEL_DEPRECATED.HIGH_REACH,
                a.OPTION_TOOLTIP_DEPRECATED.HIGH_REACH,
              ),
              r("adsReachFrequencyStateGetFrequencyOption")(
                e,
                e,
                a.OPTION_LABEL_DEPRECATED.HIGH_FREQUENCY,
                a.OPTION_TOOLTIP_DEPRECATED.HIGH_FREQUENCY,
              ),
            ];
          }
          return [
            r("adsReachFrequencyStateGetFrequencyOption")(
              e,
              1,
              o("AdsDeliveryPredictableOptionConstants").OPTION_LABEL_DEPRECATED
                .HIGH_REACH,
              o("AdsDeliveryPredictableOptionConstants")
                .OPTION_TOOLTIP_DEPRECATED.HIGH_REACH,
            ),
            r("adsReachFrequencyStateGetFrequencyOption")(
              e,
              e < 7 ? e : 7,
              o("AdsDeliveryPredictableOptionConstants").OPTION_LABEL_DEPRECATED
                .HIGH_FREQUENCY,
              o("AdsDeliveryPredictableOptionConstants")
                .OPTION_TOOLTIP_DEPRECATED.HIGH_FREQUENCY,
            ),
            r("adsReachFrequencyStateGetFrequencyOption")(
              e,
              2,
              o("AdsDeliveryPredictableOptionConstants").OPTION_LABEL_DEPRECATED
                .BALANCED,
              o("AdsDeliveryPredictableOptionConstants")
                .OPTION_TOOLTIP_DEPRECATED.STANDARD,
            ),
          ];
        default:
          return r("AdsReachFrequencyEnvironment").isPlanner()
            ? o("AdsDeliveryPredictableOptionConstants")
                .DEFAULT_OPTIONS_LIST_PLANNER
            : n
              ? o("AdsDeliveryPredictableOptionConstants")
                  .DEFAULT_OPTIONS_LIST_VIDEO_VIEWS_DEPRECATED
              : t
                ? o("AdsDeliveryPredictableOptionConstants")
                    .DEFAULT_OPTIONS_LIST_FOR_AUCTION
                : o("AdsDeliveryPredictableOptionConstants")
                    .DEFAULT_OPTIONS_LIST_DEPRECATED;
      }
    }
    l.default = e;
  },
  98,
);
