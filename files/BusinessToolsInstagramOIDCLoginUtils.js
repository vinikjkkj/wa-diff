__d(
  "BusinessToolsInstagramOIDCLoginUtils",
  [
    "BusinessLoginAuthLogsFalcoEvent",
    "ConstUriUtils",
    "CurrentUser",
    "FBLogger",
    "OIDCLinkingUtils",
    "Popup",
    "XInstagramOIDCExchangeCodeForIDTokenControllerRouteBuilder",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return (
        "" +
        window.location.origin +
        r(
          "XInstagramOIDCExchangeCodeForIDTokenControllerRouteBuilder",
        ).buildURL({})
      );
    }
    function s(t, n, a, i, l, s, c) {
      var d,
        m = e(),
        p = r("CurrentUser").getAppID(),
        _ = babelHelpers.extends({}, c, {
          csrf_nonce: t,
          redirect_uri: m,
          entry_point: n,
          f3_request_id: a,
          link_flow_source: l,
        }),
        f = o("OIDCLinkingUtils").getInstagramHost(),
        g = "/oauth/oidc/",
        h =
          (d = o("ConstUriUtils").getUri(f + g)) == null
            ? void 0
            : d.addQueryParams(
                new Map([
                  ["app_id", 0x3fc675d5600fb2],
                  ["enable_fb_login", 0],
                  ["redirect_uri", m],
                  ["scope", "openid,linking"],
                  ["response_type", "code"],
                  ["state", JSON.stringify(_)],
                  ["force_authentication", 1],
                  ["logger_id", a],
                ]),
              );
      if (h == null)
        throw r("FBLogger")("smb_access").mustfixThrow(
          "Unexpected null: IG OIDC URI should exist",
        );
      return (
        r("BusinessLoginAuthLogsFalcoEvent").log(function () {
          return {
            app_id: String(0x3fc675d5600fb2),
            auth_account_type: "ig",
            event: "step1_web_login_start_ig_oidc_request",
            product_flow: i,
            request_id: a,
            user_environment_app_id: p,
            extra_metadata: { entry_point: n },
          };
        }),
        s ? (u(h.toString()), "") : h.toString()
      );
    }
    function u(e) {
      var t = 700,
        n = 800,
        r = o("Popup").open(e.toString(), t, n),
        a = window.setInterval(function () {
          r && r.closed === !0 && window.clearInterval(a);
        }, 1e3);
    }
    l.launchOIDC = s;
  },
  98,
);
