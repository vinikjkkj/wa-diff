__d(
  "WAWebAiResponseUserJourneyStoredReceipts",
  [
    "WALogger",
    "WAWebAiResponseUserJourneyReceipts",
    "WAWebCommonMsgUtils",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t) {
      try {
        var n = new Map();
        (t.filter(u).forEach(function (e) {
          var t = e.id;
          return n.set(t.toString(), t);
        }),
          n.size > 0 &&
            o(
              "WAWebAiResponseUserJourneyReceipts",
            ).publishAiResponseUserJourneyReceipts(Array.from(n.values())));
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[ai response user journey] failed to publish stored response receipts",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("ai-response-user-journey-stored-receipts-failed");
      }
    }
    function u(e) {
      return (
        e.type !== o("WAWebMsgType").MSG_TYPE.REVOKED &&
        !o("WAWebCommonMsgUtils").isPlaceholderMsg(e.type) &&
        o("WAWebMsgGetters").getIsMetaBotResponse(e) &&
        !o("WAWebMsgGetters").getIsNotification(e)
      );
    }
    l.publishStoredAiResponseReceipts = s;
  },
  98,
);
