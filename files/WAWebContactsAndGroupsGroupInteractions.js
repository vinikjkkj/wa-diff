__d(
  "WAWebContactsAndGroupsGroupInteractions",
  [
    "WAWebBotUtils",
    "WAWebLidMigrationUtils",
    "WAWebUserUtils",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = new Map();
      return (
        e.forEach(function (n, r) {
          var o = e[r - 1];
          if (o != null && o.fromMe !== n.fromMe) {
            var a = n.fromMe ? o : n;
            _(t, a.author, Math.max(o.t, n.t));
          }
          p(n).forEach(function (e) {
            return _(t, e, n.t);
          });
        }),
        t
      );
    }
    function s(e) {
      return u(e) ? d(e) : null;
    }
    function u(e) {
      return c(e) && !o("WAWebUserUtils").isMeAccount(e);
    }
    function c(e) {
      return (
        e.isUser() &&
        !e.isBot() &&
        !e.isPSA() &&
        !o("WAWebBotUtils").isAnyMetaAiBot(e)
      );
    }
    function d(e) {
      var t,
        n = o("WAWebWidFactory").asUserWidOrThrow(e);
      return (
        (t = o("WAWebLidMigrationUtils").toUserLid(n)) != null ? t : n
      ).toString();
    }
    function m(e, t) {
      t.forEach(function (t, n) {
        var r;
        e.set(n, Math.max((r = e.get(n)) != null ? r : 0, t));
      });
    }
    function p(e) {
      if (e.fromMe) return [e.quotedParticipant].concat(e.mentionedJidList);
      var t =
        o("WAWebUserUtils").isMeAccount(e.quotedParticipant) ||
        e.mentionedJidList.some(function (e) {
          return o("WAWebUserUtils").isMeAccount(e);
        });
      return t ? [e.author] : [];
    }
    function _(e, t, n) {
      var r = t == null ? null : s(t);
      if (r != null) {
        var o;
        e.set(r, Math.max((o = e.get(r)) != null ? o : 0, n));
      }
    }
    ((l.getGroupInteractionTimes = e),
      (l.getPersonKey = s),
      (l.isPerson = u),
      (l.isPersonAccount = c),
      (l.toPersonKey = d),
      (l.mergeGroupInteractionTimes = m));
  },
  98,
);
