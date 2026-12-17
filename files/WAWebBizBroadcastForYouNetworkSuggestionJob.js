__d(
  "WAWebBizBroadcastForYouNetworkSuggestionJob",
  [
    "WAWebBizBroadcastForYouFailureLog",
    "WAWebBizBroadcastForYouNetworkSuggestionJobQuery.graphql",
    "WAWebRelayClient",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      var r,
        a,
        i,
        l = await o("WAWebRelayClient").fetchQuery(
          e !== void 0
            ? e
            : (e = n(
                "WAWebBizBroadcastForYouNetworkSuggestionJobQuery.graphql",
              )),
          {},
          { accessToken: t, environmentType: "facebook" },
        ),
        s = l == null ? void 0 : l.xfb_wa_bb_for_you_network_suggestion,
        d = s == null ? void 0 : s.outcome,
        m = s == null || (r = s.suggestion) == null ? void 0 : r.source,
        p = m == null ? null : c(m),
        _ = s == null || (a = s.suggestion) == null ? void 0 : a.asset_id,
        f = s == null || (i = s.suggestion) == null ? void 0 : i.image_url;
      return d == null
        ? u("no outcome")
        : (function (e) {
            if (e === "FOUND") {
              var t;
              if (p != null && _ != null && f != null)
                return {
                  assetId: _,
                  imageUrl: f,
                  outcome: "found",
                  source: p,
                  text:
                    s == null || (t = s.suggestion) == null ? void 0 : t.text,
                };
            }
            return e === "FOUND"
              ? u(
                  m != null && p == null
                    ? "unknown source"
                    : "incomplete suggestion",
                )
              : e === "NONE"
                ? { outcome: "none" }
                : e === "UNAVAILABLE"
                  ? { outcome: "unavailable" }
                  : u("unknown outcome");
          })(d);
    }
    function u(e) {
      return (
        o("WAWebBizBroadcastForYouFailureLog").logForYouFailure(
          "bb-for-you-network-suggestion-malformed",
          "BB For You network suggestion is malformed",
          e,
        ),
        { outcome: "failed" }
      );
    }
    function c(e) {
      return e === "NATIVE_AD"
        ? "native_ad"
        : e === "CATALOG"
          ? "catalog"
          : e === "FACEBOOK"
            ? "facebook"
            : e === "INSTAGRAM"
              ? "instagram"
              : null;
    }
    l.queryForYouNetworkSuggestion = s;
  },
  98,
);
