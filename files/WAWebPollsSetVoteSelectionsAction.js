__d(
  "WAWebPollsSetVoteSelectionsAction",
  ["WAWebPollsPollVoteCollection", "compactMap"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = o(
          "WAWebPollsPollVoteCollection",
        ).PollVoteCollection.getForParentAddressingModeInsensitive([e]),
        a = n[0],
        i = new Map(
          t.map(function (e) {
            return [e.voteMsgKey.toString(), e];
          }),
        ),
        l = r("compactMap")(
          a.filter(function (e) {
            return i.has(e.msgKey.toString());
          }),
          function (e) {
            var t = i.get(e.msgKey.toString());
            return t != null ? { vote: e, selection: t } : null;
          },
        );
      if (l.length !== 0) {
        var s = l.map(function (e) {
          var t = e.vote;
          return t;
        });
        o("WAWebPollsPollVoteCollection").PollVoteCollection.remove(s);
        for (var u of l) {
          var c = u.selection,
            d = u.vote;
          ((d.selectedOptionLocalIds = c.selectedOptionLocalIds),
            (d.lastSuccessfulSelectedOptionLocalIds =
              c.lastSuccessfulSelectedOptionLocalIds));
        }
        o("WAWebPollsPollVoteCollection").PollVoteCollection.add(s);
      }
    }
    l.setPollVoteSelections = e;
  },
  98,
);
