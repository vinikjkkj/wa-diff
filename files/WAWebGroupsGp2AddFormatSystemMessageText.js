__d(
  "WAWebGroupsGp2AddFormatSystemMessageText",
  [
    "WAWebABProps",
    "WAWebContactCollection",
    "WAWebFormatAddNotification",
    "WAWebFormatParticipantNames",
    "WAWebFrontendContactGetters",
    "WAWebGroupAgentAddAttribution",
    "WAWebMsgModelUtils",
    "WAWebWidFormat",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.msg,
        n = o("WAWebMsgModelUtils").getMsgDisplayName(t),
        r = t.get("author"),
        a = t.recipients || [],
        i = o("WAWebABProps").getABPropConfigValue("web_memlab_fixes_5")
          ? o("WAWebFormatParticipantNames").getFormattedNamesAsText(a)
          : o("WAWebFormatParticipantNames").getFormattedNames(a, !1),
        l = a[0],
        s = l ? o("WAWebContactCollection").ContactCollection.get(l) : void 0,
        u;
      return (
        s
          ? (u = o("WAWebFrontendContactGetters").getFormattedName(s))
          : l
            ? (u = o("WAWebWidFormat").widToFormattedUser(l))
            : (u = ""),
        o("WAWebFormatAddNotification").formatAddNotification({
          author: r,
          authorClickable: n,
          museAgentAddAttribution: o(
            "WAWebGroupAgentAddAttribution",
          ).groupAgentAddAttributionFromBody(t.get("body")),
          subject: l,
          subjectClickable: u,
          participantsClickable: i,
          recipients: a,
        })
      );
    }
    l.default = e;
  },
  98,
);
