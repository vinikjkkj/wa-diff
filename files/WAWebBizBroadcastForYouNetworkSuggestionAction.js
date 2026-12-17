__d(
  "WAWebBizBroadcastForYouNetworkSuggestionAction",
  [
    "WAPromiseTimeout",
    "WAWebBizBroadcastForYouFailureLog",
    "WAWebBizBroadcastForYouNetworkSuggestionJob",
    "WAWebFetchWithAdAccountToken",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 6e4;
    async function s() {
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
          e,
          "BB For You network suggestion timed out",
        );
      } catch (e) {
        return (
          o("WAWebBizBroadcastForYouFailureLog").logForYouFailure(
            "bb-for-you-network-suggestion-failed",
            "BB For You network suggestion failed",
            e,
          ),
          { outcome: "failed" }
        );
      }
    }
    l.fetchForYouNetworkSuggestion = s;
  },
  98,
);
