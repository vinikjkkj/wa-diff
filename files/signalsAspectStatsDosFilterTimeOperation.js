__d(
  "signalsAspectStatsDosFilterTimeOperation",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function* e(e, t) {
      for (var n of e) n.time >= t.start && n.time <= t.end && (yield n);
    }
    i.default = e;
  },
  66,
);
