__d(
  "WAWebVoipThreadPoolManagerRegistry",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = null;
    function l(t) {
      e = t;
    }
    function s(t) {
      var n;
      (n = e) == null || n.onCallIntent(t);
    }
    function u() {
      return e;
    }
    ((i.setVoipThreadPoolManager = l),
      (i.notifyVoipWorkerIntent = s),
      (i.getVoipThreadPoolManager = u));
  },
  66,
);
