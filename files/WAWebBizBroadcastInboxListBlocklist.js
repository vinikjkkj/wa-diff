__d(
  "WAWebBizBroadcastInboxListBlocklist",
  [
    "WAArrayUtils",
    "WAWebApiContact",
    "WAWebBlocklistMigration",
    "WAWebLidAwareContactsDB",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t, n) {
      var r = new Set(
          e.filter(function (e) {
            return e.isLid() && e.isRegularUser();
          }),
        ),
        o = e.filter(function (e) {
          return e.isRegularUserPn();
        });
      if (o.length === 0) return r;
      var a = await u(o, t, n);
      if (a == null) return null;
      for (var i of a.values()) r.add(i);
      return r;
    }
    function s(e, t) {
      return Array.from(e).some(function (e) {
        var n = o("WAWebApiContact").getPhoneNumber(e),
          r = n == null ? null : t.get(n);
        return r != null && !r.equals(e);
      });
    }
    async function u(e, t, n) {
      if (o("WAWebBlocklistMigration").applyBlocklistV2Rules()) return null;
      var a = await r("WAWebLidAwareContactsDB").anyOfPhysicalPhoneMappingRows(
        e.flatMap(function (e) {
          return [e.toString(), e.toJid()];
        }),
      );
      if (o("WAWebBlocklistMigration").applyBlocklistV2Rules()) return null;
      var i = o("WAArrayUtils").groupBy(a, function (e) {
          return e.phoneNumber == null
            ? null
            : o("WAWebWidFactory").createWid(e.phoneNumber);
        }),
        l = new Map();
      for (var u of e) {
        var m = c(i.get(u));
        if (m == null || d(u, m, t.get(u))) return null;
        l.set(u, m);
      }
      return s(n, l) ? null : l;
    }
    function c(e) {
      if ((e == null ? void 0 : e.length) !== 1) return null;
      var t = e[0],
        n = t.id,
        r = t.phoneNumberCreatedAt;
      if (r == null || !Number.isFinite(r) || r <= 0) return null;
      var a = o("WAWebWidFactory").createWid(n);
      return a.isLid() && a.isRegularUser() && a.device == null ? a : null;
    }
    function d(e, t, n) {
      var r = o("WAWebApiContact").getCurrentLid(e),
        a = o("WAWebApiContact").getPhoneNumber(t);
      return (
        (n != null && !n.equals(t)) ||
        (r != null && !r.equals(t)) ||
        (a != null && !a.equals(e))
      );
    }
    l.getVerifiedInboxListBlockedLids = e;
  },
  98,
);
