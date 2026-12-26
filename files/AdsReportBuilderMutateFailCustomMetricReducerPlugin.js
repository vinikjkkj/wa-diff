__d(
  "AdsReportBuilderMutateFailCustomMetricReducerPlugin",
  [
    "errorCode",
    "AdsAMUIQualityFixesExperiment",
    "AdsCustomMetricsErrorType",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = 1359174,
      d = 2061015,
      m =
        ((e = {}), (e[c] = r("AdsCustomMetricsErrorType").INVALID_FORMULA), e),
      p =
        ((u = {}),
        (u.formula = r("AdsCustomMetricsErrorType").EMPTY_FORMULA),
        (u.name = r("AdsCustomMetricsErrorType").EMPTY_NAME),
        u),
      _ = {
        reduce: function (t, n) {
          var e = new Set(),
            a = n.error,
            i = a.error_subcode != null ? a.error_subcode : null;
          if (
            (i != null &&
              m[i] != null &&
              e.add(m[i] || r("AdsCustomMetricsErrorType").NOT_SPECIFIED),
            i === d)
          ) {
            var l,
              s =
                (l = a.error_data) == null ? void 0 : l.blame_field_specs[0][0];
            s != null &&
              p[s] != null &&
              e.add(p[s] || r("AdsCustomMetricsErrorType").NOT_SPECIFIED);
          }
          return (
            e.size === 0 &&
              o("AdsAMUIQualityFixesExperiment").isAMUIQualityFixesTestArm(
                "t295799742",
              ) &&
              r("justknobx")._("7319") &&
              e.add(r("AdsCustomMetricsErrorType").NOT_SPECIFIED),
            babelHelpers.extends({}, t, { isMutating: !1, apiErrors: e })
          );
        },
      },
      f = _;
    l.default = f;
  },
  98,
);
