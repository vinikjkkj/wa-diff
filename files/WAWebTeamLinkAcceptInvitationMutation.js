__d(
  "WAWebTeamLinkAcceptInvitationMutation",
  [
    "WAWebFetchWithAdAccountToken",
    "WAWebGraphQLServerError",
    "WAWebRelayClient",
    "WAWebTeamLinkAcceptInvitationMutation.graphql",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = [3095079, 3095080, 3095081, 3095076],
      u = 4563029,
      c =
        e !== void 0
          ? e
          : (e = n("WAWebTeamLinkAcceptInvitationMutation.graphql"));
    async function d(e, t) {
      try {
        var n = await o("WAWebFetchWithAdAccountToken").fetchWithAdAccountToken(
          function (n) {
            return o("WAWebRelayClient").commitMutation(
              c,
              { providerId: e, nonce: t },
              { environmentType: "facebook", accessToken: n },
            );
          },
        );
        return (n == null
          ? void 0
          : n.whatsapp_teamlink_agent_accept_invitation) == null
          ? {
              type: "error",
              error: r("err")("accept invitation returned no result"),
            }
          : { type: "success" };
      } catch (e) {
        return m(e, s)
          ? { type: "invalid-code" }
          : m(e, [u])
            ? { type: "ineligible" }
            : {
                type: "error",
                error:
                  e instanceof Error
                    ? e
                    : r("err")("acceptTeamLinkInvitation failed"),
              };
      }
    }
    function m(e, t) {
      var n, r;
      return (
        e instanceof o("WAWebGraphQLServerError").GraphQLServerError &&
        ((n = (r = e.source) == null ? void 0 : r.errors) != null
          ? n
          : []
        ).some(function (e) {
          var n = e.code;
          return t.includes(n);
        })
      );
    }
    l.acceptTeamLinkInvitation = d;
  },
  98,
);
