__d(
  "AdsStrongIDWarningSampling",
  ["Random"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("Random").coinflip(100);
    l.SHOULD_LOG_STRONG_ID_WARNING = e;
  },
  98,
);
