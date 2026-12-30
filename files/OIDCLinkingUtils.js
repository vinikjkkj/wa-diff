__d(
  "OIDCLinkingUtils",
  [
    "BusinessLoginAuthLogsFalcoEvent",
    "BusinessLoginAuthUtils",
    "ConstUriUtils",
    "CurrentUser",
    "FBLogger",
    "FBXMetaBusinessAgentIGLinkOIDCCallbackControllerRouteBuilder",
    "InstagramLogInTestUtils",
    "MABusinessAuthQPL",
    "PageFamilyOfAppsLinkFalcoEvent",
    "Popup",
    "XInstagramOIDCExchangeCodeForIDTokenControllerRouteBuilder",
    "filterMap",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 700,
      s = 800;
    function u(e) {
      return !!e.closed;
    }
    function c(e) {
      return (
        e === "metabusinessagent.com" ||
        (e == null ? void 0 : e.endsWith(".metabusinessagent.com")) === !0
      );
    }
    function d() {
      var e,
        t = (e = window.location) == null ? void 0 : e.hostname;
      return c(t)
        ? "" +
            window.location.origin +
            r(
              "FBXMetaBusinessAgentIGLinkOIDCCallbackControllerRouteBuilder",
            ).buildURL({})
        : "" +
            window.location.origin +
            r(
              "XInstagramOIDCExchangeCodeForIDTokenControllerRouteBuilder",
            ).buildURL({});
    }
    function m(t, n, a, l, c, m, p, _, g, h, y) {
      var C;
      h === void 0 && (h = !0);
      var b = d(),
        v = o("BusinessLoginAuthUtils").getRequestIDForF3Login(),
        S = r("CurrentUser").getAppID(),
        R = {
          create_business_manager: a,
          csrf_nonce: p,
          enable_signup_web: c,
          entry_point: t,
          f3_request_id: v,
          from: t,
          link_flow_source: n,
          page_ids: l,
          redirect_uri: b,
          require_professional: a,
        },
        L = f(),
        E = "/oauth/oidc/",
        k =
          (C = o("ConstUriUtils").getUri(L + E)) == null
            ? void 0
            : C.addQueryParams(
                r("filterMap")(
                  new Map([
                    ["e_un", _ != null ? _ : ""],
                    ["app_id", 0x3fc675d5600fb2],
                    ["redirect_uri", b],
                    ["scope", "openid,linking"],
                    ["response_type", "code"],
                    ["state", JSON.stringify(R)],
                    ["enable_fb_login", h === !0 ? !0 : null],
                    ["force_consent", !0],
                    ["logger_id", v],
                  ]),
                  function (e) {
                    return e !== null;
                  },
                ),
              );
      if (o("InstagramLogInTestUtils").shouldOverrideWithOIDC()) {
        var I;
        k =
          (I = o("ConstUriUtils").getUri(L + E)) == null
            ? void 0
            : I.addQueryParams(
                r("filterMap")(
                  new Map([
                    ["e_un", _ != null ? _ : ""],
                    ["app_id", 0x3fc675d5600fb2],
                    ["redirect_uri", b],
                    ["scope", "openid,linking"],
                    ["response_type", "code"],
                    ["state", JSON.stringify(R)],
                    ["force_authentication", 1],
                    ["enable_fb_login", h === !0 ? !0 : null],
                    ["force_consent", !0],
                    ["logger_id", v],
                  ]),
                  function (e) {
                    return e !== null;
                  },
                ),
              );
      }
      if (k == null)
        throw r("FBLogger")("presence_management").mustfixThrow(
          "Unexpected null: IG OIDC URI should exist",
        );
      (r("BusinessLoginAuthLogsFalcoEvent").log(function () {
        return {
          app_id: String(0x3fc675d5600fb2),
          auth_account_type: "ig",
          event: "step1_web_start_ig_linking_oidc_request",
          extra_metadata: { linking_entrypoint: t, linking_flow_source: n },
          product_flow: "bizweb_ig_linking_oidc",
          request_id: v,
          user_environment_app_id: S,
        };
      }),
        o("MABusinessAuthQPL").start(
          o("MABusinessAuthQPL").QPLEvents.IG_WEB_FLOW,
          v,
          "bizweb_ig_linking_oidc",
          i.id,
        ),
        o("MABusinessAuthQPL").addPoint(
          o("MABusinessAuthQPL").QPLEvents.IG_WEB_FLOW,
          "redirect_to_ig_oidc_login",
        ),
        o("MABusinessAuthQPL").addAnnotations(
          o("MABusinessAuthQPL").QPLEvents.IG_WEB_FLOW,
          { string: { linking_entrypoint: t, linking_flow_source: n } },
        ),
        o("MABusinessAuthQPL").endDummy(
          o("MABusinessAuthQPL").QPLEvents.IG_WEB_FLOW,
        ));
      var T;
      (y != null && !u(y)
        ? ((y.location = k.toString()), (T = y))
        : (T = o("Popup").open(k.toString(), e, s)),
        g &&
          (T
            ? r("PageFamilyOfAppsLinkFalcoEvent").log(function () {
                return babelHelpers.extends(
                  {
                    event_data: {
                      event_location: "ig_auth_screen",
                      event_name: "oidc_auth_window_opened",
                      event_type: "ui",
                      flow_type: "linking",
                    },
                  },
                  g,
                );
              })
            : r("PageFamilyOfAppsLinkFalcoEvent").log(function () {
                return babelHelpers.extends(
                  {
                    event_data: {
                      event_location: "ig_auth_screen",
                      event_name: "oidc_auth_window_blocked",
                      event_type: "ui",
                      flow_type: "linking",
                    },
                  },
                  g,
                );
              })));
      var D = window.setInterval(function () {
        T && u(T) && (window.clearInterval(D), m == null || m(!0));
      }, 1e3);
    }
    function p(e) {
      return (
        e.includes(".od.") ||
        /(?:^|\.)my-od(?:-[2-5])?\./.test(e) ||
        e.includes(".instance-hg.") ||
        /\.devvm\d+\./.test(e)
      );
    }
    function _(e) {
      return p(e)
        ? c(e)
          ? "https://" + e.replace("metabusinessagent", "instagram")
          : "https://" +
            e
              .replace(/business|adsmanager/i, "www")
              .replace("facebook", "instagram")
        : "https://www.instagram.com";
    }
    function f() {
      var e,
        t = (e = window.location) == null ? void 0 : e.hostname;
      return t == null ? "https://www.instagram.com" : _(t);
    }
    function g() {
      var e,
        t = (e = window.location) == null ? void 0 : e.hostname,
        n =
          (t == null ? void 0 : t.includes(".od.")) ||
          (t == null ? void 0 : t.includes(".my-od.")),
        r = t == null ? void 0 : t.includes(".instance-hg.");
      return n || r
        ? "https://" +
            t
              .replace(/business|adsmanager/i, "www")
              .replace("facebook", "threads")
        : "https://www.threads.com";
    }
    ((l.POPUP_WINDOW_HEIGHT = e),
      (l.POPUP_WINDOW_WIDTH = s),
      (l.isMetaBusinessAgentHostname = c),
      (l.openOIDC = m),
      (l.getInstagramHostForHostname = _),
      (l.getInstagramHost = f),
      (l.getBarcelonaHost = g));
  },
  98,
);
