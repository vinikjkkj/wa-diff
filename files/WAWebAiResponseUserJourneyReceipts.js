__d(
  "WAWebAiResponseUserJourneyReceipts",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBotBaseGating",
    "WAWebLazyLoadedRetriable",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("WAWebLazyLoadedRetriable")(async function () {
        return r("JSResourceForInteraction")(
          "WAWebAiResponseUserJourneyBackendReceiptHandler",
        )
          .__setRef("WAWebAiResponseUserJourneyReceipts")
          .load();
      }, "WAWebAiResponseUserJourneyBackendReceiptHandler"),
      u = Promise.resolve();
    function c(e) {
      e.length === 0 ||
        o("WAWebBotBaseGating").isAiResponseLoggingKilled() ||
        (u = u
          .then(function () {
            return d(e);
          })
          .catch(m));
    }
    async function d(e) {
      if (!o("WAWebBotBaseGating").isAiResponseLoggingKilled()) {
        var t = await s(),
          n = t.handleAiResponseUserJourneyReceipts;
        await n(e);
      }
    }
    function m(t) {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[ai response user journey] failed to log response receipts",
            ])),
        )
        .catching(r("getErrorSafe")(t))
        .sendLogs("ai-response-user-journey-receipts-failed");
    }
    l.publishAiResponseUserJourneyReceipts = c;
  },
  98,
);
