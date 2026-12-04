__d(
  "WAWebFormatRemoveNotification",
  [
    "fbt",
    "WAWebBotGroupGatingUtils",
    "WAWebBotUtils",
    "WAWebLidMigrationUtils",
    "WAWebSystemMessagesUtils",
    "WAWebWid",
  ],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      var t = e.author,
        n = e.authorClickable,
        a = e.participantsClickable,
        i = e.subject,
        l = e.subjectClickable;
      return t
        ? r("WAWebWid").equals.apply(
            r("WAWebWid"),
            o("WAWebLidMigrationUtils").toCommonAddressingMode(t, i),
          )
          ? s._(/*BTDS*/ "")
          : o("WAWebSystemMessagesUtils").isMe(t)
            ? s._(/*BTDS*/ "", [s._param("names", a)])
            : o("WAWebSystemMessagesUtils").isMe(i)
              ? n != null
                ? s._(/*BTDS*/ "", [s._param("user_name", n)])
                : s._(/*BTDS*/ "")
              : n != null
                ? s._(/*BTDS*/ "", [
                    s._param("user_name", n),
                    s._param("names", a),
                  ])
                : s._(/*BTDS*/ "", [s._param("names", a)])
        : o("WAWebSystemMessagesUtils").isMe(i)
          ? s._(/*BTDS*/ "")
          : i != null &&
              o("WAWebBotUtils").isWidGroupAgentFbidWid(i) &&
              o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled()
            ? s._(/*BTDS*/ "", [s._param("agent_name", l)])
            : s._(/*BTDS*/ "", [s._param("user_name", l)]);
    }
    l.formatRemoveNotification = e;
  },
  226,
);
