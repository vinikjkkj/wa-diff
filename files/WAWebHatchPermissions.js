__d(
  "WAWebHatchPermissions",
  [
    "WALogger",
    "WAWebHatchCustomConnectorRequest",
    "WAWebHatchFirstPartyConnectors",
    "WAWebHatchPermissionsDecoder",
    "WAWebHatchPermissionsFailureReason",
    "WAWebHatchVmConnection",
    "WAWebHatchVmTransport",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 3e4,
      u = 100,
      c = 100,
      d = {
        facebook_cli: "facebook",
        messenger_read: "messenger",
        stripe_link: "stripe-link",
        whatsapp_companion: "whatsapp",
      },
      m = new Set(
        o("WAWebHatchFirstPartyConnectors")
          .getHatchFirstPartyConnectorIds()
          .concat(Object.keys(d), Object.values(d)),
      ),
      p = {
        connector_default:
          "Changed connector approval default from WhatsApp Web settings",
        network_default:
          "Changed web access approval default from WhatsApp Web settings",
      };
    function _() {
      return D(
        "read_settings",
        function (e) {
          return e.permissionSettings({ timeoutMs: s });
        },
        o("WAWebHatchPermissionsDecoder").decodeHatchPermissionSettings,
      );
    }
    function f(e, t) {
      var n;
      return x("set_default", ((n = {}), (n[e] = t), (n.reason = p[e]), n));
    }
    function g(e, t) {
      var n;
      return x("set_protocol", { protocols: ((n = {}), (n[e] = t), n) });
    }
    function h() {
      return T(
        "read_groups",
        o("WAWebHatchVmTransport").JarvisPaths.PERMISSIONS_ACTIVE_BY_SCOPE,
        o("WAWebHatchPermissionsDecoder").decodeHatchPermissionGroupPage,
      );
    }
    function y() {
      return T(
        "read_websites",
        o("WAWebHatchVmTransport").JarvisPaths.PERMISSIONS_ACTIVE_WEBSITES,
        o("WAWebHatchPermissionsDecoder").decodeHatchAllowedWebsitePage,
      );
    }
    function C() {
      return D(
        "read_inventory",
        function (e) {
          return e.permissionInventory({ timeoutMs: s });
        },
        o("WAWebHatchPermissionsDecoder").decodeHatchPermissionInventory,
      );
    }
    function b(e, t, n) {
      n === void 0 && (n = []);
      var r = k(e, t, n);
      return D(
        "read_scoped",
        function (t) {
          return t.scopedPermissions(e.scopeType, e.id, r, { timeoutMs: s });
        },
        function (t) {
          var n = o(
            "WAWebHatchPermissionsDecoder",
          ).decodeHatchScopedPermissions(t, e);
          return n == null
            ? null
            : babelHelpers.extends({}, n, {
                connectors: n.connectors.filter(function (e) {
                  return r.some(function (t) {
                    return E(t, e.id);
                  });
                }),
              });
        },
      );
    }
    function v(e, t, n, r, o) {
      return $("set_scoped_mode", function (a) {
        return a.scopedPermissionSetMode(e.scopeType, e.id, {
          connector: t,
          display_name: e.displayName,
          expected_revision: o,
          method: n,
          mode: r,
        });
      });
    }
    function S(e, t) {
      return $("set_mode", function (n) {
        return n.activePermissionSetMode({
          kind: e.kind,
          mode: t,
          permission_id: e.id,
        });
      });
    }
    function R(e) {
      return $(
        "revoke",
        function (t) {
          return t.permissionRevoke({ kind: e.kind, permission_id: e.id });
        },
        { goneIsDone: !0 },
      );
    }
    function L() {
      return $("reset", function (e) {
        return e.permissionsReset();
      });
    }
    function E(e, t) {
      var n = function (t) {
        var e;
        return ((e = d[t]) != null ? e : t).replace(/-/g, "_");
      };
      return n(e) === n(t);
    }
    function k(e, t, n) {
      var r = [].concat(t),
        o = function (t) {
          t != null &&
            !r.some(function (e) {
              return E(e, t);
            }) &&
            r.push(t);
        };
      return (
        e.permissions
          .filter(function (e) {
            return e.lifetime === "durable";
          })
          .forEach(function (e) {
            return o(e.connector);
          }),
        e.scopeType === "space" &&
          e.requiredPermissions.forEach(function (e) {
            return o(e.kind === "connector" ? e.connector : null);
          }),
        r
          .filter(function (e) {
            return !I(e, n);
          })
          .sort()
          .slice(0, c)
      );
    }
    function I(e, t) {
      return (
        e.startsWith(
          o("WAWebHatchCustomConnectorRequest")
            .HATCH_CUSTOM_CONNECTOR_NAME_PREFIX,
        ) ||
        t.some(function (t) {
          return E(t, e);
        })
      );
    }
    function T(e, t, n) {
      var r = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        a = [],
        i = new Set(),
        l = async function (d) {
          var c = await D(
            e,
            function (e) {
              return e.activePermissions(t(d), { timeoutMs: s });
            },
            n,
          );
          if (c.kind !== "ok") return c;
          if (o("WAWebHatchVmConnection").getHatchVmAccountGeneration() !== r)
            return F(e, "account_changed", "generic");
          a.push.apply(a, c.value.entries);
          var m = c.value.nextCursor;
          return m == null
            ? { kind: "ok", value: a }
            : i.has(m) || i.size + 1 >= u
              ? F(e, "pagination", "generic")
              : (i.add(m), l(m));
        };
      return l(null);
    }
    async function D(e, t, n) {
      return P(e, await N(e, t, { retry: !0 }), n);
    }
    async function x(e, t) {
      var n = await N(e, function (e) {
        return e.permissionSetSettings(t);
      });
      return P(
        e,
        n,
        o("WAWebHatchPermissionsDecoder").decodeHatchPermissionSettings,
      );
    }
    async function $(e, t, n) {
      var r = await N(e, t, n);
      return r.kind === "ok" ? { kind: "ok", value: null } : r;
    }
    function P(e, t, n) {
      if (t.kind !== "ok") return t;
      var r = n(t.value);
      return r == null
        ? F(e, "malformed", "generic")
        : { kind: "ok", value: r };
    }
    async function N(e, t, n) {
      var r, a;
      try {
        a = await o("WAWebHatchVmConnection").connectHatchVmApi();
      } catch (t) {
        return F(e, "connect_failed", "offline");
      }
      if (a == null) return F(e, "no_session", "offline");
      var i = await A(a, t);
      if (
        (((r = i) == null ? void 0 : r.kind) === "Failure" &&
          (n == null ? void 0 : n.retry) === !0 &&
          (i = await A(a, t)),
        i == null)
      )
        return F(e, "exchange_failed", "generic");
      var l = i.kind === "Rejected" ? i.statusCode : null;
      return l === 409
        ? { kind: "conflict" }
        : l === 404 && (n == null ? void 0 : n.goneIsDone) === !0
          ? { kind: "ok", value: null }
          : i.kind === "Ok"
            ? { kind: "ok", value: i.value }
            : F(e, i.kind.toLowerCase(), M(i));
    }
    function M(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Rejected" &&
          "statusCode" in e
        ) {
          var t = e.statusCode;
          if (w(t))
            return o(
              "WAWebHatchPermissionsFailureReason",
            ).hatchPermissionsHttpFailureReason(t);
        }
        return ((typeof e == "object" && e !== null) ||
          typeof e == "function") &&
          e.kind === "Failure" &&
          e.reason === "TIMEOUT"
          ? "timeout"
          : ((typeof e == "object" && e !== null) || typeof e == "function") &&
              e.kind === "Failure" &&
              (e.reason === "NO_CHANNEL" || e.reason === "TRANSPORT")
            ? "offline"
            : "generic";
      })(e);
    }
    function w(e) {
      return e != null && (e < 200 || e >= 300);
    }
    async function A(e, t) {
      try {
        return await t(e);
      } catch (e) {
        return null;
      }
    }
    function F(t, n, r) {
      return (
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-permissions: ",
                " failed reason=",
                "",
              ])),
            t,
            n,
          )
          .sendLogs("hatch-permissions-failed"),
        { failureReason: r, kind: "unavailable", reason: n }
      );
    }
    ((l.HATCH_FIRST_PARTY_CONNECTOR_IDS = m),
      (l.readHatchPermissionSettings = _),
      (l.updateHatchPermissionDefault = f),
      (l.updateHatchProtocolPermissionMode = g),
      (l.readHatchPermissionGroups = h),
      (l.readHatchAllowedWebsites = y),
      (l.readHatchPermissionInventory = C),
      (l.readHatchScopedPermissions = b),
      (l.updateHatchScopedPermissionMode = v),
      (l.updateHatchActivePermissionMode = S),
      (l.revokeHatchPermission = R),
      (l.resetHatchPermissions = L),
      (l.hatchConnectorIDsMatch = E));
  },
  98,
);
