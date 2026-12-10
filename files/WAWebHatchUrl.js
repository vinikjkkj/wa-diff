__d(
  "WAWebHatchUrl",
  ["WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = /^https:\/\/[^/\\\s?#]/i,
      s = /^https?:\/\/[^/\\\s?#]/i,
      u = /[\s\\]/,
      c = "agent.meta.ai",
      d = /^\/connectors\/connect\/([^/]+)\/?$/,
      m = "/connect/api-key",
      p = /^[A-Za-z0-9._:-]{1,128}$/,
      _ = /[\0-\x1F\x7F-\x9F]/,
      f = /^https:\/\/[^/?#]*:/i,
      g = "waweb",
      h = "wa_web_muse_fab",
      y = "waterfall_id";
    function C() {
      return L(
        o("WAWebABProps").getABPropConfigValue(
          "wa_hatch_companion_onboarding_url",
        ),
      );
    }
    function b(e, t) {
      return S(e, t, [["utm_campaign", h]]);
    }
    function v(e, t) {
      return S(e, t, []);
    }
    function S(e, t, n) {
      var r = e.indexOf("#"),
        o = r === -1 ? e : e.slice(0, r),
        a = r === -1 ? "" : e.slice(r),
        i = o.indexOf("?"),
        l = i === -1 ? o : o.slice(0, i),
        s =
          i === -1
            ? []
            : o
                .slice(i + 1)
                .split("&")
                .filter(function (e) {
                  return e !== "" && R(e) !== "utm_source" && R(e) !== y;
                }),
        u = new Set(s.map(R)),
        c = ["utm_source=" + g].concat(
          n
            .filter(function (e) {
              var t = e[0];
              return !u.has(t);
            })
            .map(function (e) {
              var t = e[0],
                n = e[1];
              return t + "=" + n;
            }),
          [y + "=" + encodeURIComponent(t)],
        );
      return l + "?" + [].concat(s, c).join("&") + a;
    }
    function R(e) {
      var t = e.indexOf("="),
        n = t === -1 ? e : e.slice(0, t);
      try {
        return decodeURIComponent(n.replaceAll("+", " "));
      } catch (e) {
        return n;
      }
    }
    function L(t) {
      return x(t, e);
    }
    function E(e) {
      return x(e, s);
    }
    function k(e) {
      var t, n;
      return (t = (n = T(e)) == null ? void 0 : n.connectorId) != null
        ? t
        : null;
    }
    function I(e) {
      var t;
      return ((t = T(e)) == null ? void 0 : t.isApiKey) === !0;
    }
    function T(e) {
      var t,
        n = e == null || _.test(e) ? null : L(e);
      if (n == null || f.test(n)) return null;
      var r = new URL(n),
        o = r.host,
        a = r.pathname,
        i = r.searchParams;
      if (o !== c || i.has("spec")) return null;
      var l = a === m,
        s = D(l ? i.get("service") : (t = d.exec(a)) == null ? void 0 : t[1]);
      return s == null ? null : { connectorId: s, isApiKey: l };
    }
    function D(e) {
      return e != null && p.test(e) ? e : null;
    }
    function x(e, t) {
      var n = e == null ? void 0 : e.trim();
      if (n == null || !t.test(n) || u.test(n)) return null;
      var r;
      try {
        r = new URL(n);
      } catch (e) {
        return null;
      }
      return r.hostname !== "" && r.username === "" && r.password === ""
        ? n
        : null;
    }
    ((l.getHatchJoinUrl = C),
      (l.withHatchFabSignupParams = b),
      (l.withHatchSignupFlow = v),
      (l.toHttpsUrl = L),
      (l.toWebUrl = E),
      (l.getHatchConnectLinkConnectorId = k),
      (l.isHatchApiKeyConnectLink = I));
  },
  98,
);
