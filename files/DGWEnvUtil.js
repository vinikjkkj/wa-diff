__d(
  "DGWEnvUtil",
  ["DGWConstants", "Env", "URI", "WebStorage", "cr:975", "gkx", "justknobx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = (function () {
        function t() {
          var t,
            n = (t = globalThis.location) == null ? void 0 : t.href;
          if (n != null && (e || (e = r("URI"))).isValidURI(n)) {
            var o = new (e || (e = r("URI")))(n),
              a = o.getDomain(),
              i = f(a, o.getPath()),
              l = i.authToken,
              s = i.authType,
              u = i.endpoint,
              c = new e().setDomain(u).setProtocol("wss").setPath("/ws");
            ((this.$2 = s), (this.$1 = c.toString()), (this.$3 = l));
          } else ((this.$1 = ""), (this.$2 = ""));
        }
        var n = t.prototype;
        return (
          (n.isDGWEnvCompatible = function () {
            return (s || (s = r("Env")))
              .realtime_disabled_for_sandbox_testing === !0
              ? !1
              : this.$2 === "META_DOT_COM" && !r("gkx")("28008")
                ? r("gkx")("21919") && _()
                : this.$1.length !== 0 && this.$2.length !== 0;
          }),
          (n.getDGWEndpoint = function () {
            return this.$1;
          }),
          (n.getDGWAuthType = function () {
            return this.$2;
          }),
          (n.getDGWVersion = function () {
            return o("DGWConstants").DgwVersion.DGWVER_BIG_IDS;
          }),
          (n.getDGWAuthToken = function () {
            return this.$3;
          }),
          t
        );
      })(),
      d = [
        "vcpanel/",
        "roomtool_gizmo/",
        "gizmo/app/",
        "gizmo/wayfinder/kiosk/",
      ];
    function m(e) {
      var t = e.endsWith("/") ? e : e + "/";
      return d.some(function (e) {
        return t.startsWith("/intern/" + e) || t.startsWith("/" + e);
      });
    }
    var p = /^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?gallery(?:\/|$)/;
    function _() {
      var t,
        n = (t = globalThis.location) == null ? void 0 : t.href;
      return (
        n != null &&
        (e || (e = r("URI"))).isValidURI(n) &&
        p.test(new (e || (e = r("URI")))(n).getPath())
      );
    }
    function f(e, t) {
      if (e.includes("internalfb.com"))
        return { endpoint: "gateway.internalfb.com", authType: "INTERNALFB" };
      if (e.includes("workplace.com"))
        return { endpoint: "gateway.workplace.com", authType: "FACEBOOK" };
      if (e.includes("facebookenterprise.com"))
        return {
          endpoint: "gateway.facebookenterprise.com",
          authType: "ENTERPRISEFB",
        };
      if (e.includes("metaenterprise.com"))
        return {
          endpoint: "gateway.metaenterprise.com",
          authType: "ENTERPRISEFB",
        };
      if (e.includes("facebookrecruiting.com"))
        return {
          endpoint: "gateway.facebookrecruiting.com",
          authType: "RECRUITINGFB",
        };
      if (e.includes("metacareers.com"))
        return {
          endpoint: "gateway.metacareers.com",
          authType: "RECRUITINGFB",
        };
      if (e.includes("instagram.com")) {
        if (
          t === "/support/chat/embed/ig/comet_ai/" &&
          r("justknobx")._("1377")
        ) {
          var o,
            a =
              (o = (u || (u = r("WebStorage"))).getSessionStorage()) == null
                ? void 0
                : o.getItem("dgw_auth_token");
          if (a != null)
            return {
              endpoint: "gateway.instagram.com",
              authType: "GUEST",
              authToken: a,
            };
        }
        return { endpoint: "gateway.instagram.com", authType: "INSTAGRAM" };
      }
      if (e.includes("threads.com"))
        return { endpoint: "gateway.threads.com", authType: "INSTAGRAM" };
      if (e.includes("threads.net"))
        return { endpoint: "gateway.threads.net", authType: "INSTAGRAM" };
      if (e.includes("facebook.com")) {
        if (t === "/comet_ai/hts_chat") {
          var i,
            l =
              (i = (u || (u = r("WebStorage"))).getSessionStorage()) == null
                ? void 0
                : i.getItem("dgw_auth_token");
          if (l != null)
            return {
              endpoint: "gateway.facebook.com",
              authType: "GUEST",
              authToken: l,
            };
        }
        return m(t) && r("gkx")("26799")
          ? { endpoint: "gateway.facebook.com", authType: "INTERNALFB" }
          : { endpoint: "gateway.facebook.com", authType: "FACEBOOK" };
      }
      if (e.includes("messenger.com"))
        return { endpoint: "gateway.messenger.com", authType: "FACEBOOK" };
      if (e.includes("metabusinessagent.com"))
        return {
          endpoint: "gateway.metabusinessagent.com",
          authType: "FACEBOOK",
        };
      if (e.includes("work.meta.com"))
        return { endpoint: "gateway.work.meta.com", authType: "FACEBOOK" };
      if (e.includes("devicemanager.meta.com"))
        return {
          endpoint: "gateway.devicemanager.meta.com",
          authType: "FACEBOOK",
        };
      if (
        e === "accountscenter.meta.com" ||
        e.endsWith(".accountscenter.meta.com")
      )
        return { endpoint: "gateway.accountscenter.meta.com", authType: "FRL" };
      if (e.includes("horizon.meta.com"))
        return {
          endpoint: "gateway.horizon.meta.com",
          authType: "HORIZON_WEB",
        };
      if (e.includes("spark.meta.com"))
        return { endpoint: "gateway.spark.meta.com", authType: "SPARK_WEB" };
      if (
        (e === "www.meta.com" || e.endsWith(".www.meta.com")) &&
        (r("gkx")("28008") || r("gkx")("21919"))
      )
        return { endpoint: "gateway.www.meta.com", authType: "META_DOT_COM" };
      if (/^.*developer.*oculus.com.*$/.test(e))
        return { endpoint: "gateway.oculus.com", authType: "OCULUS" };
      if (e.includes("oculus.com"))
        return { endpoint: "gateway.oculus.com", authType: "OCULUS" };
      if (
        e.includes("developer.meta.com") &&
        !e.includes("developers.meta.com") &&
        r("gkx")("14759")
      )
        return { endpoint: "gateway.developer.meta.com", authType: "DEV_HUB" };
      if (e.includes("developers.meta.com"))
        return { endpoint: "gateway.developers.meta.com", authType: "OCULUS" };
      if (e.includes("meta.ai")) {
        var s = n("cr:975") == null ? void 0 : n("cr:975").accessToken,
          c = s != null && s.length > 0;
        return {
          authType: c ? "GUEST" : "ABRA",
          endpoint: "gateway.meta.ai",
          authToken: c ? s : void 0,
        };
      }
      return e.includes("facebook.net")
        ? { endpoint: "gateway.facebook.com", authType: "GUEST" }
        : e.includes("commercepartnerhub.com")
          ? { endpoint: "commercepartnerhub.com", authType: "GUEST" }
          : { endpoint: "", authType: "" };
    }
    var g = new c();
    l.default = g;
  },
  98,
);
