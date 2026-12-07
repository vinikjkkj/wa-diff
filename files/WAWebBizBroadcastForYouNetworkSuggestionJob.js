__d(
  "WAWebBizBroadcastForYouNetworkSuggestionJob",
  [
    "WALogger",
    "WAWebBizBroadcastForYouNetworkSuggestionJobQuery.graphql",
    "WAWebRelayClient",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t) {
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
        u = s == null ? void 0 : s.outcome,
        m = s == null || (r = s.suggestion) == null ? void 0 : r.source,
        p = m == null ? null : d(m),
        _ = s == null || (a = s.suggestion) == null ? void 0 : a.asset_id,
        f = s == null || (i = s.suggestion) == null ? void 0 : i.image_url;
      return u == null
        ? c("no outcome")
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
              ? c(
                  m != null && p == null
                    ? "unknown source"
                    : "incomplete suggestion",
                )
              : e === "NONE"
                ? { outcome: "none" }
                : e === "UNAVAILABLE"
                  ? { outcome: "unavailable" }
                  : c("unknown outcome");
          })(u);
    }
    function c(e) {
      return (
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "BB For You network suggestion is malformed: ",
                "",
              ])),
            e,
          )
          .sendLogs("bb-for-you-network-suggestion-malformed"),
        { outcome: "failed" }
      );
    }
    function d(e) {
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
    l.queryForYouNetworkSuggestion = u;
  },
  98,
);
