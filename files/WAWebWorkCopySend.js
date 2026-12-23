__d(
  "WAWebWorkCopySend",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebBotBaseGating",
    "WAWebCoexV2RelayEditProto",
    "WAWebCoexV2RelayEligibility",
    "WAWebCoexV2SendContribution",
    "WAWebHandleMsgError",
    "WAWebLidMigrationUtils",
    "WAWebMsgFanoutTypes",
    "WAWebMsgGetters",
    "WAWebSendMsgBotStanza",
    "WAWebWorkAccountContactAction",
    "WAWebWorkFeature",
    "WAWebWorkTransportBot",
    "getErrorSafe",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = r("requireDeferred")("WAWebWorkCopyReceiptStore").__setRef(
        "WAWebWorkCopySend",
      );
    async function c(t) {
      var n,
        a = t.chat,
        i = t.chatId,
        l = t.isAeaE2eeSend,
        s = t.msg,
        c = t.msgProtobuf,
        d = t.option,
        m = t.stanzaTo;
      if (
        !o("WAWebABProps").getABPropConfigValue("work_send_enabled") ||
        !_(m, d) ||
        c.messageHistoryBundle != null
      )
        return null;
      var g =
        (n = a == null ? void 0 : a.accountLid) != null
          ? n
          : o("WAWebLidMigrationUtils").toUserLid(m);
      if (!(await p(g, l, c)) || f(s, i)) return null;
      var h = s.id;
      return {
        msgProtobuf: c,
        relayTargets: [o("WAWebWorkTransportBot").WORK_TRANSPORT_BOT_WID],
        seedReceipts: async function () {
          try {
            var t = await u.load(),
              n = t.seedWorkCopyReceipt;
            await n(h, g);
          } catch (t) {
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[wawo] Work copy receipt write failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("wawo-archive-receipt-write-failed");
          }
        },
      };
    }
    async function d(e) {
      var t = e.agentEngagementType,
        n = e.botAttrs,
        r = e.botBody,
        o = e.botNode,
        a = e.editType,
        i = e.msg,
        l = e.plan,
        s = e.relayCarriesCopy;
      if (l == null || s || r != null || o != null || t != null) return null;
      var u = await m(i, l.msgProtobuf, a, n);
      return u == null
        ? null
        : { node: u.node, shouldHaveIdentity: u.shouldHaveIdentity };
    }
    async function m(e, t, n, a) {
      try {
        return await o(
          "WAWebCoexV2SendContribution",
        ).genSimpleSignalBotNodeForTargets(
          e,
          await o("WAWebCoexV2RelayEditProto").genBotRelayProtobuf(
            t,
            o("WAWebMsgGetters").getMessageSecret(e),
          ),
          n,
          [o("WAWebWorkTransportBot").WORK_TRANSPORT_BOT_WID],
          null,
          !1,
          a,
          {
            destination: e.id.remote,
            receiverDevice: o("WAWebWorkTransportBot").WORK_TRANSPORT_BOT_WID,
          },
        );
      } catch (e) {
        return (
          e instanceof o("WAWebHandleMsgError").MessageValidationError ||
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[wawo] failed to build archive copy",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("wawo-archive-copy-build-failed"),
          null
        );
      }
    }
    async function p(e, t, n) {
      return o("WAWebWorkFeature").isWork()
        ? !0
        : t === !0 ||
            e == null ||
            !(await o("WAWebWorkAccountContactAction").isWorkAccountContact(e))
          ? !1
          : t === !1 ||
            !(await o("WAWebCoexV2RelayEligibility").shouldAeaStopRelayCopy(
              e,
              n,
            ));
    }
    function _(e, t) {
      return (
        t.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.CHAT &&
        t.isResendingMsg !== !0 &&
        e.isUser() &&
        !e.isBot() &&
        !e.isFbidBot()
      );
    }
    function f(e, t) {
      var n;
      return (
        (o("WAWebBotBaseGating").isBotEnabled() &&
          (((n = e.invokedBotWid) == null ? void 0 : n.isBot()) === !0 ||
            o("WAWebMsgGetters").getIsBotFeedbackMessage(e))) ||
        o("WAWebSendMsgBotStanza").getIsBizBotFeedback(e, t) ||
        o("WAWebMsgGetters").getIsRevokeForMsgFromOrDeliveredToBot(e)
      );
    }
    ((l.getWorkCopySendPlan = c), (l.genWorkCopyContribution = d));
  },
  98,
);
