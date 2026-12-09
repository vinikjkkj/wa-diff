__d(
  "WAWebMsgEditCapability",
  [
    "WAWebBizAiAgentGating",
    "WAWebBizBroadcastProChatUtils",
    "WAWebChatGroupUtils",
    "WAWebDisplayType",
    "WAWebFrontendChatGetters",
    "WAWebFrontendMsgGetters",
    "WAWebMessageEditUtils",
    "WAWebMsgActionCapability",
    "WAWebMsgGetters",
    "WAWebMsgMayFail",
    "WAWebMsgType",
    "WAWebStateUtils",
    "cr:17680",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return !o("WAWebMsgActionCapability").isBizAiAgent1pIn1to1Chat(e, t) ||
        e.type !== o("WAWebMsgType").MSG_TYPE.CHAT
        ? !1
        : !o("WAWebMsgActionCapability").isEditChatRestricted(e, t) &&
            o("WAWebMsgActionCapability").passesEditMessageBaseChecks(
              e,
              t,
              !o("WAWebMsgMayFail").msgMayFail(e),
            ) &&
            !o("WAWebMsgGetters").getIsQuestion(e) &&
            !o("WAWebBizBroadcastProChatUtils").getIsBizBroadcastProChat(t) &&
            !o("WAWebFrontendChatGetters").getIsCapiHostedGroup(t) &&
            o("WAWebChatGroupUtils").canSendIgnoringAiAgentBlock(t);
    }
    function s(e) {
      return (
        o("WAWebMsgActionCapability").isBizAiAgent1pIn1to1Chat(
          e,
          o("WAWebFrontendMsgGetters").getMaybeChat(e),
        ) && o("WAWebBizAiAgentGating").isAiAgentMessageEditingEnabled()
      );
    }
    function u(e) {
      return s(e)
        ? o("WAWebMessageEditUtils").isParentWithinEditUIWindow({
            parentTsInSeconds: e.t,
            msgKey: e.id,
          })
        : !0;
    }
    function c(e) {
      return e.type !== o("WAWebMsgType").MSG_TYPE.INTERACTIVE && u(e);
    }
    function d(e) {
      switch (e) {
        case o("WAWebDisplayType").DISPLAY_TYPE.CONVERSATION:
        case o("WAWebDisplayType").DISPLAY_TYPE.ANNOUNCEMENT:
          return !0;
        case o("WAWebDisplayType").DISPLAY_TYPE.NEWSLETTER:
          return !0;
        default:
          return !1;
      }
    }
    function m(e) {
      if (
        (n("cr:17680") == null
          ? void 0
          : n("cr:17680").messageEditRestrictionEnabled()) === !1
      )
        return !0;
      var t = o("WAWebStateUtils").unproxy(e);
      if (o("WAWebMsgGetters").getIsQuestion(t)) return !1;
      var r =
        o("WAWebMsgActionCapability").canEditTextInternal(t, !0) ||
        o("WAWebMsgActionCapability").canEditCaptionInternal(t, !0) ||
        o("WAWebMsgActionCapability").canEditPollInternal(t, !0);
      return r
        ? o("WAWebMessageEditUtils").isParentWithinEditUIWindow({
            parentTsInSeconds: t.t,
            msgKey: t.id,
          })
          ? !0
          : s(t) ||
            o("WAWebMessageEditUtils").isMessageYourselfEditExempt({
              msgKey: t.id,
              msgType: t.type,
            })
        : !1;
    }
    function p(e, t, n) {
      return (
        m(e) &&
        d(t) &&
        !o("WAWebBizBroadcastProChatUtils").getIsBizBroadcastProChat(n) &&
        !o("WAWebFrontendChatGetters").getIsCapiHostedGroup(n)
      );
    }
    ((l.isBizAiAgentTextEditOpportunity = e),
      (l.shouldCoachAgentEdit = s),
      (l.shouldDeliverAgentEditToRecipient = u),
      (l.canDeliverEditProtocolMessage = c),
      (l.displayTypeSupportsEditing = d),
      (l.canEnterEditingFlow = m),
      (l.canShowMsgEditAction = p));
  },
  98,
);
