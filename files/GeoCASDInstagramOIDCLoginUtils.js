__d(
  "GeoCASDInstagramOIDCLoginUtils",
  [
    "BusinessLoginAuthLogsFalcoEvent",
    "BusinessLoginAuthUtils",
    "CASDBLDisclosureTypeUtils.facebook",
    "ConstUriUtils",
    "CurrentUser",
    "FBLogger",
    "InstagramLogInTestUtils",
    "MABusinessAuthQPL",
    "OIDCLinkingUtils",
    "Popup",
    "XInstagramOIDCExchangeCodeForIDTokenControllerRouteBuilder",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 700,
      s = 800;
    function u() {
      return (
        "" +
        window.location.origin +
        r(
          "XInstagramOIDCExchangeCodeForIDTokenControllerRouteBuilder",
        ).buildURL({})
      );
    }
    function c() {
      return o("Popup").open("", e, s);
    }
    function d(t, n, a, l, c, d, m, p, _, f, g, h, y) {
      var C;
      (f === void 0 && (f = !0),
        g === void 0 && (g = null),
        h === void 0 && (h = !0));
      var b = u(),
        v =
          g != null ? g : o("BusinessLoginAuthUtils").getRequestIDForF3Login(),
        S = o("CurrentUser").getAppID(),
        R = {
          create_business_manager: l,
          csrf_nonce: p,
          disclosure_type: o("CASDBLDisclosureTypeUtils.facebook").toJSEnum(n),
          enable_signup_web: d,
          entry_point: a,
          f3_request_id: v,
          from: a,
          link_flow_source: _,
          page_ids: c,
          product_type: t,
          redirect_uri: b,
          require_professional: l,
        },
        L = o("OIDCLinkingUtils").getInstagramHost(),
        E =
          (C = o("ConstUriUtils").getUri(L + "/oauth/oidc/")) == null
            ? void 0
            : C.addQueryParams(
                f === !0
                  ? new Map([
                      ["app_id", 0x3fc675d5600fb2],
                      ["redirect_uri", b],
                      ["scope", "openid,linking"],
                      ["response_type", "code"],
                      ["state", JSON.stringify(R)],
                      ["logger_id", v],
                    ])
                  : new Map([
                      ["app_id", 0x3fc675d5600fb2],
                      ["enable_fb_login", 0],
                      ["redirect_uri", b],
                      ["scope", "openid,linking"],
                      ["response_type", "code"],
                      ["state", JSON.stringify(R)],
                      ["logger_id", v],
                    ]),
              );
      if (o("InstagramLogInTestUtils").shouldOverrideWithOIDC()) {
        var k;
        E =
          (k = o("ConstUriUtils").getUri(L + "/oauth/oidc/")) == null
            ? void 0
            : k.addQueryParams(
                f === !0
                  ? new Map([
                      ["app_id", 0x3fc675d5600fb2],
                      ["redirect_uri", b],
                      ["scope", "openid,linking"],
                      ["response_type", "code"],
                      ["state", JSON.stringify(R)],
                      ["logger_id", v],
                      ["force_authentication", 1],
                    ])
                  : new Map([
                      ["app_id", 0x3fc675d5600fb2],
                      ["enable_fb_login", 0],
                      ["redirect_uri", b],
                      ["scope", "openid,linking"],
                      ["response_type", "code"],
                      ["state", JSON.stringify(R)],
                      ["logger_id", v],
                      ["force_authentication", 1],
                    ]),
              );
      }
      if (E == null)
        throw r("FBLogger")("presence_management").mustfixThrow(
          "Unexpected null: IG OIDC URI should exist",
        );
      if (h) {
        var I;
        (r("BusinessLoginAuthLogsFalcoEvent").log(function () {
          return {
            app_id: String(0x3fc675d5600fb2),
            auth_account_type: "ig",
            event: "step1_web_start_ig_linking_oidc_request",
            extra_metadata: {
              linking_entrypoint: a,
              linking_flow_source: String(_),
            },
            product_flow: "bizweb_ig_casd_linking_oidc",
            request_id: v,
            user_environment_app_id: S,
          };
        }),
          (I = o("MABusinessAuthQPL")).start(
            I.QPLEvents.IG_WEB_FLOW,
            v,
            "bizweb_ig_casd_linking_oidc",
            i.id,
          ),
          I.addPoint(I.QPLEvents.IG_WEB_FLOW, "redirect_to_ig_oidc_login"),
          I.addAnnotations(I.QPLEvents.IG_WEB_FLOW, {
            string: { linking_entrypoint: a, linking_flow_source: String(_) },
          }),
          I.endDummy(I.QPLEvents.IG_WEB_FLOW));
      }
      var T = y,
        D = T != null && Reflect.get(T, "closed") === !0;
      T == null || D
        ? (T = o("Popup").open(E.toString(), e, s))
        : Reflect.set(T, "location", E.toString());
      var x = window.setInterval(function () {
        T && T.closed === !0 && (window.clearInterval(x), m == null || m(!0));
      }, 1e3);
      return T;
    }
    ((l.preOpenOIDCWindow = c), (l.openOIDC = d));
  },
  98,
);
