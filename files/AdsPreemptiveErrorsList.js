__d(
  "AdsPreemptiveErrorsList",
  ["errorCode", "AdsAMAdvertiserPreemptiveFriendlyErrorMap"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = [2446449, 1885373, 2061015, 2501341, 5015038, 2061001, 3858688],
      u = new Set(
        [].concat(
          Array.from(
            r("AdsAMAdvertiserPreemptiveFriendlyErrorMap").value.keys(),
          ),
          e,
        ),
      );
    l.PREEMPTIVE_ERRORS = u;
  },
  98,
);
