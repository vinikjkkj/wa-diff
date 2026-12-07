__d(
  "WAWebBizBroadcastForYouNetworkSuggestionAction",
  [
    "WALogger",
    "WAPromiseTimeout",
    "WAWebBizBroadcastForYouNetworkSuggestionJob",
    "WAWebFetchWithAdAccountToken",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 15e3;
    async function u() {
      try {
        return await o("WAPromiseTimeout").promiseTimeout(
          o("WAWebFetchWithAdAccountToken").fetchWithAdAccountToken(
            function (e) {
              return e.type === "WAA"
                ? o(
                    "WAWebBizBroadcastForYouNetworkSuggestionJob",
                  ).queryForYouNetworkSuggestion(e.token)
                : Promise.resolve({ outcome: "failed" });
            },
          ),
          s,
          "BB For You network suggestion timed out",
        );
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "BB For You network suggestion failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("bb-for-you-network-suggestion-failed"),
          { outcome: "failed" }
        );
      }
    }
    l.fetchForYouNetworkSuggestion = u;
  },
  98,
);
