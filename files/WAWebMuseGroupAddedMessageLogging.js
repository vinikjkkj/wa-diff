__d(
  "WAWebMuseGroupAddedMessageLogging",
  [
    "WAWebBotGroupGatingUtils",
    "WAWebCmd",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebGroupAgentPrivacyNoticeKind",
    "WAWebHatchUserJourneyWamEvent",
    "WAWebUnifiedSession",
    "WAWebWamEnumHatchActionType",
    "WAWebWamEnumTsSurface",
  ],
  function (t, n, r, o, a, i, l) {
    var e = !1,
      s = null,
      u = new Set();
    function c(e, t, n) {
      return (
        e ===
          o("WAWebCommonMsgSubtypeTypes").MsgSubtype
            .GroupTransitionToBotGroupSystemMsg &&
        o("WAWebGroupAgentPrivacyNoticeKind").getGroupAgentPrivacyNotice(t, n)
          .kind ===
          o("WAWebGroupAgentPrivacyNoticeKind").GroupAgentPrivacyNoticeKind
            .MUSE &&
        o("WAWebBotGroupGatingUtils").isMuseGroupAgentRenderingEnabled()
      );
    }
    function d(e) {
      var t;
      (m(), e.remote.equals(s) || p(e.remote));
      var n = e.toString();
      u.has(n) ||
        (u.add(n),
        new (o("WAWebHatchUserJourneyWamEvent").HatchUserJourneyWamEvent)({
          hatchActionType: o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
            .MUSE_GROUP_ADDED_MESSAGE_IMPRESSION,
          hatchSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_THREAD,
          unifiedSessionId:
            (t = o(
              "WAWebUnifiedSession",
            ).UnifiedSessionManager.getSessionId()) != null
              ? t
              : void 0,
        }).commit());
    }
    function m() {
      e ||
        ((e = !0),
        o("WAWebCmd").Cmd.on("open_chat", function (e) {
          var t = e.chat;
          t.id.equals(s) || p(t.id);
        }),
        o("WAWebCmd").Cmd.on("close_chat", function (e) {
          e.id.equals(s) && p(null);
        }),
        o("WAWebCmd").Cmd.on("close_active_chat", function () {
          return p(null);
        }));
    }
    function p(e) {
      ((s = e), u.clear());
    }
    ((l.isMuseGroupAddedMessage = c),
      (l.logMuseGroupAddedMessageImpression = d));
  },
  98,
);
