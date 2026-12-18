__d(
  "WAWebDeactivatedVerifiedActiveStore",
  ["WAJids", "WAWebUserPrefsStore"],
  function (t, n, r, o, a, i, l) {
    var e = "deactivated_verified_active_lids",
      s = 500,
      u = new Set(),
      c = null,
      d = 0;
    function m(e, t) {
      if (e == null || t == null) return !1;
      var n = y();
      return n[e.user] === o("WAJids").phoneNumberFromJid(t);
    }
    function p(e, t) {
      var n = babelHelpers.extends({}, y()),
        r = e.user,
        a = o("WAJids").phoneNumberFromJid(t);
      n[r] !== a && ((n[r] = a), b(C(n)));
    }
    function _(e) {
      var t = babelHelpers.extends({}, y()),
        n = o("WAJids").phoneNumberFromJid(e),
        r = !1;
      for (var a of Object.entries(t)) {
        var i = a[0],
          l = a[1];
        l === n && (delete t[i], (r = !0));
      }
      r && b(t);
    }
    function f() {
      ((c = {}),
        r("WAWebUserPrefsStore").setUser(e, null, { shouldWriteToIdb: !0 }),
        v());
    }
    function g() {
      return d;
    }
    function h(e) {
      return (
        u.add(e),
        function () {
          u.delete(e);
        }
      );
    }
    function y() {
      if (c != null) return c;
      var t = r("WAWebUserPrefsStore").getUser(e),
        n = {};
      if (t != null && typeof t == "object" && !Array.isArray(t))
        for (var o of Object.entries(t)) {
          var a = o[0],
            i = o[1];
          typeof i == "string" && (n[a] = i);
        }
      return ((c = n), n);
    }
    function C(e) {
      var t = Object.entries(e);
      if (t.length <= s) return e;
      var n = {};
      for (var r of t.slice(t.length - s)) {
        var o = r[0],
          a = r[1];
        n[o] = a;
      }
      return n;
    }
    function b(t) {
      ((c = t),
        r("WAWebUserPrefsStore").setUser(e, t, { shouldWriteToIdb: !0 }),
        v());
    }
    function v() {
      ((d += 1),
        u.forEach(function (e) {
          return e();
        }));
    }
    ((l.isDeactivatedContactVerifiedActive = m),
      (l.markDeactivatedContactVerifiedActive = p),
      (l.clearDeactivatedContactVerifiedActiveForPn = _),
      (l.clearDeactivatedContactVerifiedActive = f),
      (l.getDeactivatedVerifiedActiveVersion = g),
      (l.subscribeDeactivatedVerifiedActive = h));
  },
  98,
);
