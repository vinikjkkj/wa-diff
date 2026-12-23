__d(
  "WAWebWorkFeature",
  ["WAWebABProps", "cr:25212"],
  function (t, n, r, o, a, i, l) {
    function e() {
      var e;
      return (e = n("cr:25212") == null ? void 0 : n("cr:25212").isWork()) !=
        null
        ? e
        : !1;
    }
    function s() {
      return e() || o("WAWebABProps").getABPropConfigValue("work_send_enabled");
    }
    ((l.isWork = e), (l.isWorkCopyReceiptEnabled = s));
  },
  98,
);
