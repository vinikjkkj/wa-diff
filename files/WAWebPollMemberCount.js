__d(
  "WAWebPollMemberCount",
  ["WAWebBotGroupGatingUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.filter(function (e) {
        var t = e.id;
        return t.isBot();
      }).length;
      return t > 0 &&
        o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled()
        ? e.length - t
        : e.length;
    }
    l.getPollMemberCount = e;
  },
  98,
);
