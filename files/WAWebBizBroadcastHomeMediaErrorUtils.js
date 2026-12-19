__d(
  "WAWebBizBroadcastHomeMediaErrorUtils",
  ["WALogger", "WAWebBizBroadcastForYouFailureLog"],
  function (t, n, r, o, a, i, l) {
    var e = new Set([
      "AbortError",
      "FetchAdAccountTokenError",
      "GraphQLServerError",
      "NetworkError",
      "TimeoutError",
      "bootload",
      "network",
    ]);
    function s(e) {
      return (function (e) {
        return e === "AbortError"
          ? "abort"
          : e === "FetchAdAccountTokenError"
            ? "account-auth"
            : e === "GraphQLServerError"
              ? "graphql"
              : e === "NetworkError"
                ? "network"
                : e === "SyntaxError"
                  ? "syntax-error"
                  : e === "TimeoutError"
                    ? "timeout"
                    : e === "TypeError"
                      ? "type-error"
                      : "unknown";
      })(e instanceof Error ? e.name : null);
    }
    function u(t, n, r) {
      var a = o("WAWebBizBroadcastForYouFailureLog").getErrorKind(r);
      if (!e.has(a)) {
        t.sendLogs(n);
        return;
      }
      t.tags(a).sendLogs(n, {
        sampling: 0,
        sendLogsType: o("WALogger").SendLogsType.COUNTING_STAT,
        skipFBLoggerReporting: !0,
      });
    }
    ((l.getMediaFailureCategory = s), (l.sendHomeFailureLogs = u));
  },
  98,
);
