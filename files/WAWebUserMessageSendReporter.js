__d(
  "WAWebUserMessageSendReporter",
  [
    "WAWebFrontendMsgGetters",
    "WAWebMessageSendReporter",
    "WAWebMsgInfoUtils",
    "WAWebSendMsgResultAction",
    "WAWebUserMessageSendReporterFrontendDeps",
    "WAWebWamEnumMessageSendResultType",
    "WAWebWamEnumMessageSendRetrySource",
    "WAWebWamMsgUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t,
        n = e.chat,
        r = e.messageKeyHash,
        a = e.msg,
        i = e.retrySource,
        l = a.id.remote,
        s = !!(
          !(n == null || (t = n.groupMetadata) == null) && t.isLidAddressingMode
        );
      return new (o("WAWebMessageSendReporter").MessageSendReporter)(
        a,
        babelHelpers.extends(
          {},
          o("WAWebMsgInfoUtils").getGroupMessageSendReporterOptions(
            l,
            o("WAWebWamMsgUtils").msgIsLid(a, l, s),
          ),
          {
            frontendDeps: o("WAWebUserMessageSendReporterFrontendDeps")
              .USER_MESSAGE_SEND_REPORTER_FRONTEND_DEPS,
            messageKeyHash: r,
            retrySource: i,
          },
        ),
      );
    }
    function s(t) {
      var n;
      t.wamMessageSendReporter = e({
        chat: o("WAWebFrontendMsgGetters").getMaybeChat(t),
        messageKeyHash:
          (n = t.wamMessageSendReporter) == null
            ? void 0
            : n.getMessageKeyHash(),
        msg: t,
        retrySource: o("WAWebWamEnumMessageSendRetrySource")
          .MESSAGE_SEND_RETRY_SOURCE.MANUAL,
      });
    }
    function u(e, t) {
      return t.then(
        function (t) {
          return (
            t !== o("WAWebSendMsgResultAction").SendMsgResult.OK && c(e),
            t
          );
        },
        function (t) {
          throw (c(e), t);
        },
      );
    }
    function c(e) {
      var t = e.wamMessageSendReporter;
      t == null ||
        !t.isManualRetry() ||
        t.isPosted() ||
        t.postFailure({
          result: o("WAWebWamEnumMessageSendResultType")
            .MESSAGE_SEND_RESULT_TYPE.ERROR_UNKNOWN,
          isTerminal: !0,
        });
    }
    ((l.createUserMessageSendReporter = e),
      (l.startManualRetrySendReport = s),
      (l.finishManualRetry = u));
  },
  98,
);
