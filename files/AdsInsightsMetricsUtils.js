__d(
  "AdsInsightsMetricsUtils",
  [
    "invariant",
    "AdsInsightsMetricConfig",
    "StrSet",
    "memoize",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = {},
      u = function (t) {
        r("observeRuntimeType")(t, "AdsInsightsMetricsUtils.getConfig.metric");
        var e = c(t);
        return (
          e || s(0, 559, t),
          r("observeRuntimeType")(e, "AdsInsightsMetricsUtils.getConfig.return")
        );
      },
      c = function (n) {
        return (
          r("observeRuntimeType")(
            n,
            "AdsInsightsMetricsUtils.getConfigOrNull.metric",
          ),
          _(n)
            ? (e[n] == null &&
                (e[n] = o("AdsInsightsMetricConfig").buildConfig(n)),
              r("observeRuntimeType")(
                e[n],
                "AdsInsightsMetricsUtils.getConfigOrNull.return",
              ))
            : r("observeRuntimeType")(
                null,
                "AdsInsightsMetricsUtils.getConfigOrNull.return",
              )
        );
      },
      d = r("memoize")(function () {
        return o("AdsInsightsMetricConfig").ids;
      }),
      m = r("memoize")(function () {
        return new (r("StrSet"))(d());
      }),
      p = r("memoize")(function () {
        return d().filter(function (e) {
          return u(e).showInSelector;
        });
      }),
      _ = function (t) {
        return r("observeRuntimeType")(
          m().contains(t),
          "AdsInsightsMetricsUtils.isValid.return",
        );
      };
    ((l.getConfig = u),
      (l.getConfigOrNull = c),
      (l.getMetricsInSelector = p),
      (l.isValid = _));
  },
  98,
);
