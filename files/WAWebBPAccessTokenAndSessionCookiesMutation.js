__d(
  "WAWebBPAccessTokenAndSessionCookiesMutation",
  ["WAWebBPAccessTokenAndSessionCookiesMutation.graphql", "WAWebRelayClient"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("WAWebBPAccessTokenAndSessionCookiesMutation.graphql"));
    async function u(e) {
      var t = await o("WAWebRelayClient").commitMutation(
          s,
          {
            application_id: 656096963291760,
            code: e != null ? { sensitive_string_value: e } : null,
          },
          { environmentType: "whatsapp_web" },
        ),
        n = t == null ? void 0 : t.xwa_bp_access_token_and_session_cookies;
      return n == null
        ? null
        : {
            access_token: n.access_token,
            access_token_type: n.access_token_type,
            bp_id: n.bp_id,
            email_attr: n.email_attr,
            session_cookies: n.session_cookies,
            status: n.status,
          };
    }
    l.fetchBPAccessTokenAndSessionCookies = u;
  },
  98,
);
