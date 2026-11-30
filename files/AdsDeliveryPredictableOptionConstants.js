__d(
  "AdsDeliveryPredictableOptionConstants",
  ["fbt", "AdsUniqueMetricsHelpID", "DateConsts", "GeoLink.react", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = [2, 1, 7],
      d = {
        AUTOMATIC: s._(/*BTDS*/ ""),
        BALANCED: s._(/*BTDS*/ ""),
        DEFAULT: s._(/*BTDS*/ ""),
        STANDARD: s._(/*BTDS*/ ""),
        HIGH_REACH: s._(/*BTDS*/ ""),
        HIGH_FREQUENCY: s._(/*BTDS*/ ""),
      },
      m = {
        DEFAULT: s._(/*BTDS*/ ""),
        STANDARD: s._(/*BTDS*/ ""),
        HIGH_REACH: s._(/*BTDS*/ "", [
          s._implicitParam(
            "=m2",
            u.jsx(r("GeoLink.react"), {
              href: o("AdsUniqueMetricsHelpID").getUniqueMetricsHelpURL(),
              target: "_blank",
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]),
        HIGH_FREQUENCY: s._(/*BTDS*/ "", [
          s._implicitParam(
            "=m2",
            u.jsx(r("GeoLink.react"), {
              href: o("AdsUniqueMetricsHelpID").getUniqueMetricsHelpURL(),
              target: "_blank",
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]),
      },
      p = {
        interval: o("DateConsts").DAYS_PER_WEEK,
        frequency: c[0],
        label: d.STANDARD,
        tooltip: m.STANDARD,
        isDisabled: !1,
      },
      _ = {
        interval: o("DateConsts").DAYS_PER_WEEK,
        frequency: c[1],
        label: d.HIGH_REACH,
        tooltip: m.HIGH_REACH,
        isDisabled: !1,
      },
      f = {
        interval: o("DateConsts").DAYS_PER_WEEK,
        frequency: c[2],
        label: d.HIGH_FREQUENCY,
        tooltip: m.HIGH_FREQUENCY,
        isDisabled: !1,
      },
      g = [
        babelHelpers.extends({}, p, { description: s._(/*BTDS*/ "") }),
        babelHelpers.extends({}, _, { description: s._(/*BTDS*/ "") }),
        babelHelpers.extends({}, f, { description: s._(/*BTDS*/ "") }),
      ],
      h = [
        babelHelpers.extends({}, p, { description: s._(/*BTDS*/ "") }),
        babelHelpers.extends({}, _, { description: s._(/*BTDS*/ "") }),
        babelHelpers.extends({}, f, { description: s._(/*BTDS*/ "") }),
      ],
      y = [
        babelHelpers.extends({}, p, { description: s._(/*BTDS*/ "") }),
        babelHelpers.extends({}, _, { description: s._(/*BTDS*/ "") }),
        babelHelpers.extends({}, f, { description: s._(/*BTDS*/ "") }),
      ],
      C = [
        {
          interval: o("DateConsts").DAYS_PER_WEEK,
          frequency: c[1],
          label: d.HIGH_REACH,
          description: s._(/*BTDS*/ ""),
          tooltip: m.HIGH_REACH,
          isDisabled: !1,
        },
        {
          interval: o("DateConsts").DAYS_PER_WEEK,
          frequency: c[2],
          label: d.HIGH_FREQUENCY,
          description: s._(/*BTDS*/ ""),
          tooltip: m.HIGH_FREQUENCY,
          isDisabled: !1,
        },
        {
          interval: o("DateConsts").DAYS_PER_WEEK,
          frequency: c[0],
          label: d.BALANCED,
          description: s._(/*BTDS*/ ""),
          tooltip: m.STANDARD,
          isDisabled: !1,
        },
      ];
    ((l.OPTION_LABEL_DEPRECATED = d),
      (l.OPTION_TOOLTIP_DEPRECATED = m),
      (l.DEFAULT_OPTIONS_LIST_DEPRECATED = g),
      (l.DEFAULT_OPTIONS_LIST_VIDEO_VIEWS_DEPRECATED = h),
      (l.DEFAULT_OPTIONS_LIST_PLANNER = y),
      (l.DEFAULT_OPTIONS_LIST_FOR_AUCTION = C));
  },
  226,
);
