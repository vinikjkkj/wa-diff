__d(
  "WAWebBulkMessageWriteTiming",
  [],
  function (t, n, r, o, a, i) {
    var e = 0,
      l;
    function s() {
      return l;
    }
    function u() {
      var t = {};
      return ((l = e === 0 ? t : {}), e++, t);
    }
    function c(t, n) {
      if ((e--, e === 0 && (l = null), n))
        try {
          t.savedAtMs = self.performance.now();
        } catch (e) {}
    }
    ((i.getPendingBulkMessageWrite = s),
      (i.beginBulkMessageWrite = u),
      (i.endBulkMessageWrite = c));
  },
  66,
);
