__d(
  "WAWebAiResponseUserJourneyEditReceipts",
  [
    "WALogger",
    "WAWebAiResponseUserJourneyReceipts",
    "WAWebBotUtils",
    "WAWebMsgGetters",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t, n) {
      var a = n.isReparsing;
      if (!a)
        try {
          var i = u(t);
          i.length > 0 &&
            o(
              "WAWebAiResponseUserJourneyReceipts",
            ).publishAiResponseUserJourneyReceipts(i);
        } catch (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[ai response user journey] failed to publish edited response receipts",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("ai-response-user-journey-edit-receipts-failed");
        }
    }
    function u(e) {
      var t = new Map();
      for (var n of e) {
        var r = n.editedMsgData,
          a = n.isLatest,
          i = n.parentMsg;
        a &&
          o("WAWebBotUtils").isFinalBotEditType(r.botEditType) &&
          !c(i.latestEditMsgKey, r.latestEditMsgKey) &&
          o("WAWebMsgGetters").getIsMetaBotResponse(i) &&
          t.set(i.id.toString(), i.id);
      }
      return Array.from(t.values());
    }
    function c(e, t) {
      return e != null && t != null && e.toString() === t.toString();
    }
    l.publishAiResponseEditReceipts = s;
  },
  98,
);
