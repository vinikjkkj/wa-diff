__d(
  "WAWebPollsSendVoteMsgAction",
  [
    "WATimeUtils",
    "WAWebAck",
    "WAWebAddOnParseWebMsgInfo",
    "WAWebAddonSendMsgData",
    "WAWebFrontendMsgGetters",
    "WAWebFrontendPollVoteGetters",
    "WAWebLidMeUserForChat",
    "WAWebMsgGetters",
    "WAWebMsgKey",
    "WAWebMsgKeyUtils",
    "WAWebMsgType",
    "WAWebNewsletterPollVotesModel",
    "WAWebNewsletterSendVoteMsgAction",
    "WAWebPollsActionsMetricUtils",
    "WAWebPollsCreatePollUpdateVoteMsg",
    "WAWebPollsDailyStatsUtils",
    "WAWebPollsPollVoteCollection",
    "WAWebReferentialMsgKey",
    "WAWebSendAddonMsgChatAction",
    "WAWebSendMsgResultAction",
    "WAWebViewMode.flow",
    "WAWebWamEnumPollActionType",
    "WAWebWid",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t) {
      if (r("WAWebWid").isNewsletter(e.id.remote)) {
        await o("WAWebNewsletterSendVoteMsgAction").sendVote(e, t);
        return;
      }
      await c(e, t);
    }
    async function s(e) {
      if (e instanceof o("WAWebNewsletterPollVotesModel").NewsletterPollVotes) {
        await o("WAWebNewsletterSendVoteMsgAction").resendVote(e);
        return;
      }
      await c(
        o("WAWebFrontendPollVoteGetters").getParentMsg(e),
        new Set(e.selectedOptionLocalIds),
        e.msgKey,
      );
    }
    async function u(e, t, n) {
      var r = babelHelpers.extends({}, t, {
        senderTimestampMs: o(
          "WAWebAddOnParseWebMsgInfo",
        ).getIncreasingLatestSenderTimestampMs(
          n == null ? void 0 : n.senderTimestampMs,
        ),
      });
      return o("WAWebPollsCreatePollUpdateVoteMsg").createPollUpdateVoteMsg(
        r,
        e,
      );
    }
    async function c(e, t, n) {
      var a = o("WAWebFrontendMsgGetters").getChat(e.unsafe()),
        i = o("WAWebLidMeUserForChat").getMeUserLidOrJidForChat(
          a,
          o("WAWebMsgKeyUtils").TranslateMsgKeyType.Addon,
        ),
        l = e.id.remote,
        s =
          n != null
            ? n
            : new (r("WAWebMsgKey"))({
                fromMe: !0,
                remote: l,
                id: await r("WAWebMsgKey").newId(),
                participant: o("WAWebMsgGetters").getIsGroupMsg(e.unsafe())
                  ? i
                  : void 0,
              }),
        c = o("WAWebReferentialMsgKey").getReferentialMsgKey(e),
        m = o("WATimeUtils").unixTimeMs(),
        p = {
          msgKey: s,
          parentMsgKey: c,
          selectedOptionLocalIds: Array.from(t),
          senderTimestampMs: m,
          t: Math.floor(m / 1e3),
          sender: i,
          ack: o("WAWebAck").ACK.CLOCK,
          read: !0,
        },
        _ = o("WAWebPollsPollVoteCollection")
          .PollVoteCollection.getForParentAddressingModeInsensitive([c])[0]
          .getVoteFromSenderAddressingModeInsensitive(i),
        f,
        g = babelHelpers.extends(
          { id: s },
          o("WAWebMsgKeyUtils").msgKeyToTargetInfo(
            s,
            o("WAWebMsgKeyUtils").TranslateMsgKeyType.Addon,
          ),
          {
            kind: o("WAWebMsgType").MsgKind.PollVoteDecrypted,
            type: o("WAWebMsgType").MSG_TYPE.POLL_UPDATE,
            pollUpdateParentKey: o(
              "WAWebReferentialMsgKey",
            ).getReferentialMsgKey(e),
            selectedOptionLocalIds: Array.from(t),
            senderTimestampMs: o(
              "WAWebAddOnParseWebMsgInfo",
            ).getIncreasingLatestSenderTimestampMs(
              _ == null ? void 0 : _.senderTimestampMs,
            ),
            t: Math.floor(m / 1e3),
            ack: o("WAWebAck").ACK.CLOCK,
            read: !0,
            viewMode: o("WAWebViewMode.flow").ViewModeType.VISIBLE,
          },
        );
      o("WAWebAddonSendMsgData").isOptimisticAddonSendSupported(g)
        ? (f = g)
        : (f = await u(e, p, _));
      var h = await o("WAWebSendAddonMsgChatAction").addAndSendAddonToChat(f);
      if (
        h.messageSendResult !== o("WAWebSendMsgResultAction").SendMsgResult.OK
      ) {
        var y = o(
          "WAWebPollsPollVoteCollection",
        ).PollVoteCollection.getByMsgKey(s);
        throw (
          y != null &&
            ((y.ack = o("WAWebAck").ACK.FAILED), (y.isSendFailure = !0)),
          r("err")("Vote send error")
        );
      }
      var C;
      (t.size > 0
        ? (C = _
            ? o("WAWebWamEnumPollActionType").POLL_ACTION_TYPE.CHANGE_VOTE
            : o("WAWebWamEnumPollActionType").POLL_ACTION_TYPE.VOTE)
        : (C = o("WAWebWamEnumPollActionType").POLL_ACTION_TYPE.REMOVE_VOTE),
        o("WAWebPollsActionsMetricUtils").commitPollsActionsMetric(
          babelHelpers.extends(
            {
              action: C,
              chat: o("WAWebFrontendMsgGetters").getChat(e.unsafe()),
            },
            o(
              "WAWebPollsActionsMetricUtils",
            ).getPollMetricFieldsFromCreationMsg(e),
          ),
        ),
        o("WAWebPollsDailyStatsUtils").incrementPollsDailyStat(
          e,
          d(t, _ != null),
          i,
        ));
    }
    function d(e, t) {
      return (function (e) {
        if (Array.isArray(e) && e.length === 2 && e[0] === !0 && e[1] === 0)
          return "vote_delete";
        if (Array.isArray(e) && e.length === 2 && e[0] === !1) {
          var t = e[1];
          if (t > 0) return "vote";
        }
        return "vote_change";
      })([t, e.size]);
    }
    ((l.sendVote = e), (l.resendVote = s));
  },
  98,
);
