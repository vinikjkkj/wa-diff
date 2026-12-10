__d(
  "WAWebHatchDenyOnlyKeys",
  ["WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "all_off",
      s = /^[a-z0-9_.-]+(:[a-z0-9_.-]+){0,2}$/,
      u = "connector_order",
      c = "lodging";
    function d() {
      return m(
        o("WAWebABProps").getABPropConfigValue("ai_hatch_hitl_deny_only_keys", {
          suppressExposure: !0,
        }),
      );
    }
    function m(t) {
      var n = t
        .split(",")
        .map(function (e) {
          return e.trim().toLowerCase();
        })
        .filter(function (e) {
          return s.test(e);
        })
        .map(function (e) {
          var t = e.split(":"),
            n = t[0],
            r = babelHelpers.arrayLikeToArray(t).slice(1);
          return [n].concat(r.map(g)).join(":");
        });
      return {
        isAllOff: n.includes(e),
        keys: new Set(
          n.filter(function (t) {
            return t !== e;
          }),
        ),
        raw: t,
      };
    }
    function p(e, t) {
      var n;
      return t.isAllOff || t.keys.size === 0
        ? null
        : (n = _(e).find(function (e) {
              return t.keys.has(e);
            })) != null
          ? n
          : null;
    }
    function _(e) {
      var t =
        e.payloadType === "connector" && e.isConnectorOrder === !0
          ? u
          : e.rawPayloadType.trim().toLowerCase();
      if (t === "") return [];
      var n = f(e);
      if (n == null) return [t];
      var r = e.isLodgingSent === !0 ? c : null;
      return [].concat(r != null ? [t + ":" + n + ":" + r] : [], [
        t + ":" + n,
        t,
      ]);
    }
    function f(e) {
      var t,
        n = e.browserCheckout,
        r = e.shopifyCheckout;
      return (t = [
        e.connectorHost,
        e.checkoutProvider,
        e.deliveryProviderId,
        h(n == null ? void 0 : n.tabDomain),
        h(n == null ? void 0 : n.merchantUrl),
        h(r == null ? void 0 : r.merchantUrl),
      ]
        .map(function (e) {
          return g(e != null ? e : "");
        })
        .find(function (e) {
          return e !== "";
        })) != null
        ? t
        : null;
    }
    function g(e) {
      var t = e.trim().toLowerCase().replaceAll("-", "_");
      return t.endsWith("_mcp") ? t.slice(0, -4) : t;
    }
    function h(e) {
      var t,
        n = (t = e == null ? void 0 : e.trim()) != null ? t : "";
      if (n === "") return null;
      try {
        return new URL(n.includes("://") ? n : "https://" + n).hostname.replace(
          /^www\./,
          "",
        );
      } catch (e) {
        return null;
      }
    }
    ((l.readHatchDenyOnlyKeys = d),
      (l.parseHatchDenyOnlyKeys = m),
      (l.matchHatchDenyOnlyKey = p));
  },
  98,
);
