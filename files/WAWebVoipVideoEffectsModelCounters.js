__d(
  "WAWebVoipVideoEffectsModelCounters",
  ["WAWebVoipBackgroundSegmentationSize", "WAWebVoipVideoEffectsODS"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 112;
    function s(e) {
      o("WAWebVoipVideoEffectsODS").logVideoEffects(
        (function (e) {
          if (e === "full") return "model_size_full";
          if (e === "medium") return "model_size_medium";
          if (e === "small") return "model_size_small";
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              e,
          );
        })(m(e)),
      );
    }
    function u(e) {
      return (function (e) {
        if (e === "full") return "stopped_overloaded_full";
        if (e === "medium") return "stopped_overloaded_medium";
        if (e === "small") return "stopped_overloaded_small";
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(m(e));
    }
    function c(e) {
      var t = (function (e) {
        if (e === "medium") return "model_size_step_down_medium";
        if (e === "small") return "model_size_step_down_small";
        if (e === "full") return null;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(m(e));
      t != null && o("WAWebVoipVideoEffectsODS").logVideoEffects(t);
    }
    function d(e) {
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
    function m(t) {
      return t == null ||
        t >= o("WAWebVoipBackgroundSegmentationSize").FULL_SHORT_SIDE
        ? "full"
        : t >= e
          ? "medium"
          : "small";
    }
    ((l.countModelSize = s),
      (l.getOverloadedModelSizeDetail = u),
      (l.countModelSizeStepDown = c),
      (l.countFullSizeWarmUp = d));
  },
  98,
);
