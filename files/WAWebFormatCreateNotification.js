__d(
  "WAWebFormatCreateNotification",
  ["fbt", "WAWebSystemMessagesUtils", "react"],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react"));
    function c(e) {
      var t = e.author,
        n = e.authorClickable,
        r = e.chat,
        a = e.groupSubject,
        i = e.groupSubjectAsString,
        l = i
          ? a
          : u.jsx(o("WAWebSystemMessagesUtils").FormattedText, { text: a });
      if (o("WAWebSystemMessagesUtils").isMe(t))
        return a
          ? s._(/*BTDS*/ "", [s._param("group_subject", l)])
          : s._(/*BTDS*/ "");
      if (a) return n != null ? d(n, l) : m(l);
      if (n != null) {
        var c = r ? r.title() : "";
        return c.trim() === "" ? p(n) : d(n, c);
      }
      return s._(/*BTDS*/ "");
    }
    c.displayName = c.name + " [from " + i.id + "]";
    function d(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("user_name", e),
        s._param("group_subject", t),
      ]);
    }
    d.displayName = d.name + " [from " + i.id + "]";
    function m(e) {
      return s._(/*BTDS*/ "", [s._param("group_subject", e)]);
    }
    m.displayName = m.name + " [from " + i.id + "]";
    function p(e) {
      return s._(/*BTDS*/ "", [s._param("user_name", e)]);
    }
    ((p.displayName = p.name + " [from " + i.id + "]"),
      (l.formatCreateNotification = c));
  },
  226,
);
