__d(
  "WAWebChatTrust",
  [
    "WAWebBusinessProfileTypes",
    "WAWebChatGetters",
    "WAWebChatTrustGating",
    "WAWebChatTrustReason",
    "WAWebChatTrustStatus",
    "WAWebFrontendContactGetters",
    "WAWebFrontendMsgGetters",
    "WAWebIsUserInitiatedOutgoingMsg",
    "WAWebMsgGetters",
    "WAWebStateUtils",
    "WAWebUserUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return C(e, t);
    }
    function s(e) {
      return (
        o("WAWebChatTrustGating").isLegacyTrustRecomputeEnabled() &&
        e.id.isUser() &&
        e.notSpam === !0 &&
        (e.notSpamReason == null ||
          e.notSpamReason ===
            o("WAWebChatTrustReason").ChatTrustReason.Restored)
      );
    }
    function u(e) {
      return e.notSpam && !s(e);
    }
    function c(e) {
      return !e.isTrusted() || s(e);
    }
    function d(t) {
      return (
        !o("WAWebChatTrustGating").isChatTrustV2Enabled() ||
        o("WAWebChatTrustStatus").isChatlessStatus(t.id) ||
        (o("WAWebFrontendMsgGetters").getMaybeChat(t) != null && e(t))
      );
    }
    function m(e) {
      var t;
      return o("WAWebChatGetters").getIsGroup(e)
        ? (e.isReadOnly && !o("WAWebChatTrustGating").isChatTrustV2Enabled()) ||
            e.notSpam ||
            ((t = e.groupMetadata) == null
              ? void 0
              : t.isTrustedForAutoDownload()) === !0 ||
            g(e)
        : e.isTrusted();
    }
    function p(e) {
      return o("WAWebIsUserInitiatedOutgoingMsg").isUserInitiatedOutgoingMsg(e)
        ? o("WAWebChatTrustGating").isChatTrustV2Enabled()
          ? !h(e) && !y(e)
          : !0
        : !1;
    }
    function _(e, t, n) {
      n === void 0 && (n = f);
      var r = o("WAWebStateUtils").unproxy(e),
        a = o("WAWebChatTrustGating").isChatTrustV2Enabled() && h(r);
      if (
        (!a &&
          o("WAWebUserUtils").isMeAccount(o("WAWebMsgGetters").getSender(r))) ||
        (!a &&
          r.senderObj != null &&
          o("WAWebFrontendContactGetters").getIsMyContact(r.senderObj))
      )
        return !0;
      var i = o("WAWebFrontendMsgGetters").getChat(r);
      if (
        o("WAWebChatGetters").getIsGroup(i) ||
        o("WAWebChatGetters").getIsNewsletter(i)
      )
        return t(i);
      if (
        o("WAWebMsgGetters").getIsPSA(r) ||
        o("WAWebMsgGetters").getIsCAPISupport(r) ||
        r.isFromTemplate
      )
        return !0;
      var l = o("WAWebChatGetters").getIsGroup(i) ? r.senderObj : i.contact;
      return (l == null ? void 0 : l.verifiedLevel) ===
        o("WAWebBusinessProfileTypes").VERIFIED_LEVEL.HIGH
        ? !0
        : n(i);
    }
    function f(e) {
      return e.notSpam;
    }
    function g(e) {
      return o("WAWebChatTrustGating").isChatTrustV2Enabled()
        ? e.getAllMsgs().some(p)
        : e.hasMaybeSentMsgToChat();
    }
    function h(e) {
      return e.groupHistoryIndividualMessageInfo != null;
    }
    function y(e) {
      return e.bizBotType != null;
    }
    function C(e, t) {
      var n = o("WAWebStateUtils").unproxy(e),
        r = o("WAWebStateUtils").unproxy(t != null ? t : n);
      return !r.fromQuotedMsg && _(r, m, u) && (r === n || _(n, m, u));
    }
    ((l.canAutoDownloadMedia = e),
      (l.needsTrustReason = s),
      (l.hasRecordedTrust = u),
      (l.shouldRecordTrustOnSend = c),
      (l.canFetchChatThumbnail = d),
      (l.isChatTrustedForAutoDownload = m),
      (l.isUserSendForChatTrust = p),
      (l.isMsgTrusted = _));
  },
  98,
);
