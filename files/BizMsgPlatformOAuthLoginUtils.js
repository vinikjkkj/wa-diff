__d(
  "BizMsgPlatformOAuthLoginUtils",
  [
    "CurrentUser",
    "PlatformVersioning",
    "Popup",
    "SecureMessageListener",
    "URI",
    "WhatsAppUtilityIntegrationUtils",
    "XDeveloperExplorerCallbackControllerRouteBuilder",
    "getErrorSafe",
    "isFacebookURI",
    "uuidv4",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = "S256",
      c = (s || (s = r("URI")))
        .getRequestURI()
        .setPath("/messaging/hosted_es/oauth_callback/")
        .getQualifiedURI()
        .toString(),
      d =
        (e = r("XDeveloperExplorerCallbackControllerRouteBuilder")
          .buildUri({})
          .getQualifiedUri()) == null ||
        (e = e.setSubDomain("developers")) == null
          ? void 0
          : e.toString(),
      m = "graph_explorer_oauth_callback",
      p = "bmp_popup_relay.",
      _ = "wa_utility_iframe_integration_callback",
      f = function (t) {
        var e = t.appID,
          n = t.authCallback,
          a = t.codeChallenge,
          i = t.configID,
          l = t.configIDResponseType,
          f = l === void 0 ? "code" : l,
          g = t.defaultBusinessLoginOption,
          h = t.dialogURLBaseOverride,
          y = h === void 0 ? null : h,
          C = t.extras,
          b = t.fallbackRedirectURI,
          v = t.onAuthCode,
          S = t.onError,
          R = t.onPopUpClose,
          L = t.prompt,
          E = t.relayWithoutOpener,
          k = t.scopes,
          I = t.state,
          T = d;
        b != null &&
          (b.includes("hosted_es")
            ? (T = c)
            : (b.includes("shopify_whatsapp_app") ||
                b.includes("whatsapp_utility_integration") ||
                new (s || (s = r("URI")))(b).getSubdomain() === "business") &&
              (T = b));
        var D = i != null && E === !0 ? p + r("uuidv4")() : null,
          x = {};
        (L != null && (x.prompt = L), D != null && (x.state = D));
        var $ =
            i == null
              ? babelHelpers.extends(
                  {
                    client_id: e,
                    display: "popup",
                    extras: C,
                    fallback_redirect_uri: b != null ? b : T,
                    redirect_uri: T,
                    response_type: a != null ? "code" : "token",
                    scope: k == null ? void 0 : k.join(","),
                  },
                  a != null && {
                    code_challenge: a,
                    code_challenge_method: u,
                    override_default_response_type: !0,
                    state: I,
                  },
                )
              : babelHelpers.extends(
                  {
                    auth_type: null,
                    client_id: e,
                    config_id: i,
                    default_business_login_option: g,
                    display: "popup",
                    extras: C,
                    fallback_redirect_uri: b != null ? b : T,
                    override_default_response_type: !0,
                    redirect_uri: T,
                    response_type: f,
                  },
                  x,
                ),
          P = r("PlatformVersioning").addVersionToPath(
            "/dialog/oauth",
            r("PlatformVersioning").getLatestVersion(),
          ),
          N = r("CurrentUser").isFacebookWorkAccount() ? "business" : "www",
          M = y != null ? y : (s || (s = r("URI"))).getRequestURI(),
          w = M.setSubdomain(N).setPath(P).setQueryData($).toString(),
          A = new AbortController(),
          F = function (t) {
            try {
              if (
                typeof t == "object" &&
                t != null &&
                typeof t.type == "string" &&
                (t.type === m || t.type === _) &&
                typeof t.hash == "string"
              ) {
                var e = t.hash.substr(1),
                  o =
                    typeof t.search == "string"
                      ? new URLSearchParams(t.search.replace(/^\?/, ""))
                      : null,
                  a = o == null ? void 0 : o.get("code");
                if (v != null && a != null) {
                  (v(a, o == null ? void 0 : o.get("state")),
                    A == null || A.abort());
                  return;
                }
                var i = new URLSearchParams(e),
                  l = i.get("access_token");
                (n(l), A == null || A.abort());
              }
            } catch (e) {
              S == null || S(r("getErrorSafe")(e));
            }
          },
          O = new (r("SecureMessageListener"))(window).setEventHandler(
            function (e) {
              (r("isFacebookURI")(new (s || (s = r("URI")))(e.origin)) ||
                o("WhatsAppUtilityIntegrationUtils").isCommercePartnerHubURI(
                  new (s || (s = r("URI")))(e.origin),
                )) &&
                F(e.data);
            },
          );
        O.beginListening();
        var B = window.BroadcastChannel;
        if (D != null && B != null) {
          var W = new B(m);
          (W.addEventListener("message", function (e) {
            var t = e.data;
            typeof t == "object" && t != null && t.state === D && F(t);
          }),
            A.signal.addEventListener("abort", function () {
              return W.close();
            }));
        }
        var q = o("Popup").open(w, 562, 670),
          U = window.setInterval(function () {
            q && q.closed === !0 && (window.clearInterval(U), R == null || R());
          }, 1e3);
        return A;
      };
    ((l.GRAPH_EXPLORER_OAUTH_RELAY_STATE_PREFIX = p),
      (l.showGraphApiExplorerLoginDialogPopup = f));
  },
  98,
);
