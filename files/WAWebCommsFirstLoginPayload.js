__d(
  "WAWebCommsFirstLoginPayload",
  ["Promise", "WAResolvable"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = null,
      u = !1;
    function c() {
      ((s = new (o("WAResolvable").Resolvable)()), (u = !1));
    }
    function d(e) {
      var t;
      (t = s) == null || t.resolve(e);
    }
    function m() {
      var t = s;
      return t == null || u
        ? (e || (e = n("Promise"))).resolve(null)
        : ((u = !0), t.promise);
    }
    ((l.expectFirstLoginPayload = c),
      (l.deliverFirstLoginPayload = d),
      (l.takeFirstLoginPayload = m));
  },
  98,
);
