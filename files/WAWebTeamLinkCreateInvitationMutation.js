__d(
  "WAWebTeamLinkCreateInvitationMutation",
  [
    "WAPromiseTimeout",
    "WAWebFetchAdAccountToken",
    "WAWebFetchWithAdAccountToken",
    "WAWebGraphQLServerError",
    "WAWebRelayClient",
    "WAWebTeamLinkCreateInvitationMutation.graphql",
    "WAWebTeamLinkErrorResult",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 3e4,
      u =
        e !== void 0
          ? e
          : (e = n("WAWebTeamLinkCreateInvitationMutation.graphql"));
    async function c(e, t, n) {
      try {
        var a = await d(function (r) {
            return o("WAPromiseTimeout").promiseTimeout(
              o("WAWebRelayClient").commitMutation(
                u,
                { lid: e, employeeName: t, teamRole: n },
                { environmentType: "facebook", accessToken: r },
              ),
              s,
              "[teamlink] create invitation timed out",
            );
          }),
          i = a == null ? void 0 : a.whatsapp_teamlink_create_agent_invitation;
        return i == null
          ? o("WAWebTeamLinkErrorResult").reportTeamLinkError(
              "create-invitation",
              r("err")("create invitation returned no result"),
            )
          : {
              type: "success",
              invitation: {
                employeeLid: i.employee_lid,
                employeeName: i.employee_name,
                teamRole: i.team_role,
                invitationStatus: i.invitation_status,
                nonceCode: i.nonce_code,
                expiresAt: i.expires_at,
              },
            };
      } catch (e) {
        return o("WAWebTeamLinkErrorResult").reportTeamLinkError(
          "create-invitation",
          e,
        );
      }
    }
    async function d(e) {
      var t = await o("WAWebFetchAdAccountToken").fetchToken();
      if (t.type !== "success")
        throw new (o("WAWebFetchWithAdAccountToken").FetchAdAccountTokenError)(
          t,
        );
      try {
        return await e(t.token);
      } catch (r) {
        if (!m(r)) throw r;
        var n = await o("WAWebFetchAdAccountToken").refreshRejectedToken(
          t.token,
        );
        if (n.type !== "success")
          throw new (o(
            "WAWebFetchWithAdAccountToken",
          ).FetchAdAccountTokenError)(n);
        return e(n.token);
      }
    }
    function m(e) {
      return (
        e instanceof o("WAWebGraphQLServerError").GraphQLServerError &&
        e.source.errors.some(function (e) {
          var t = e.code;
          return (
            o("WAWebGraphQLServerError").GraphQLErrorCode.cast(t) ===
            o("WAWebGraphQLServerError").GraphQLErrorCode.INVALID_ACCESS_TOKEN
          );
        })
      );
    }
    l.createTeamLinkInvitation = c;
  },
  98,
);
