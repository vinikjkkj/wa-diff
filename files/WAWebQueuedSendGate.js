__d(
  "WAWebQueuedSendGate",
  ["Promise", "WAWebSenderKeyRotationGating"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = null,
      u = new Map();
    function c(e) {
      s = e;
    }
    function d(e) {
      var t;
      return (t = s == null ? void 0 : s(e)) != null ? t : m;
    }
    function m(t) {
      return (e || (e = n("Promise"))).resolve();
    }
    function p(e) {
      if (
        o(
          "WAWebSenderKeyRotationGating",
        ).isSenderKeyIdentityChangeRotationEnabled()
      )
        for (var t of e) {
          var n = t.clickRowId,
            r = t.id;
          u.has(r) || u.set(r, n);
        }
    }
    function _(e) {
      return u.get(e);
    }
    ((l.setQueuedSendGate = c),
      (l.holdQueuedSend = d),
      (l.recordClickRowIds = p),
      (l.getClickRowId = _));
  },
  98,
);
