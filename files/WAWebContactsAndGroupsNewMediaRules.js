__d(
  "WAWebContactsAndGroupsNewMediaRules",
  [
    "WAWebContactsAndGroupsMyGroups",
    "WAWebFrontendChatGetters",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebMuteGetters",
    "WAWebViewMode.flow",
  ],
  function (t, n, r, o, a, i, l) {
    var e = new Set([
      o("WAWebViewMode.flow").ViewModeType.HIDDEN,
      o("WAWebViewMode.flow").ViewModeType.POLL_MEDIA,
      o("WAWebViewMode.flow").ViewModeType.SCHEDULED_MESSAGE,
    ]);
    function s(e) {
      var t = o("WAWebMsgGetters").getType(e);
      return t === o("WAWebMsgType").MSG_TYPE.IMAGE
        ? "photo"
        : t === o("WAWebMsgType").MSG_TYPE.VIDEO
          ? o("WAWebMsgGetters").getIsGif(e)
            ? null
            : "video"
          : t === o("WAWebMsgType").MSG_TYPE.DOCUMENT
            ? "document"
            : null;
    }
    function u(t, n, r) {
      var a = o("WAWebMsgGetters").getEphemeralExpirationTimestamp(t);
      return (
        s(t) != null &&
        o("WAWebMsgGetters").getId(t).remote.isGroup() &&
        !o("WAWebMsgGetters").getIsSentByMe(t) &&
        !o("WAWebMsgGetters").getIsViewOnce(t) &&
        !e.has(t.viewMode) &&
        o("WAWebMsgGetters").getT(t) > n &&
        (a == null || a > r || o("WAWebMsgGetters").getIsKept(t))
      );
    }
    function c(e) {
      var t;
      return (
        o("WAWebContactsAndGroupsMyGroups").isMyGroup(e) &&
        !o("WAWebFrontendChatGetters").getIsCommunity(e) &&
        !e.archive &&
        !o("WAWebMuteGetters").getIsMuted(e.mute) &&
        ((t = e.groupMetadata) == null
          ? void 0
          : t.participants.iAmMember()) === !0
      );
    }
    ((l.getNewMediaKind = s), (l.isNewMediaMsg = u), (l.isNewMediaGroup = c));
  },
  98,
);
