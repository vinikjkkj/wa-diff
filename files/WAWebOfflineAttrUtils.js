__d(
  "WAWebOfflineAttrUtils",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
      var t = parseInt(String(e), 10);
      return Number.isNaN(t) ? null : t;
    }
    function l(e) {
      return e.arrivedOffline === !0 || e.offline != null;
    }
    ((i.toOfflineNumber = e), (i.hasArrivedOffline = l));
  },
  66,
);
