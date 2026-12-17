__d(
  "WAWebAeaIdentityLookupWrites",
  ["WAWebAeaRollout", "WAWebSignalCommonUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      if (!o("WAWebAeaRollout").isAeaFieldOnlyReceiveSaveEnabled()) return null;
      var t = [],
        n = !1;
      for (var r of e)
        if (r != null) {
          var a = r.baseline,
            i = r.evaluation,
            l = r.identityKey,
            u = r.stored,
            c = r.user,
            d = i.decision,
            m = i.keyChanged;
          if (a != null) {
            if (d.kind !== "store" || l === a.identityKey) return null;
            n = !0;
          }
          d.kind === "store" &&
            t.push({
              response: r,
              write: {
                user: c,
                identityKey: l,
                expectedRawAccountState: m ? null : u.rawAccountState,
                accountState: d.accountState,
              },
            });
        }
      return n && s(t) ? null : t;
    }
    function s(e) {
      var t = e.map(function (e) {
        var t = e.write;
        return o("WAWebSignalCommonUtils").createSignalAddress(t.user);
      });
      return new Set(t).size !== t.length;
    }
    l.getAeaIdentityLookupWrites = e;
  },
  98,
);
