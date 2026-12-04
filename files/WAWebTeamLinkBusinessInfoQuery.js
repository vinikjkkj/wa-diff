__d(
  "WAWebTeamLinkBusinessInfoQuery",
  [
    "WALogger",
    "WAWebFetchWithAdAccountToken",
    "WAWebGraphQLServerError",
    "WAWebRelayClient",
    "WAWebTeamLinkBusinessInfoQuery.graphql",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 4563029,
      c = e !== void 0 ? e : (e = n("WAWebTeamLinkBusinessInfoQuery.graphql"));
    async function d(e) {
      try {
        var t,
          n = await o("WAWebFetchWithAdAccountToken").fetchWithAdAccountToken(
            function (t) {
              return o("WAWebRelayClient").fetchQuery(
                c,
                { providerId: e },
                { environmentType: "facebook", accessToken: t },
              );
            },
          ),
          a = n == null ? void 0 : n.whatsapp_teamlink_business_info,
          i = a == null || (t = a.name) == null ? void 0 : t.trim();
        if (a == null || i == null || i === "")
          return p(r("err")("business info returned no business name"));
        var l = { name: i, pictureUrl: a.owner_profile_picture_url };
        return a.has_joined_team === !0
          ? { type: "joined", business: l }
          : { type: "invited", business: l };
      } catch (e) {
        return m(e) ? { type: "not-invited" } : p(r("getErrorSafe")(e));
      }
    }
    function m(e) {
      var t, n;
      return (
        e instanceof o("WAWebGraphQLServerError").GraphQLServerError &&
        ((t = (n = e.source) == null ? void 0 : n.errors) != null
          ? t
          : []
        ).some(function (e) {
          var t = e.code;
          return t === u;
        })
      );
    }
    function p(e) {
      return (
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "TeamLink business info fetch failed",
              ])),
          )
          .catching(e)
          .sendLogs("teamlink-business-info-failed"),
        { type: "error", error: e }
      );
    }
    l.fetchTeamLinkBusinessInfo = d;
  },
  98,
);
