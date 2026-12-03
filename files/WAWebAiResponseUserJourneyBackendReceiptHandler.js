__d(
  "WAWebAiResponseUserJourneyBackendReceiptHandler",
  [
    "WAConcurrentIterate",
    "WALogger",
    "WAWebAiResponseUserJourneyBackendLogger",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 10;
    async function u(t) {
      var n = [];
      (await o("WAConcurrentIterate").concurrentIterate(
        t.length,
        function (e) {
          return c(t[e], n);
        },
        s,
      ),
        n.length > 0 &&
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[ai response user journey] ",
                  " of ",
                  " receipts failed",
                ])),
              n.length,
              t.length,
            )
            .catching(r("getErrorSafe")(n[0]))
            .sendLogs("ai-response-user-journey-receipt-handler-failed"));
    }
    async function c(e, t) {
      try {
        await o(
          "WAWebAiResponseUserJourneyBackendLogger",
        ).aiResponseUserJourneyBackendLogger.logPersistedResponseReceived(e);
      } catch (e) {
        t.push(e);
      }
    }
    l.handleAiResponseUserJourneyReceipts = u;
  },
  98,
);
