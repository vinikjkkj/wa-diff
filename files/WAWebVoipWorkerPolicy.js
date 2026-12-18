__d(
  "WAWebVoipWorkerPolicy",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = null;
    function l(e, t, n, r, o, a) {
      if (t === 0 || !e || a == null) {
        (n.init(), o());
        return;
      }
      n.init(t, r, a);
    }
    function s() {
      return e != null ? e : 0;
    }
    function u(t, n, r) {
      if (e == null) {
        var o = t && n >= 1 ? r() : 0;
        e = o === 1 || o === 2 || o === 3 ? o : 0;
      }
      return e;
    }
    ((i.initializeVoipWorkerPolicy = l),
      (i.getVoipWorkerPolicy = s),
      (i.latchVoipWorkerPolicy = u));
  },
  66,
);
