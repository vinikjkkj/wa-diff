__d(
  "ForwardReachDailyStatsFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("9653"),
      s = {
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "ForwardReachDailyStatsFalcoEvent",
        ),
      },
      u = o("FalcoLoggerInternal").create("forward_reach_daily_stats", e, s),
      c = u;
    l.default = c;
  },
  98,
);
