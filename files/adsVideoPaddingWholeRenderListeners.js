__d(
  "adsVideoPaddingWholeRenderListeners",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Map();
    function l(t, n) {
      var r,
        o = String(t),
        a = (r = e.get(o)) != null ? r : new Set();
      return (
        a.add(n),
        e.set(o, a),
        function () {
          (a.delete(n), a.size === 0 && e.get(o) === a && e.delete(o));
        }
      );
    }
    function s(t, n) {
      var r = e.get(String(t));
      if (r != null) for (var o of Array.from(r)) o(n);
    }
    function u() {
      e.clear();
    }
    ((i.addVideoPaddingWholeRenderListener = l),
      (i.notifyVideoPaddingWholeRenderSettled = s),
      (i.resetVideoPaddingWholeRenderListenersForTesting = u));
  },
  66,
);
