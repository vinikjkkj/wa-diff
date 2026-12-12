__d(
  "WAWebVoipVideoEffectsModelCounters",
  ["WAWebVoipBackgroundSegmentationSize", "WAWebVoipVideoEffectsODS"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 112;
    function s(t) {
      t == null || t >= o("WAWebVoipBackgroundSegmentationSize").FULL_SHORT_SIDE
        ? o("WAWebVoipVideoEffectsODS").logVideoEffects("model_size_full")
        : t >= e
          ? o("WAWebVoipVideoEffectsODS").logVideoEffects("model_size_medium")
          : o("WAWebVoipVideoEffectsODS").logVideoEffects("model_size_small");
    }
    function u(e) {
      e != null &&
        (e < 15
          ? o("WAWebVoipVideoEffectsODS").logVideoEffects("warm_up_under_15")
          : e <= 25
            ? o("WAWebVoipVideoEffectsODS").logVideoEffects("warm_up_15_to_25")
            : e <= 40
              ? o("WAWebVoipVideoEffectsODS").logVideoEffects(
                  "warm_up_25_to_40",
                )
              : e <= 55
                ? o("WAWebVoipVideoEffectsODS").logVideoEffects(
                    "warm_up_40_to_55",
                  )
                : o("WAWebVoipVideoEffectsODS").logVideoEffects(
                    "warm_up_over_55",
                  ));
    }
    ((l.countModelSize = s), (l.countFullSizeWarmUp = u));
  },
  98,
);
