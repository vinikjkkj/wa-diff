__d(
  "WAWebWamChatActionEventsLogger",
  ["WALogger", "WAWebChatActionWamEvent"],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e) {
      var t = e.chatActionChatType,
        n = e.chatActionEntryPoint,
        r = e.chatActionType,
        a = e.conversationThreadId,
        i = new (o("WAWebChatActionWamEvent").ChatActionWamEvent)({
          chatActionEntryPoint: n,
          chatActionType: r,
        });
      (t != null && (i.chatActionChatType = t),
        a != null && (i.conversationThreadId = a),
        i.commit());
    }
    function u(t, n) {
      n.resolve()
        .then(function (e) {
          s(babelHelpers.extends({}, t, e));
        })
        .catch(function () {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[chat-action] meta-ai-log-failed",
                ])),
            )
            .sendLogs("chat-action-meta-ai-log-failed");
        });
    }
    ((l.logChatActionEvent = s), (l.logChatActionEventWithCapturedFields = u));
  },
  98,
);
