__d(
  "WAWebGroupMuseMemberTicketGQL",
  [
    "WACustomError",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebGraphQLServerError",
    "WAWebGroupMuseMemberTicket",
    "WAWebGroupMuseMemberTicketGQLMutation.graphql",
    "WAWebRelayClient",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = 1e4,
      p = { kind: "outage" },
      _ =
        e !== void 0
          ? e
          : (e = n("WAWebGroupMuseMemberTicketGQLMutation.graphql"));
    async function f(e) {
      var t, n;
      try {
        n = await o("WAPromiseTimeout").promiseTimeout(
          o("WAWebRelayClient").commitMutation(
            _,
            { group_jid: e.toString() },
            { environmentType: "whatsapp_web" },
          ),
          m,
        );
      } catch (e) {
        return (v(e), g(e));
      }
      return y(
        (t = n) == null ? void 0 : t.wass_create_group_muse_member_ticket,
      );
    }
    function g(e) {
      var t = h(e);
      return t == null ? p : { kind: "refused", refusal: t };
    }
    function h(e) {
      return o("WAWebGraphQLServerError").isWassRegistrationInProgressError(e)
        ? "being_removed"
        : o("WAWebGraphQLServerError").isWassBotNotFoundError(e)
          ? "not_member"
          : o("WAWebGraphQLServerError").isWassAccountApiNotEnabledError(e)
            ? "not_enabled"
            : null;
    }
    function y(e) {
      var t = C(e == null ? void 0 : e.vm_id),
        n = C(e == null ? void 0 : e.auth_token),
        r = b(e == null ? void 0 : e.expires_in_seconds),
        a = b(e == null ? void 0 : e.session_expires_in_seconds);
      return t == null || n == null || r == null || a == null
        ? (o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[groupMuseMemberTicket] no-value",
              ])),
          ),
          p)
        : {
            kind: "ticket",
            ticket: new (o("WAWebGroupMuseMemberTicket").GroupMuseMemberTicket)(
              {
                authToken: n,
                expiresInSeconds: r,
                sessionExpiresInSeconds: a,
                vmId: t,
              },
            ),
          };
    }
    function C(e) {
      return e === "" ? null : e;
    }
    function b(e) {
      return e != null && e > 0 ? e : null;
    }
    function v(e) {
      if (e instanceof o("WAWebGraphQLServerError").GraphQLServerError) {
        o("WALogger").WARN(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[groupMuseMemberTicket] server-error codes=",
              "",
            ])),
          S(e),
        );
        return;
      }
      if (e instanceof o("WACustomError").TimeoutError) {
        o("WALogger").WARN(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "[groupMuseMemberTicket] timed-out",
            ])),
        );
        return;
      }
      o("WALogger").WARN(
        d ||
          (d = babelHelpers.taggedTemplateLiteralLoose([
            "[groupMuseMemberTicket] request-failed",
          ])),
      );
    }
    function S(e) {
      var t, n;
      return ((t = (n = e.source) == null ? void 0 : n.errors) != null ? t : [])
        .map(function (e) {
          var t = e.code;
          return t;
        })
        .filter(function (e) {
          return typeof e == "number";
        })
        .join(",");
    }
    l.requestGroupMuseMemberTicket = f;
  },
  98,
);
