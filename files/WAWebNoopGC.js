__d(
  "WAWebNoopGC",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = !1,
      l = !1;
    function s() {
      if (!e) {
        var t = window == null ? void 0 : window.gc;
        if (typeof t == "function")
          try {
            var n = function () {
              l || t.call(window);
            };
            ((n.toString = function () {
              return "function gc() { [native code] }";
            }),
              (window.gc = n),
              (e = !0));
          } catch (e) {}
      }
    }
    function u() {
      l = !0;
    }
    ((i.installGCNoopWrapper = s), (i.enableGCNoop = u));
  },
  66,
);
