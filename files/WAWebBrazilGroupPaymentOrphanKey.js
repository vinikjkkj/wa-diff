__d(
  "WAWebBrazilGroupPaymentOrphanKey",
  ["WAWebMsgKey"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.fromMe,
        n = e.id,
        o = e.participant,
        a = e.remote;
      return t || o == null || !a.isGroup()
        ? null
        : new (r("WAWebMsgKey"))({
            fromMe: !0,
            id: a.toString() + "_" + n + "_0_" + o.toString(),
            remote: o,
          }).toString();
    }
    l.getGroupPaymentOrphanKey = e;
  },
  98,
);
