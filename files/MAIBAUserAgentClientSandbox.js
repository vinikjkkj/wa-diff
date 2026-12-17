__d(
  "MAIBAUserAgentClientSandbox",
  [
    "AdsAccountStore",
    "AdsManagerAutoLoggingAppConfig",
    "ApiClient",
    "FBLogger",
    "RelayAPIConfig",
    "err",
    "isMAIBAUserAgentGraphBrokerAllowed",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")("AdsMgmtQuickViewsGraphQL").__setRef(
        "MAIBAUserAgentClientSandbox",
      ),
      s = "v22.0";
    function u() {
      var e;
      return (e = r("ApiClient").getAccessToken()) != null
        ? e
        : r("RelayAPIConfig").accessToken;
    }
    var c = "Graph API calls are not available on this page",
      d = "This page has no ad account to list quick views for";
    function m() {
      return (
        "https://" +
        window.location.hostname.replace("adsmanager.", "adsmanager-graph.") +
        "/" +
        s
      );
    }
    function p(e, t) {
      if (!r("isMAIBAUserAgentGraphBrokerAllowed")()) throw r("err")(c);
      var n = t != null ? t : {},
        o = n.body,
        a = n.method,
        i = n.params,
        l = new URLSearchParams(i != null ? i : {});
      return (
        l.set("access_token", u()),
        {
          init: {
            body: o != null ? new URLSearchParams(o).toString() : null,
            credentials: "include",
            headers: {
              accept: "*/*",
              "content-type": "application/x-www-form-urlencoded",
            },
            method: a != null ? a : "GET",
            mode: "cors",
          },
          url: m() + "/" + e.replace(/^\/+/, "") + "?" + l.toString(),
        }
      );
    }
    function _(e) {
      if (e != null && typeof e == "object" && !Array.isArray(e)) {
        var t = babelHelpers.extends({}, e).error;
        if (t != null) {
          var n;
          throw r("err")(
            "Graph API error: " + ((n = JSON.stringify(t)) != null ? n : ""),
          );
        }
      }
      return e;
    }
    var f = "access_token",
      g = "[redacted]";
    function h(e) {
      if (!e.includes(f)) return e;
      var t;
      try {
        t = new URL(e);
      } catch (t) {
        return e;
      }
      return t.searchParams.has(f)
        ? (t.searchParams.delete(f), t.toString())
        : e;
    }
    function y(e) {
      return typeof e == "string"
        ? h(e)
        : Array.isArray(e)
          ? e.map(function (e) {
              return y(e);
            })
          : e != null && typeof e == "object"
            ? Object.fromEntries(
                Object.entries(e).map(function (e) {
                  var t = e[0],
                    n = e[1];
                  return [t, t.toLowerCase() === f ? g : y(n)];
                }),
              )
            : e;
    }
    function C() {
      for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
        t[n] = arguments[n];
      r("FBLogger")("maiba-unchained").debug("%s", JSON.stringify(t));
    }
    var b = (function () {
        function t() {
          var t = this,
            n;
          ((this.sendResult = null),
            (this.fetch = function (e, n) {
              var o;
              if (
                (t.$1(
                  "fetch",
                  (o = n == null ? void 0 : n.method) != null ? o : "GET",
                  e,
                  n == null ? void 0 : n.params,
                ),
                !r("isMAIBAUserAgentGraphBrokerAllowed")())
              )
                return (
                  r("FBLogger")("maiba-unchained").warn(
                    "Refused a sandbox Graph call",
                  ),
                  Promise.reject(r("err")(c))
                );
              var a = p(e, n),
                i = a.init,
                l = a.url;
              return window.fetch(l, i);
            }),
            (this.gapiGet = function (e, n) {
              return t.$2(e, { params: n });
            }),
            (this.gapiPost = function (e, n) {
              return t.$2(e, { body: n, method: "POST" });
            }),
            (this.quickViewsList = function () {
              if (
                (t.$1("quickViewsList"),
                !r("isMAIBAUserAgentGraphBrokerAllowed")())
              )
                return (
                  r("FBLogger")("maiba-unchained").warn(
                    "Refused a sandbox quick views list",
                  ),
                  Promise.reject(r("err")(c))
                );
              var n = t.adAccountId;
              return n == null || n === ""
                ? Promise.reject(r("err")(d))
                : e.load().then(function (e) {
                    return e.fetchGraphAPIQuickViews(String(n));
                  });
            }),
            (this.adAccountId =
              (n = o("AdsManagerAutoLoggingAppConfig").ad_account_id) != null
                ? n
                : r("AdsAccountStore").getSelectedAccountID()));
        }
        var n = t.prototype;
        return (
          (n.$1 = function () {
            for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
              t[n] = arguments[n];
            C.apply(void 0, ["SB"].concat(t));
          }),
          (n.executeResult = function (t) {
            var e;
            (this.$1("executeResult", t),
              (e = this.sendResult) == null || e.call(this, t));
          }),
          (n.$2 = async function (t, n) {
            var e = await this.fetch(t, n),
              r = await e.json();
            return _(y(r));
          }),
          t
        );
      })(),
      v = new b();
    ((l.buildGraphRequest = p),
      (l.assertNoGraphError = _),
      (l.redactCredentials = y),
      (l.sandboxLog = C),
      (l.Sandbox = v));
  },
  98,
);
