__d(
  "WAWebMexGroupEmailInvitesJob",
  [
    "WACustomError",
    "WAWebMexClient",
    "WAWebMexGroupEmailInvitesJobCreateMutation.graphql",
    "WAWebMexGroupEmailInvitesJobQuery.graphql",
    "WAWebMexGroupEmailInvitesJobRemindMutation.graphql",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 400,
      d = 403,
      m = 409,
      p = 429,
      _ = 500,
      f =
        e !== void 0
          ? e
          : (e = n("WAWebMexGroupEmailInvitesJobCreateMutation.graphql")),
      g =
        s !== void 0 ? s : (s = n("WAWebMexGroupEmailInvitesJobQuery.graphql")),
      h =
        u !== void 0
          ? u
          : (u = n("WAWebMexGroupEmailInvitesJobRemindMutation.graphql"));
    async function y(e, t) {
      var n,
        r = await o("WAWebMexClient").fetchQuery(f, {
          input: { emails: [].concat(t), group_jid: e },
        }),
        a = r.xwa2_group_create_email_invites;
      if (a == null || a.group_jid !== e)
        throw new (o("WACustomError").CustomError)(
          "email invite create response for another group",
        );
      return ((n = a.participant_responses) != null ? n : []).flatMap(
        function (e) {
          var t = e == null ? void 0 : e.email;
          return t == null
            ? []
            : [
                {
                  code: S(e == null ? void 0 : e.error_code),
                  inputEmail: t,
                  invite: L(e == null ? void 0 : e.invite),
                },
              ];
        },
      );
    }
    async function C(e) {
      var t = await o("WAWebMexClient").fetchQuery(g, {
          input: { group_jid: e },
        }),
        n = t.xwa2_group_query_email_invites;
      if (n == null || n.group_jid !== e)
        throw new (o("WACustomError").CustomError)(
          "email invite list response for another group",
        );
      var r = n.invites;
      if (r == null)
        throw new (o("WACustomError").CustomError)(
          "email invite list is missing",
        );
      return r.map(function (e) {
        var t = R(e);
        if (t == null)
          throw new (o("WACustomError").CustomError)(
            "email invite list contains an incomplete invite",
          );
        return t;
      });
    }
    async function b(e, t) {
      var n = await o("WAWebMexClient").fetchQueryWithoutRetry(h, {
          input: { group_jid: e, invite_id: t },
        }),
        r = n.xwa2_group_remind_email_invite;
      return (function (e) {
        return e === "OK"
          ? { code: "OK", invite: v(R(r == null ? void 0 : r.invite), t) }
          : e === "SEND_FAILED"
            ? {
                code: "SEND_FAILED",
                invite: v(R(r == null ? void 0 : r.invite), t),
              }
            : e === "NOT_ALLOWED"
              ? { code: "NOT_ALLOWED", invite: null }
              : e === "NOT_FOUND"
                ? { code: "NOT_FOUND", invite: null }
                : e === "REMIND_LIMIT_REACHED"
                  ? { code: "REMIND_LIMIT_REACHED", invite: null }
                  : { code: "UNKNOWN", invite: null };
      })(r == null ? void 0 : r.code);
    }
    function v(e, t) {
      return (e == null ? void 0 : e.inviteId) === t ? e : null;
    }
    function S(e) {
      return e == null
        ? "OK"
        : e === c
          ? "INVALID_EMAIL"
          : e === d
            ? "PENDING_INVITE_LIMIT_REACHED"
            : e === m
              ? "ALREADY_EXISTS"
              : e === p
                ? "RATE_LIMITED"
                : e === _
                  ? "SEND_FAILED"
                  : "UNKNOWN";
    }
    function R(e) {
      var t = L(e),
        n = e == null ? void 0 : e.email;
      return t == null || n == null || n === ""
        ? null
        : babelHelpers.extends({}, t, {
            email: n,
            remindersCount: E(e == null ? void 0 : e.reminders_count),
          });
    }
    function L(e) {
      var t = e == null ? void 0 : e.invite_id,
        n = Number(e == null ? void 0 : e.expiration_time_in_sec);
      return t == null || t === "" || !Number.isFinite(n) || n <= 0
        ? null
        : { expireTs: n, inviteId: t };
    }
    function E(e) {
      return e != null && Number.isInteger(e) && e >= 0 ? e : null;
    }
    ((l.mexCreateGroupEmailInvites = y),
      (l.mexQueryGroupEmailInvites = C),
      (l.mexRemindGroupEmailInvite = b));
  },
  98,
);
