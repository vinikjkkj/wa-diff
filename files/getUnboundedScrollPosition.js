__d(
  "getUnboundedScrollPosition",
  ["Scroll"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (e === window) {
        var t, n;
        return {
          x:
            (t = window.pageXOffset) != null
              ? t
              : o("Scroll").getLeft(document.documentElement),
          y:
            (n = window.pageYOffset) != null
              ? n
              : o("Scroll").getTop(document.documentElement),
        };
      }
      return { x: o("Scroll").getLeft(e), y: o("Scroll").getTop(e) };
    }
    l.default = e;
  },
  98,
);
