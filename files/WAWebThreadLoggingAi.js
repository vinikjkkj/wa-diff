__d(
  "WAWebThreadLoggingAi",
  [
    "WALogger",
    "WAWebThreadLoggingFalco",
    "WamThreadInteractionDataAiFalcoEvent",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      try {
        await Promise.all(t.map(u));
      } catch (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "ctlv2: error uploading Ai Falco event",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("thread-logging-ai-upload-failure");
      }
    }
    function u(e) {
      var t = c(e);
      return o("WAWebThreadLoggingFalco").logThreadInteractionFalcoEvent(
        r("WamThreadInteractionDataAiFalcoEvent"),
        function () {
          return t;
        },
      );
    }
    function c(e) {
      var t = e.event,
        n = e.threadDs,
        r = e.threadId;
      return {
        thread_ds: n,
        thread_id: r,
        total_message_from_agent_cnt: t.botMessagesReceived,
        total_message_to_agent_cnt: t.botMessagesSent,
      };
    }
    l.logThreadInteractionAiEvents = s;
  },
  98,
);
