__d(
  "WAWebContactsAndGroupsEventRows",
  [
    "WAWebChatGetters",
    "WAWebContactsAndGroupsSampleData",
    "WAWebFrontendChatGetters",
  ],
  function (t, n, r, o, a, i, l) {
    var e = [
        "add",
        "remove",
        "reset",
        "change:isLocked",
        "change:groupType",
        "change:isParentGroup",
        "change:groupMetadata",
      ],
      s = 3600,
      u = 24 * s,
      c = 2 * s,
      d = [{ days: -5, going: 9, hour: 11, name: "Book swap" }],
      m = [
        { days: 1, going: 12, hour: 18, name: "Monthly catch-up" },
        { days: 3, going: 5, hour: 12, name: "Team lunch" },
        { days: 6, going: 8, hour: 19, name: "Movie night" },
      ];
    function p(e, t) {
      return f(m, e, t);
    }
    function _(e, t) {
      return f(d, e, t);
    }
    function f(e, t, n) {
      var r = t.filter(function (e) {
        return !o("WAWebFrontendChatGetters").getIsCommunity(e);
      });
      if (r.length === 0) return [];
      var a = new Date(n * 1e3);
      a.setHours(0, 0, 0, 0);
      var i = Math.floor(a.getTime() / 1e3);
      return e.map(function (e, t) {
        var n = i + e.days * u + e.hour * s;
        return {
          chat: r[t % r.length],
          endTime: n + c,
          key: "sample-event-" + t,
          msgKey: null,
          name: e.name,
          onOpen: o("WAWebContactsAndGroupsSampleData").showSampleDataToast,
          sampleGoingCount: e.going,
          startTime: n,
        };
      });
    }
    function g(e, t) {
      var n;
      return {
        chat: e.chat,
        endTime: e.msg.eventEndTime,
        key: e.msg.id.toString(),
        msgKey: e.msg.id,
        name: (n = e.msg.eventName) != null ? n : "",
        onOpen: function () {
          return t(e);
        },
        sampleGoingCount: null,
        startTime: e.msg.eventStartTime,
      };
    }
    function h(e) {
      return !o("WAWebChatGetters").getIsGroup(e) ||
        e.groupMetadata == null ||
        e.isLocked ||
        o("WAWebFrontendChatGetters").getIsCommunity(e)
        ? !1
        : o("WAWebFrontendChatGetters").getIsCAG(e) ||
            o("WAWebFrontendChatGetters").getShouldAppearInList(e);
    }
    ((l.EVENT_CHAT_EVENTS = e),
      (l.getSampleEventRows = p),
      (l.getSamplePastEventRows = _),
      (l.toEventRow = g),
      (l.isEventGroupChat = h));
  },
  98,
);
