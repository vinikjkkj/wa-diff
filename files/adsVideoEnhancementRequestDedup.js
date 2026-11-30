__d(
  "adsVideoEnhancementRequestDedup",
  ["adsVideoPaddingLogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Map();
    function s(e, t, n) {
      return String(e) + ":" + String(t) + ":" + n;
    }
    function u(t, n, r, a) {
      var i = s(t, n, r),
        l = e.get(i);
      return l != null
        ? (o("adsVideoPaddingLogger").logVideoPaddingDeduped(
            babelHelpers.extends({}, l, { suppressedTrigger: a.trigger }),
          ),
          !0)
        : (e.set(i, a), !1);
    }
    function c(t, n, r) {
      e.delete(s(t, n, r));
    }
    function d(t, n, r) {
      return e.has(s(t, n, r));
    }
    function m() {
      e.clear();
    }
    ((l.shouldSkipVideoEnhancementRequest = u),
      (l.clearVideoEnhancementRequest = c),
      (l.isVideoEnhancementRequestInFlight = d),
      (l.resetVideoEnhancementRequestDedupForTesting = m));
  },
  98,
);
