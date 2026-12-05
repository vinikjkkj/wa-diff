__d(
  "WAWebHatchConnectorsEligibility",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Set(["auth"]),
      l = "browser",
      s = new Set(["stripe_link", "shop_pay", "meta_pay"]),
      u = new Set(["stripe_link", "shop_pay"]),
      c = 5,
      d = "local.";
    function m(e, t) {
      return h(p(e, t));
    }
    function p(e, t) {
      return e.filter(function (e) {
        return !R(e) && E(e, t);
      });
    }
    function _(e, t) {
      var n = new Set(
        t.map(function (e) {
          return L(e.id);
        }),
      );
      return e.filter(function (e) {
        return n.has(L(e.id));
      });
    }
    function f(e, t) {
      var n = L(t);
      return e.find(function (e) {
        return L(e.id) === n;
      });
    }
    function g(e, t) {
      return e.map(function (e) {
        var n = f(t, e.id);
        return n == null
          ? e
          : babelHelpers.extends({}, n, {
              needsReauth: e.needsReauth,
              state: e.state,
            });
      });
    }
    function h(e) {
      var t = [],
        n = [];
      for (var r of e) r.state === "connected" ? t.push(r) : n.push(r);
      return { connected: t, available: n };
    }
    function y(e) {
      var t = e.filter(function (e) {
        return R(e) && !v(e) && E(e);
      });
      return [].concat(
        t.filter(function (e) {
          return e.state === "connected";
        }),
        t.filter(function (e) {
          return e.state !== "connected";
        }),
      );
    }
    function C(e, t) {
      var n = new Map(
          t.map(function (e) {
            return [L(e.connector), e];
          }),
        ),
        r = [];
      for (var o of e) {
        var a = L(o.id),
          i = n.get(a);
        o.state === "connected" &&
          !a.startsWith(d) &&
          !u.has(a) &&
          b(i) &&
          r.push(
            babelHelpers.extends({}, o, {
              hasCustomPermissions:
                (i == null ? void 0 : i.hasCustomPermissions) === !0,
            }),
          );
      }
      return r.sort(function (e, t) {
        return e.name.localeCompare(t.name);
      });
    }
    function b(e) {
      var t = e == null ? void 0 : e.settings;
      return t == null || (t.visible && t.managementKind !== "internal");
    }
    function v(e) {
      return e.managementKind === "policy_only" && !e.isCustom;
    }
    function S(e) {
      return L(e.id) === l;
    }
    function R(e) {
      return s.has(L(e.id));
    }
    function L(e) {
      return e.trim().toLowerCase().replace(/[- ]/g, "_");
    }
    function E(t, n) {
      if (I(t, n)) return k(t, n);
      switch (t.state) {
        case "connected":
          return e.has(t.managementKind) || v(t);
        case "disconnected":
          return e.has(t.managementKind);
        default:
          return !1;
      }
    }
    function k(e, t) {
      return I(e, t) && e.state === "connected";
    }
    function I(e, t) {
      return (
        (t == null ? void 0 : t.customConnectorsEnabled) === !0 && e.isCustom
      );
    }
    ((i.HATCH_HOMEPAGE_PREVIEW_LIMIT = c),
      (i.groupEligibleHatchConnectors = m),
      (i.listEligibleHatchConnectors = p),
      (i.listHatchConnectorsInCatalog = _),
      (i.withHatchCatalogEntries = g),
      (i.groupHatchConnectorsByState = h),
      (i.listEligibleHatchWalletConnectors = y),
      (i.listHatchPermissionsConnectors = C),
      (i.isHatchPermissionsOnlyConnector = v),
      (i.isHatchBrowserConnector = S),
      (i.isHatchWalletConnector = R),
      (i.isManageableHatchConnector = E),
      (i.isConnectedHatchCustomConnector = k));
  },
  66,
);
