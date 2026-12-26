__d(
  "AdsTALAccountPreloaderUtilsTest",
  ["cr:1296", "cr:1621989"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("cr:1621989") ? new (n("cr:1621989"))() : null;
    function s(t) {
      var r = t;
      return (
        e != null &&
          n("cr:1296") != null &&
          (r = r.preloadedBy(n("cr:1296").preloader, e.defaultConfig)),
        r
      );
    }
    l.preload = s;
  },
  98,
);
