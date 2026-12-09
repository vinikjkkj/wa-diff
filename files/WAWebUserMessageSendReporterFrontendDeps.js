__d(
  "WAWebUserMessageSendReporterFrontendDeps",
  ["WAWebFrontendWamBotProfile", "WAWebMessageSendReporterFrontendDeps"],
  function (t, n, r, o, a, i, l) {
    var e = babelHelpers.extends(
      {},
      o("WAWebMessageSendReporterFrontendDeps")
        .MAIN_WEB_MESSAGE_SEND_REPORTER_FRONTEND_DEPS,
      {
        getWamBotProfile: o("WAWebFrontendWamBotProfile")
          .getFrontendWamBotProfile,
      },
    );
    l.USER_MESSAGE_SEND_REPORTER_FRONTEND_DEPS = e;
  },
  98,
);
