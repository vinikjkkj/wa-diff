__d(
  "BizKitOpenIGOautoUtils",
  [
    "Base64",
    "BusinessLoginAuthLogsFalcoEvent",
    "CurrentUser",
    "PopupWindow",
    "URI",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 700,
      u = 800;
    function c(t) {
      var n = t.entryPoint,
        a = t.igUsername,
        i = t.igUsernameStringBuilder,
        l = t.linkFlowSource,
        c = t.productFlow,
        p = t.redirect_app_id,
        _ = t.redirectURL,
        f = t.requestID,
        g = t.state,
        h = new (e || (e = r("URI")))(
          "https://www.instagram.com/accounts/login/",
        ),
        y = new e("/oauth/authorize/");
      (d()
        ? ((h = new (e || (e = r("URI")))(m() + "/accounts/login/")),
          (y = new e("/oauth/oidc/")),
          y.addQueryData({
            redirect_uri: _,
            app_id: p,
            response_type: "code",
            scope: "openid",
            state: g,
            logger_id: f,
          }))
        : y.addQueryData({
            redirect_uri: _,
            app_id: p,
            response_type: "code",
            scope: "basic",
            state: g,
            logger_id: f,
          }),
        h.addQueryData({
          force_authentication: 1,
          next: y.toString(),
          platform_app_id: p,
          request_id: f,
        }),
        i
          ? i.addBase64EncodedValueToURI(h, "e_un")
          : h.addQueryData({ e_un: r("Base64").encode(a != null ? a : "") }));
      var C = r("CurrentUser").getAppID();
      (r("BusinessLoginAuthLogsFalcoEvent").log(function () {
        return {
          app_id: String(p),
          user_environment_app_id: C,
          auth_account_type: "ig",
          event: "step1_web_login_start_ig_oauth_request",
          product_flow: c,
          extra_metadata: {
            linking_entrypoint: n != null ? n : "",
            link_flow_source: l != null ? l : "",
          },
          request_id: f,
        };
      }),
        o("PopupWindow").open(h.toString(), s, u));
    }
    function d() {
      return !1;
    }
    function m() {
      var e,
        t = (e = window.location) == null ? void 0 : e.hostname,
        n = t == null ? void 0 : t.includes(".od."),
        r = t == null ? void 0 : t.includes(".instance-hg.");
      return n || r
        ? "https://" +
            t.replace("business", "www").replace("facebook", "instagram")
        : "https://www.instagram.com";
    }
    ((l.launchIGOauthWithoutContinueAs = c),
      (l.shouldOverrideWithOIDC = d),
      (l.getInstagramHost = m));
  },
  98,
);
