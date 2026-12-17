__d(
  "WAWebMexGroupMembershipRequestRetryJob",
  [
    "WAWebMexClient",
    "WAWebMexGetTypename",
    "WAWebMexGroupMembershipRequestRetryJobMutation.graphql",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("WAWebMexGroupMembershipRequestRetryJobMutation.graphql"));
    async function u(e, t) {
      var n,
        r = await o("WAWebMexClient").fetchQuery(s, {
          group_id: e.toString(),
          participants: [t.toString()],
        }),
        a = ((n = r.xwa2_group_membership_request_update) != null ? n : [])
          .flatMap(function (e) {
            var t;
            return (t = e == null ? void 0 : e.retry_response) != null ? t : [];
          })
          .filter(Boolean);
      return a.some(function (e) {
        return (
          o("WAWebMexGetTypename").getTypename(e) ===
            "XWA2GroupMembershipRequestRetryError" &&
          e.response_code === "NOT_FOUND"
        );
      })
        ? "requestGone"
        : a.some(function (e) {
              return (
                o("WAWebMexGetTypename").getTypename(e) ===
                "XWA2ParticipantSuccess"
              );
            })
          ? "sent"
          : "failed";
    }
    l.mexRetryMembershipRequestAnswers = u;
  },
  98,
);
