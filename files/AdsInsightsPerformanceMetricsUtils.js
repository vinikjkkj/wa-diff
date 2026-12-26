__d(
  "AdsInsightsPerformanceMetricsUtils",
  [
    "invariant",
    "AdsInsightsPerformanceMetricConfig",
    "StrSet",
    "memoize",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = function (t) {
        if (
          (r("observeRuntimeType")(
            t,
            "AdsInsightsPerformanceMetricsUtils.getDescriptor.metric",
          ),
          t == null)
        )
          return r("observeRuntimeType")(
            { field: "" },
            "AdsInsightsPerformanceMetricsUtils.getDescriptor.return",
          );
        var e = /^(\w+)\((\w+\:?\w+)\)$/.exec(t);
        return r("observeRuntimeType")(
          Array.isArray(e) ? { transform: e[1], field: e[2] } : { field: t },
          "AdsInsightsPerformanceMetricsUtils.getDescriptor.return",
        );
      },
      c = {},
      d = function (t) {
        r("observeRuntimeType")(
          t,
          "AdsInsightsPerformanceMetricsUtils.getConfig.metric",
        );
        var e = m(t);
        return (
          e || s(0, 2823, t),
          r("observeRuntimeType")(
            e,
            "AdsInsightsPerformanceMetricsUtils.getConfig.return",
          )
        );
      },
      m = function (t) {
        return (
          r("observeRuntimeType")(
            t,
            "AdsInsightsPerformanceMetricsUtils.getConfigOrNull.metric",
          ),
          g(t)
            ? (c[t] ||
                (c[t] = o("AdsInsightsPerformanceMetricConfig").buildConfig(t)),
              r("observeRuntimeType")(
                c[t],
                "AdsInsightsPerformanceMetricsUtils.getConfigOrNull.return",
              ))
            : r("observeRuntimeType")(
                null,
                "AdsInsightsPerformanceMetricsUtils.getConfigOrNull.return",
              )
        );
      },
      p = r("memoize")(function () {
        return o("AdsInsightsPerformanceMetricConfig").getIDs();
      }),
      _ = r("memoize")(function () {
        return new (r("StrSet"))(p());
      }),
      f = r("memoize")(function () {
        return p().filter(function (e) {
          return d(e).showInSelector;
        });
      }),
      g = function (t) {
        return r("observeRuntimeType")(
          _().contains(t),
          "AdsInsightsPerformanceMetricsUtils.isValid.return",
        );
      };
    ((l.getDescriptor = u),
      (l.getConfig = d),
      (l.getConfigOrNull = m),
      (l.getIDs = p),
      (l.getIDsSet = _),
      (l.getMetricsInSelector = f),
      (l.isValid = g),
      (l.partialFrequencies = (e = o(
        "AdsInsightsPerformanceMetricConfig",
      )).partialFrequencies),
      (l.partialReaches = e.partialReaches),
      (l.partialSums = e.partialSums),
      (l.partialVideoViews = e.partialVideoViews));
  },
  98,
);
