__d(
  "WAWebDeactivatedUserFooterNameUtils",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    var e = /[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/g,
      u = "\u2068",
      c = "\u2069";
    function d(e, t) {
      var n,
        r,
        o =
          (n =
            (r = p(t == null ? void 0 : t.fullName)) != null
              ? r
              : p(t == null ? void 0 : t.firstName)) != null
            ? n
            : e != null && !e.isUsernameContact
              ? p(e.name)
              : null;
      return o == null ? null : "" + u + o + c;
    }
    function m(e, t) {
      return e
        ? t != null
          ? s._(/*BTDS*/ "", [s._param("name", t)])
          : s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "");
    }
    function p(t) {
      if (t == null) return null;
      var n = t.replace(e, "").trim();
      return n.length > 0 ? n : null;
    }
    ((l.getDeactivatedUserSavedName = d), (l.getDeactivatedFooterText = m));
  },
  226,
);
