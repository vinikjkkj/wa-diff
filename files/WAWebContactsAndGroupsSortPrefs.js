__d(
  "WAWebContactsAndGroupsSortPrefs",
  ["WAWebContactsAndGroupsSession", "WAWebUserPrefsStore"],
  function (t, n, r, o, a, i, l) {
    var e = "WAContactsAndGroupsSorts",
      s = !1;
    function u(t, n, a) {
      s ||
        ((s = !0),
        o("WAWebContactsAndGroupsSession").addContactsAndGroupsSessionReset(
          function () {
            return r("WAWebUserPrefsStore").setUser(e, null);
          },
        ));
      var i = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue(null);
      return {
        get: function () {
          var e, r;
          return (e = (r = i.get()) != null ? r : d(t, n)) != null ? e : a;
        },
        set: function (n) {
          (i.set(n), c(t, n));
        },
      };
    }
    function c(t, n) {
      var o,
        a = babelHelpers.extends({}, m(), ((o = {}), (o[t] = n), o));
      r("WAWebUserPrefsStore").setUser(e, a);
    }
    function d(e, t) {
      var n = m()[e];
      return t.find(function (e) {
        return e === n;
      });
    }
    function m() {
      var t = r("WAWebUserPrefsStore").getUser(e);
      if (t == null || typeof t != "object") return {};
      var n = {};
      return (
        Object.entries(t).forEach(function (e) {
          var t = e[0],
            r = e[1];
          typeof r == "string" && (n[t] = r);
        }),
        n
      );
    }
    l.createContactsAndGroupsSortSession = u;
  },
  98,
);
