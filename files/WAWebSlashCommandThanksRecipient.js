__d(
  "WAWebSlashCommandThanksRecipient",
  [
    "WAWebChatGetters",
    "WAWebEmployeeCommandLimits",
    "WAWebMsgGetters",
    "WAWebNoop",
    "WAWebSlashCommandCoworkers",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t,
        n = o("WAWebSlashCommandCoworkers").getMentionedPeople(
          (t = e.mentions) != null ? t : [],
        );
      if (n.length > 0) return n;
      var r = p(e);
      return r != null ? [r] : [];
    }
    function s(e) {
      return o("WAWebSlashCommandCoworkers")
        .getMentionedPeople(e)
        .filter(function (e) {
          return o("WAWebSlashCommandCoworkers").getCoworkerPhone(e) != null;
        })
        .slice(0, o("WAWebEmployeeCommandLimits").HANDOFF_LIMITS.thanksPeople);
    }
    function u(t) {
      return e(t)
        .flatMap(function (e) {
          var t = o("WAWebSlashCommandCoworkers").getCoworkerPhone(e);
          return t != null ? [t] : [];
        })
        .slice(0, o("WAWebEmployeeCommandLimits").HANDOFF_LIMITS.thanksPeople);
    }
    function c(t) {
      var n = e(t);
      return n.length === 1
        ? o("WAWebSlashCommandCoworkers").getCoworkerPhone(n[0])
        : null;
    }
    function d(t) {
      var n = e(t);
      return n.length === 1 &&
        o("WAWebSlashCommandCoworkers").getCoworkerPhone(n[0]) != null
        ? o("WAWebSlashCommandCoworkers").getContactName(n[0])
        : null;
    }
    function m(t, n) {
      var a = e(t);
      return a.length === 1
        ? o("WAWebSlashCommandCoworkers").watchCoworkers(a, n)
        : r("WAWebNoop");
    }
    function p(e) {
      var t = e.chat,
        n = e.quotedMsg,
        r = _(n);
      return o("WAWebSlashCommandCoworkers").isOtherPerson(r)
        ? r
        : !o("WAWebChatGetters").getIsGroup(t) &&
            o("WAWebSlashCommandCoworkers").isOtherPerson(t.id)
          ? t.id
          : null;
    }
    function _(e) {
      return e != null ? o("WAWebMsgGetters").getSender(e) : null;
    }
    ((l.getThanksRecipients = e),
      (l.getThankedMentions = s),
      (l.getThanksRecipientPhones = u),
      (l.getSoleThanksRecipientPhone = c),
      (l.getThanksRecipientName = d),
      (l.watchSoleThanksRecipient = m),
      (l.getThanksRecipient = p));
  },
  98,
);
