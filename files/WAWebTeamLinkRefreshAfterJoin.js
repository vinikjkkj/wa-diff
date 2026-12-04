__d(
  "WAWebTeamLinkRefreshAfterJoin",
  [
    "WALogger",
    "WAWebAuthAgentFeaturePolicyQuery",
    "WAWebBusinessProfileCollection",
    "WAWebFeatureControlCache",
    "WAWebUserPrefsMeUser",
    "WAWebUserUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    async function c() {
      try {
        var t = await Promise.all(d().map(m)),
          n = t.some(function (e) {
            return (e == null ? void 0 : e.isAuthorizedAgent) === !0;
          });
        n && (await o("WAWebFeatureControlCache").markUserAsAA());
        var a = await o(
          "WAWebAuthAgentFeaturePolicyQuery",
        ).fetchAndCacheAuthAgentFeaturePolicy();
        a.type === "error"
          ? o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "TeamLink post-join policy fetch failed",
                  ])),
              )
              .catching(a.error)
              .sendLogs("teamlink-post-join-policy-fetch-failed")
          : n &&
            a.type === "not_authorized_agent" &&
            (await o("WAWebFeatureControlCache").markUserAsAA());
      } catch (e) {
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "TeamLink post-join refresh failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("teamlink-post-join-refresh-failed");
      }
    }
    function d() {
      var e = o("WAWebUserUtils").getMeLidUserOrThrow(),
        t = o("WAWebUserPrefsMeUser").getMaybeMePnUser();
      return t != null ? [e, t] : [e];
    }
    async function m(e) {
      try {
        return await o(
          "WAWebBusinessProfileCollection",
        ).BusinessProfileCollection.fetchBizProfile(e);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "TeamLink post-join profile refresh failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("teamlink-post-join-profile-refresh-failed"),
          null
        );
      }
    }
    l.refreshAfterTeamLinkJoin = c;
  },
  98,
);
