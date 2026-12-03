__d(
  "WAWebBizBroadcastHomeMediaErrorUtils",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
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
    i.getMediaFailureCategory = e;
  },
  66,
);
