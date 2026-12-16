__d(
  "WAWebResendMsgAction",
  [
    "WAWebAck",
    "WAWebBackendRuntime",
    "WAWebDBUpdateMessageTable",
    "WAWebFrontendMsgGetters",
    "WAWebMessageSendService",
    "WAWebMessageStoreService",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebMusicResendMsgLoadable",
    "WAWebNewsletterSendMsgAction",
    "WAWebSendHistoryBundleAction",
    "WAWebSendMessageEditAction",
    "WAWebSendMsgRecordAction",
    "WAWebSendMsgResultAction",
    "WAWebUserMessageSendReporter",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      if (o("WAWebMsgGetters").getIsFailed(e)) {
        if (
          e.type === o("WAWebMsgType").MSG_TYPE.MUSIC ||
          e.futureproofType === o("WAWebMsgType").MSG_TYPE.MUSIC
        )
          return (
            o("WAWebUserMessageSendReporter").startManualRetrySendReport(e),
            o("WAWebUserMessageSendReporter").finishManualRetry(
              e,
              o("WAWebMusicResendMsgLoadable").resendMusicMsgLoadable(e),
            )
          );
        if (o("WAWebMsgGetters").getIsEdited(e))
          return (
            o("WAWebBackendRuntime").isWebDiBackendEnabled()
              ? o("WAWebBackendRuntime").runtime(
                  o("WAWebMessageSendService").MessageSendService,
                ).resendLatestEdit
              : o("WAWebSendMessageEditAction").resendLatestEdit
          )(e);
        if (
          o("WAWebFrontendMsgGetters").getAsMms(e) != null &&
          !o("WAWebMsgGetters").getIsNewsletterMsg(e) &&
          e.isUnsentPhoneMsg() &&
          r("justknobx")._("1230")
        )
          return e.resumeRemoteUpload();
        var t = { ack: o("WAWebAck").ACK.CLOCK };
        if (
          ((t.isSendFailure = !1),
          e.enqueueAckUpdate(async function () {
            (await (
              o("WAWebBackendRuntime").isWebDiBackendEnabled()
                ? o("WAWebBackendRuntime").runtime(
                    o("WAWebMessageStoreService").MessageStoreService,
                  ).updateMessageTable
                : o("WAWebDBUpdateMessageTable").updateMessageTable
            )(e.id, t),
              e.set(t));
          }),
          o("WAWebMsgGetters").getIsNewsletterMsg(e))
        ) {
          var n = o("WAWebNewsletterSendMsgAction")
            .resendNewsletterMsg(e)
            .then(function (e) {
              return e && e.messageSendResult;
            });
          return o("WAWebUserMessageSendReporter").finishManualRetry(e, n);
        }
        if (e.type === o("WAWebMsgType").MSG_TYPE.MESSAGE_HISTORY_BUNDLE) {
          o("WAWebUserMessageSendReporter").startManualRetrySendReport(e);
          var a = s()(e).then(function (t) {
            return (
              t.messageSendResult ===
                o("WAWebSendMsgResultAction").SendMsgResult.OK &&
                o(
                  "WAWebSendHistoryBundleAction",
                ).completeGroupHistorySendOnBundleResend(e),
              t.messageSendResult
            );
          });
          return o("WAWebUserMessageSendReporter").finishManualRetry(e, a);
        }
        if (o("WAWebFrontendMsgGetters").getAsMms(e))
          return o("WAWebMsgGetters").getIsSentByMeFromWeb(e)
            ? e.resumeUpload()
            : e.resumeRemoteUpload();
        o("WAWebUserMessageSendReporter").startManualRetrySendReport(e);
        var i = s()(e).then(function (e) {
          return e.messageSendResult;
        });
        return o("WAWebUserMessageSendReporter").finishManualRetry(e, i);
      }
      return Promise.resolve(void 0);
    }
    function s() {
      return o("WAWebBackendRuntime").isWebDiBackendEnabled()
        ? o("WAWebBackendRuntime").runtime(
            o("WAWebMessageSendService").MessageSendService,
          ).sendMsgRecord
        : o("WAWebSendMsgRecordAction").sendMsgRecord;
    }
    l.resendMsg = e;
  },
  98,
);
