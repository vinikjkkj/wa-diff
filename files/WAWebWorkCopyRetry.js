__d(
  "WAWebWorkCopyRetry",
  [
    "WAWebABProps",
    "WAWebApiMessageInfoStore",
    "WAWebLidMigrationUtils",
    "WAWebMsgFanoutTypes",
    "WAWebOutgoingMessage",
    "WAWebSendCoexV2RetryMsgJob",
    "WAWebSendMsgCommonApi",
    "WAWebWorkCopySend",
    "WAWebWorkFeature",
    "WAWebWorkTransportBot",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    var e = r("requireDeferred")("WAWebWorkCopyReceiptStore").__setRef(
      "WAWebWorkCopyRetry",
    );
    function s(e, t) {
      return e.equals(o("WAWebWorkTransportBot").WORK_TRANSPORT_BOT_WID)
        ? o("WAWebLidMigrationUtils").toUserLid(t)
        : void 0;
    }
    function u(e, t, n) {
      return e.equals(o("WAWebWorkTransportBot").WORK_TRANSPORT_BOT_WID)
        ? c(t, n)
        : null;
    }
    async function c(t, n) {
      var r = await e.load(),
        a = r.hasPendingWorkCopy;
      return o("WAWebABProps").getABPropConfigValue("work_send_enabled") &&
        t.fromMe &&
        (await a(t, n))
        ? o("WAWebApiMessageInfoStore").RetryEligibilityResult.ELIGIBLE
        : o("WAWebApiMessageInfoStore").RetryEligibilityResult
            .INELIGIBLE_NOT_SENDING_DEVICE;
    }
    function d(e) {
      return e.to.equals(o("WAWebWorkTransportBot").WORK_TRANSPORT_BOT_WID)
        ? { kind: "applicable", result: m(e) }
        : null;
    }
    async function m(e) {
      var t = e.accountLid,
        n = e.msgRecord,
        r = e.recipient,
        a = e.retryCount,
        i = n.data,
        l = i.id.remote,
        s = t != null ? t : l;
      if (r == null || !s.isLid() || (!r.equals(l) && !r.equals(s)))
        return null;
      var u = o("WAWebOutgoingMessage").createOutgoingMessageProtobuf(
          o("WAWebOutgoingMessage").OutgoingMessageOriginType.Retry,
          n,
        ),
        d = await o("WAWebWorkCopySend").getWorkCopySendPlan({
          chat: null,
          chatId: l,
          isAeaE2eeSend: null,
          msg: i,
          msgProtobuf: u,
          option: { fanoutType: o("WAWebMsgFanoutTypes").FanoutType.CHAT },
          stanzaTo: s,
        });
      if (
        d == null ||
        (!o("WAWebWorkFeature").isWork() &&
          (
            await o("WAWebSendMsgCommonApi").filterDeviceWithChangedIdentity(
              n,
              [s],
            )
          ).length === 0)
      )
        return null;
      var m = await o(
        "WAWebSendCoexV2RetryMsgJob",
      ).buildSimpleSignalRetryStanza(
        n,
        a,
        r,
        u,
        d.relayTargets,
        !1,
        {
          destination: l,
          receiverDevice: o("WAWebWorkTransportBot").WORK_TRANSPORT_BOT_WID,
        },
        i.senderOrRecipientAccountTypeHosted === !0,
      );
      return (await c(i.id, t)) ===
        o("WAWebApiMessageInfoStore").RetryEligibilityResult.ELIGIBLE
        ? m
        : null;
    }
    ((l.getWorkCopyRetryLid = s),
      (l.getWorkCopyRetryEligibility = u),
      (l.getWorkCopyRetryDispatch = d));
  },
  98,
);
