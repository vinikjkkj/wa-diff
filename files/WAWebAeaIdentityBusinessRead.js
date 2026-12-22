__d(
  "WAWebAeaIdentityBusinessRead",
  ["WAWebApiVerifiedBusinessName", "WAWebBotUtils", "WAWebODS"],
  function (t, n, r, o, a, i, l) {
    var e = 16;
    function s(t) {
      try {
        if (
          (r("WAWebODS").incr("web.aea.identity_business.responses", t.length),
          t.length < 2 || !c(t))
        )
          return null;
        for (
          var n = new Map(),
            o = 0,
            a = function () {
              var r = t.slice(i, i + e);
              if (r.length > 1 && r.every(d)) {
                var a = {
                  users: r.map(function (e) {
                    return e.user;
                  }),
                };
                (a.users.forEach(function (e, t) {
                  return n.set(e, { group: a, index: t });
                }),
                  o++);
              }
            },
            i = 0;
          i < t.length;
          i += e
        )
          a();
        return (
          o > 0 &&
            (r("WAWebODS").incr("web.aea.identity_business.grouped", n.size),
            r("WAWebODS").incr("web.aea.identity_business.groups", o)),
          n
        );
      } catch (e) {
        return null;
      }
    }
    function u(e, t) {
      var n,
        r = t == null ? void 0 : t.get(e);
      if (r == null)
        return o(
          "WAWebApiVerifiedBusinessName",
        ).bulkGetVerifiedBusinessNameRecordsLidAware([e]);
      var a = r.group,
        i = r.index;
      return (
        (n = a.pending) != null ||
          (a.pending = o(
            "WAWebApiVerifiedBusinessName",
          ).bulkGetVerifiedBusinessNameRecordsLidAware(a.users)),
        a.pending.then(
          function (e) {
            return [e[i]];
          },
          function () {
            return o(
              "WAWebApiVerifiedBusinessName",
            ).bulkGetVerifiedBusinessNameRecordsLidAware([e]);
          },
        )
      );
    }
    function c(e) {
      var t = new Set();
      for (var n of e) {
        var r = n.user;
        if (!r.isLid() || r.device != null || t.has(r.user)) return !1;
        t.add(r.user);
      }
      return !0;
    }
    function d(e) {
      var t = e.aeaEvidence,
        n = e.user;
      return (
        t == null &&
        n.isRegularUser() &&
        !n.equals(o("WAWebBotUtils").META_BOT_LID_WID)
      );
    }
    ((l.createIdentityBusinessRead = s), (l.readIdentityBusiness = u));
  },
  98,
);
