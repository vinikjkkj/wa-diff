__d(
  "WAWebUserMessageSendReporterFrontendDeps",
  [
    "WAWebChatThreadLogging",
    "WAWebFrontendWamBotProfile",
    "WAWebMessageSendReporterFrontendDeps",
  ],
  function (t, n, r, o, a, i, l) {
    var e = babelHelpers.extends(
      {},
      o("WAWebMessageSendReporterFrontendDeps")
        .MAIN_WEB_MESSAGE_SEND_REPORTER_FRONTEND_DEPS,
      {
        getWamBotProfile: o("WAWebFrontendWamBotProfile")
          .getFrontendWamBotProfile,
        getMessageKeyHash: o("WAWebChatThreadLogging").getMessageIDHMAC,
      },
    );
    l.USER_MESSAGE_SEND_REPORTER_FRONTEND_DEPS = e;
  },
  98,
);
