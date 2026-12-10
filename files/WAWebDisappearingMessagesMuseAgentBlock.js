__d(
  "WAWebDisappearingMessagesMuseAgentBlock",
  [
    "fbt",
    "WAWebChatEphemerality",
    "WAWebChatGetters",
    "WAWebMuseGroupAgentPresence",
    "WAWebStateUtils",
  ],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      var t = o("WAWebStateUtils").unproxy(e);
      return (
        o("WAWebChatGetters").getIsGroup(t) &&
        o("WAWebMuseGroupAgentPresence").hasMuseGroupAgent(t.groupMetadata)
      );
    }
    function u(t) {
      return !o("WAWebChatEphemerality").isEphemeralSettingOn(t) && e(t);
    }
    function c() {
      return s._(/*BTDS*/ "");
    }
    ((l.isDisappearingMessagesBlockedByMuseAgent = e),
      (l.isDisappearingMessagesTurnOnBlocked = u),
      (l.getDisappearingMessagesBlockedByMuseAgentText = c));
  },
  226,
);
