__d(
  "WAWebBizBroadcastProWebOnboardMutation",
  [
    "WAWebBizBroadcastProWebOnboardMutation.graphql",
    "WAWebCoexBusinessRequest",
    "WAWebGraphQLServerError",
    "WAWebRelayClient",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("WAWebBizBroadcastProWebOnboardMutation.graphql")),
      u = new Set([10, 200, 2655046, 3441043, 4563016]);
    function c(e, t, n) {
      var a = !1;
      return o("WAWebCoexBusinessRequest").sendCoexBusinessRequest(
        async function (i) {
          var l,
            c = i.token,
            d = a;
          a = !0;
          var m;
          try {
            m = await o("WAWebRelayClient").commitMutation(
              s,
              { hasOffboarded: n, requestID: t, sessionID: e },
              { accessToken: c, environmentType: "facebook" },
            );
          } catch (e) {
            if (
              e instanceof o("WAWebGraphQLServerError").GraphQLServerError &&
              e.source.errors.some(function (e) {
                var t = e.code;
                return (
                  u.has(t) ||
                  (d &&
                    o("WAWebGraphQLServerError").GraphQLErrorCode.cast(t) ===
                      o("WAWebGraphQLServerError").GraphQLErrorCode
                        .INVALID_ACCESS_TOKEN)
                );
              })
            )
              return "refused";
            throw e;
          }
          var p = (l = m) == null ? void 0 : l.coex_unified_onboarding;
          if (p == null) throw r("err")("BB Pro onboarding returned no result");
          return p.companion_pairing_info.length > 0
            ? "phone_required"
            : p.onboarded_product_surfaces.some(function (e) {
                  return String(e) === "BB_PRO";
                })
              ? "applied"
              : "refused";
        },
        "bb-pro-web-onboard-request-failed",
      );
    }
    l.onboardBizBroadcastProOnWeb = c;
  },
  98,
);
