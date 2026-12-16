__d(
  "WAWebSplitCommunityParticipantsUtils",
  ["WAWebUserUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      if (e == null) return { membersInCAG: [], membersNotInCAG: t };
      var n = [];
      t == null ||
        t.forEach(function (t) {
          if (t.isUser()) {
            var r = e.isParticipantWidOrAlternateWidValid(t, function (e) {
              return e != null;
            });
            r || n.push(t);
          }
        });
      var r,
        a = (e != null ? e : [])
          .map(function (e) {
            return e.contact.id;
          })
          .filter(function (e) {
            var t = o("WAWebUserUtils").isMeAccount(e);
            return (t && (r = e), !t);
          }),
        i = r ? [r].concat(a) : a;
      return { membersInCAG: i, membersNotInCAG: n };
    }
    l.splitCommunityParticipants = e;
  },
  98,
);
