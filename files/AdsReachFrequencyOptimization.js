__d(
  "AdsReachFrequencyOptimization",
  [
    "fbt",
    "AdsReachFrequencyOptimizationEvents",
    "AdsUniqueMetricsHelpID",
    "GeoLink.react",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = {
        average_frequency_15s_vv: {
          description: s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m2",
              u.jsx(r("GeoLink.react"), {
                href: o("AdsUniqueMetricsHelpID").getUniqueMetricsHelpURL(),
                target: "_blank",
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ]),
          label: s._(/*BTDS*/ ""),
        },
        reach_15s_vv: {
          description: s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m2",
              u.jsx(r("GeoLink.react"), {
                href: o("AdsUniqueMetricsHelpID").getUniqueMetricsHelpURL(),
                target: "_blank",
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ]),
          label: s._(/*BTDS*/ ""),
        },
      },
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = {
        reach: s._(/*BTDS*/ ""),
        reach_2s_vv: s._(/*BTDS*/ ""),
        reach_15s_vv: c.reach_15s_vv.label,
      },
      _ = { reach_percent: s._(/*BTDS*/ "") };
    ((l.COMPLETE_PLAY_CONSTANTS = c),
      (l.OPTIMIZATION_GOAL_INCOMPATIBLE_WITH_FACEBOOK_INSTREAM_VIDEOS_TOOLTIP_MESSAGE =
        d),
      (l.OPTIMIZATION_GOAL_INCOMPATIBLE_WITH_SPHERICAL_VIDEO_TOOLTIP_MESSAGE =
        m),
      (l.EFFECTIVE_REACH_METRIC_LABEL = p),
      (l.EFFECTIVE_REACH_PERCENT_METRIC_LABEL = _),
      (l.OPTIMIZATION_DEFAULT_EVENT = r(
        "AdsReachFrequencyOptimizationEvents",
      ).IMPRESSION_15_SECONDS));
  },
  226,
);
