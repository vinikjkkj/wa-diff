__d(
  "MAIBAV2TerminalResponseClassifier",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t = e.hasBotResponse,
        n = e.hasCompleteModelResponse,
        r = n === void 0 ? !1 : n,
        o = e.hasConversation,
        a = e.hasPayloadErrors,
        i = e.isFinal,
        l = e.isHandoverActive;
      return a
        ? { outcome: "FAIL", reason: "graphql_payload_error" }
        : i
          ? t || (l && o)
            ? { outcome: "SUCCESS", reason: null }
            : { outcome: "FAIL", reason: "no_bot_response" }
          : r
            ? { outcome: "SUCCESS", reason: null }
            : {
                outcome: "FAIL",
                reason: t ? "non_final_response" : "no_bot_response",
              };
    }
    i.default = e;
  },
  66,
);
