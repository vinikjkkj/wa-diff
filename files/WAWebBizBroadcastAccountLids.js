__d(
  "WAWebBizBroadcastAccountLids",
  ["WAWebLidAwareContactsDB", "WAWebWid", "WAWebWidFactory"],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = new Map(),
        n = new Set();
      for (var o of e) o.isLid() ? t.set(o, o) : n.add(o);
      var a = await r("WAWebLidAwareContactsDB").anyOfPhysicalPhoneMappingRows(
        Array.from(n).flatMap(function (e) {
          return [e.toString(), e.toJid()];
        }),
      );
      for (var i of s(a)) {
        var l = i[0],
          u = i[1].lid;
        if (u == null) return null;
        t.set(l, u);
      }
      return t;
    }
    function s(e) {
      var t = new Map();
      for (var n of e) {
        var a = n.id,
          i = n.phoneNumber,
          l = n.phoneNumberCreatedAt;
        if (
          !(i == null || l == null || l <= 0 || !r("WAWebWid").isStringLid(a))
        ) {
          var s = o("WAWebWidFactory").createUserWidOrThrow(i),
            u = t.get(s),
            c = o("WAWebWidFactory").createUserLidOrThrow(a);
          u == null || l > u.createdAt
            ? t.set(s, { createdAt: l, lid: c })
            : l === u.createdAt &&
              u.lid !== c &&
              t.set(s, { createdAt: l, lid: null });
        }
      }
      return t;
    }
    l.resolveAccountLids = e;
  },
  98,
);
