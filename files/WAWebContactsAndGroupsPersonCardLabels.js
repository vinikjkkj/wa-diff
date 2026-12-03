__d(
  "WAWebContactsAndGroupsPersonCardLabels",
  ["fbt", "WAWebContactsAndGroupsLastSeenLabel"],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      var t = e.isOnline,
        n = e.now,
        r = e.shownLastSeen,
        o = d(c(e.name, e.hasBirthdayToday), e.handle),
        a = m(o, e.ring),
        i =
          t || r != null
            ? s._(/*BTDS*/ "", [
                s._param("name", a),
                s._param("status", _(r, n)),
              ])
            : a;
      return u(i, e.about);
    }
    function u(e, t) {
      return t == null
        ? e
        : s._(/*BTDS*/ "", [
            s._param("person", e),
            s._param(
              "about",
              [t.emoji, t.text].filter(Boolean).map(String).join(" "),
            ),
          ]);
    }
    function c(e, t) {
      return t ? s._(/*BTDS*/ "", [s._param("name", e)]) : e;
    }
    function d(e, t) {
      return t !== ""
        ? s._(/*BTDS*/ "", [s._param("name", e), s._param("handle", t)])
        : e;
    }
    function m(e, t) {
      return t == null
        ? e
        : s._(/*BTDS*/ "", [
            s._param("person", e),
            s._param("statusUpdates", p(t)),
          ]);
    }
    function p(e) {
      return e.viewedCount < e.totalCount ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function _(e, t) {
      return e == null
        ? f()
        : o("WAWebContactsAndGroupsLastSeenLabel").getLastSeenLabel(e, t);
    }
    function f() {
      return s._(/*BTDS*/ "");
    }
    ((l.getPersonCardLabel = e), (l.withSpokenAbout = u));
  },
  226,
);
