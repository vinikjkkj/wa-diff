__d(
  "WAWebContactsAndGroupsTodoVoteWatch",
  [
    "WAWebAck",
    "WAWebContactsAndGroupsLogging",
    "WAWebContactsAndGroupsTodoLogging",
    "WAWebFrontendPollVoteGetters",
    "WAWebPollVoteGetters",
    "WAWebPollsPollVoteCollection",
    "WAWebUIListener",
    "WAWebUserPrefsMeUser",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 1e4,
      s = ["add", "remove", "reset", "change:ack", "change:isSendFailure"],
      u = new Map();
    function c(t, n) {
      var r,
        a = t.toString();
      if (
        ((r = u.get(a)) == null || r(),
        !o("WAWebContactsAndGroupsLogging").isPeopleLoggingEnabled())
      )
        return;
      var i = o(
          "WAWebPollsPollVoteCollection",
        ).PollVoteCollection.getForParentAddressingModeInsensitive([t]),
        l = i[0],
        c = d(l),
        m =
          c != null &&
          o("WAWebPollVoteGetters").getAck(c) === o("WAWebAck").ACK.CLOCK,
        p = o("WAWebContactsAndGroupsLogging").getPeopleVisitContext(n.key),
        _ = s.map(function (e) {
          return new (o("WAWebUIListener").Listener)(l, e, g);
        }),
        f = window.setTimeout(y, e);
      (_.forEach(function (e) {
        return e.engage();
      }),
        u.set(a, y));
      function g() {
        var e = d(l);
        if (e != null) {
          var t = m || e.id !== (c == null ? void 0 : c.id),
            n = o("WAWebPollVoteGetters").getAck(e);
          o("WAWebFrontendPollVoteGetters").getIsFailed(e) && t
            ? h(!1)
            : n === o("WAWebAck").ACK.CLOCK
              ? (m = !0)
              : n != null && n >= o("WAWebAck").ACK.SENT && t && h(!0);
        }
      }
      function h(e) {
        (y(),
          o("WAWebContactsAndGroupsTodoLogging").logTodoVoteOutcome(n, e, p));
      }
      function y() {
        (window.clearTimeout(f),
          _.forEach(function (e) {
            return e.disengage();
          }),
          u.get(a) === y && u.delete(a));
      }
    }
    function d(e) {
      var t = o("WAWebUserPrefsMeUser").getMaybeMeLidUser();
      return t != null ? e.getVoteFromSenderAddressingModeInsensitive(t) : null;
    }
    l.watchTodoVoteOutcome = c;
  },
  98,
);
