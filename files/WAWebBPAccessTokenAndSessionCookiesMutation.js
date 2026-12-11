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
    async function u(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.includeSessionCookies,
        a = r === void 0 ? !0 : r,
        i = n.signal,
        l = await o("WAWebRelayClient").commitMutation(
          s,
          {
            application_id: 656096963291760,
            code: e != null ? { sensitive_string_value: e } : null,
            includeSessionCookies: a,
          },
          babelHelpers.extends(
            { environmentType: "whatsapp_web" },
            i != null
              ? { cacheConfig: { metadata: { waAbortSignal: i } } }
              : null,
          ),
        ),
        u = l == null ? void 0 : l.xwa_bp_access_token_and_session_cookies;
      return u == null
        ? null
        : {
            access_token: u.access_token,
            access_token_type: u.access_token_type,
            bp_id: u.bp_id,
            email_attr: u.email_attr,
            session_cookies: u.session_cookies,
            status: u.status,
          };
    }
    l.fetchBPAccessTokenAndSessionCookies = u;
  },
  98,
);
