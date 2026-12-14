__d(
  "WAWebContactsAndGroupsNewMediaRules",
  [
    "WAWebBotUtils",
    "WAWebChatTrustReason",
    "WAWebContactGetters",
    "WAWebContactsAndGroupsMyGroups",
    "WAWebFrontendChatGetters",
    "WAWebFrontendContactGetters",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebMuteGetters",
    "WAWebUserUtils",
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
      var a = o("WAWebMsgGetters").getEphemeralExpirationTimestamp(t),
        i = o("WAWebMsgGetters").getId(t),
        l = i.remote;
      return (
        s(t) != null &&
        (l.isGroup() || l.isRegularUser()) &&
        !o("WAWebMsgGetters").getIsSentByMe(t) &&
        !o("WAWebMsgGetters").getIsViewOnce(t) &&
        !e.has(t.viewMode) &&
        o("WAWebMsgGetters").getT(t) > n &&
        (a == null || a > r || o("WAWebMsgGetters").getIsKept(t))
      );
    }
    function c(e) {
      return (
        !e.archive &&
        !o("WAWebMuteGetters").getIsMuted(e.mute) &&
        (m(e) || p(e))
      );
    }
    function d(e) {
      return (
        o("WAWebFrontendContactGetters").getIsMyContact(e.contact) ||
        (e.notSpam &&
          e.notSpamReason != null &&
          e.notSpamReason !==
            o("WAWebChatTrustReason").ChatTrustReason.Restored)
      );
    }
    function m(e) {
      var t;
      return (
        o("WAWebContactsAndGroupsMyGroups").isMyGroup(e) &&
        !o("WAWebFrontendChatGetters").getIsCommunity(e) &&
        ((t = e.groupMetadata) == null
          ? void 0
          : t.participants.iAmMember()) === !0
      );
    }
    function p(e) {
      var t = e.contact,
        n = e.id;
      return (
        n.isRegularUser() &&
        !o("WAWebUserUtils").isMeAccount(n) &&
        !o("WAWebBotUtils").isMetaOperatedAccount(n) &&
        !e.isLocked &&
        o("WAWebFrontendChatGetters").getShouldAppearInList(e) &&
        !o("WAWebContactGetters").getIsBusiness(t) &&
        !o("WAWebFrontendContactGetters").getIsContactBlocked(t)
      );
    }
    ((l.getNewMediaKind = s),
      (l.isNewMediaMsg = u),
      (l.isNewMediaChat = c),
      (l.hasNewMediaPersonTrust = d));
  },
  98,
);
