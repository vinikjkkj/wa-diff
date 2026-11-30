__d(
  "dangerouslyBypassDispatchError",
  ["setTimeout"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      for (
        var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), o = 1;
        o < t;
        o++
      )
        n[o - 1] = arguments[o];
      r("setTimeout")(function () {
        e.apply(null, n);
      }, 0);
    }
    l.default = e;
  },
  98,
);
