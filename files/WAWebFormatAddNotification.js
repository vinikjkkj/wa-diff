__d(
  "WAWebFormatAddNotification",
  [
    "fbt",
    "WAWebFormatGroupMuseAddText",
    "WAWebFormatMuseAgentAddText",
    "WAWebSystemMessagesUtils",
  ],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      var t,
        n = e.author,
        r = e.authorClickable,
        a = e.museAgentAddAttribution,
        i = e.participantsClickable,
        l = e.recipients,
        u = e.subject,
        c = e.subjectClickable,
        d =
          l != null
            ? {
                author: n,
                authorClickable: r,
                agentClickable: i,
                attribution: a,
                recipients: l,
              }
            : null,
        m =
          d != null
            ? (t = o("WAWebFormatGroupMuseAddText").formatGroupMuseAddText(
                d,
              )) != null
              ? t
              : o("WAWebFormatMuseAgentAddText").formatMuseAgentAddText(d)
            : null;
      return m != null
        ? m
        : n
          ? o("WAWebSystemMessagesUtils").isMe(n)
            ? s._(/*BTDS*/ "", [s._param("names", i)])
            : o("WAWebSystemMessagesUtils").isMe(u)
              ? r != null
                ? s._(/*BTDS*/ "", [s._param("user_name", r)])
                : s._(/*BTDS*/ "")
              : r != null
                ? s._(/*BTDS*/ "", [
                    s._param("user_name", r),
                    s._param("names", i),
                  ])
                : s._(/*BTDS*/ "", [s._param("names", i)])
          : o("WAWebSystemMessagesUtils").isMe(u)
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "", [s._param("user_name", c)]);
    }
    l.formatAddNotification = e;
  },
  226,
);
