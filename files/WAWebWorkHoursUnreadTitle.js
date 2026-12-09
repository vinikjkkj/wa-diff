__d(
  "WAWebWorkHoursUnreadTitle",
  [
    "WAWebChatCollection",
    "WAWebChatShowUnreadInTitle",
    "WAWebWorkHoursSilence",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return o("WAWebWorkHoursSilence").onMessagesSilenceChange(function () {
        o("WAWebChatCollection").ChatCollection.forEach(function (e) {
          return o("WAWebChatShowUnreadInTitle").computeShowUnreadInTitle(e);
        });
      });
    }
    l.startWorkHoursUnreadTitleSync = e;
  },
  98,
);
