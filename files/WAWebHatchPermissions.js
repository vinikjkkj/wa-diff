__d(
  "WAWebHatchPermissions",
  [
    "WALogger",
    "WAWebHatchCustomConnectorRequest",
    "WAWebHatchFirstPartyConnectors",
    "WAWebHatchFrontendGating",
    "WAWebHatchJsonReaders",
    "WAWebHatchPermissionsDecoder",
    "WAWebHatchPermissionsFailureReason",
    "WAWebHatchPreapprovedPurchasesDecoder",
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
        connector_default:
          "Changed connector approval default from WhatsApp Web settings",
        network_default:
          "Changed web access approval default from WhatsApp Web settings",
      };
    function m() {
      return D(
        "read_settings",
        function (e) {
          return e.permissionSettings({ timeoutMs: s });
        },
        o("WAWebHatchPermissionsDecoder").decodeHatchPermissionSettings,
      );
    }
    function p(e, t) {
      var n;
      return x("set_default", ((n = {}), (n[e] = t), (n.reason = d[e]), n));
    }
    function _(e, t) {
      var n;
      return x("set_protocol", { protocols: ((n = {}), (n[e] = t), n) });
    }
    function f() {
      return T(
        "read_groups",
        o("WAWebHatchVmTransport").JarvisPaths.PERMISSIONS_ACTIVE_BY_SCOPE,
        o("WAWebHatchPermissionsDecoder").decodeHatchPermissionGroupPage,
      );
    }
    function g() {
      return T(
        "read_websites",
        o("WAWebHatchVmTransport").JarvisPaths.PERMISSIONS_ACTIVE_WEBSITES,
        o("WAWebHatchPermissionsDecoder").decodeHatchAllowedWebsitePage,
      );
    }
    function h() {
      return D(
        "read_inventory",
        function (e) {
          return e.permissionInventory({ timeoutMs: s });
        },
        o("WAWebHatchPermissionsDecoder").decodeHatchPermissionInventory,
      );
    }
    function y(e, t, n) {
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
    function C(e, t, n, r, o) {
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
    function b(e, t) {
      return $("set_mode", function (n) {
        return n.activePermissionSetMode({
          kind: e.kind,
          mode: t,
          permission_id: e.id,
        });
      });
    }
    function v(e) {
      return $(
        "revoke",
        function (t) {
          return t.permissionRevoke({ kind: e.kind, permission_id: e.id });
        },
        { goneIsDone: !0 },
      );
    }
    function S() {
      return $("reset", function (e) {
        return e.permissionsReset();
      });
    }
    async function R() {
      return o("WAWebHatchFrontendGating").isHatchPreapprovedPurchasesEnabled()
        ? D(
            "read_preapproved_purchases",
            function (e) {
              return e.activePermissions(
                o("WAWebHatchVmTransport").JarvisPaths
                  .PERMISSIONS_ACTIVE_PURCHASE_PREAPPROVALS,
                { timeoutMs: s },
              );
            },
            o("WAWebHatchPreapprovedPurchasesDecoder")
              .decodeHatchPreapprovedPurchasePage,
          )
        : O("read_preapproved_purchases", "disabled", "generic");
    }
    async function L(e) {
      var t = "cancel_preapproved_purchase";
      if (!o("WAWebHatchFrontendGating").isHatchPreapprovedPurchasesEnabled())
        return O(t, "disabled", "generic");
      var n = { kind: e.kind, permission_id: e.id },
        r = { goneCode: "not_found" },
        a = null,
        i = await N(
          t,
          async function (e) {
            return (
              (a = await e.permissionRevoke(n, "preapproved_purchase_cancel")),
              a
            );
          },
          r,
        );
      return i.kind !== "ok"
        ? i
        : a != null && M(a, r)
          ? { kind: "ok", value: "already_gone" }
          : o("WAWebHatchJsonReaders").readBool(i.value, "ok") === !1
            ? O(t, "rejected", "generic")
            : { kind: "ok", value: "cancelled" };
    }
    function E(e, t) {
      var n = function (t) {
        var e;
        return (
          (e = o("WAWebHatchFirstPartyConnectors").HATCH_LEGACY_CONNECTOR_IDS[
            t
          ]) != null
            ? e
            : t
        ).replace(/-/g, "_");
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
            return O(e, "account_changed", "generic");
          a.push.apply(a, c.value.entries);
          var m = c.value.nextCursor;
          return m == null
            ? { kind: "ok", value: a }
            : i.has(m) || i.size + 1 >= u
              ? O(e, "pagination", "generic")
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
        ? O(e, "malformed", "generic")
        : { kind: "ok", value: r };
    }
    async function N(e, t, n) {
      var r, a;
      try {
        a = await o("WAWebHatchVmConnection").connectHatchVmApi();
      } catch (t) {
        return O(e, "connect_failed", "offline");
      }
      if (a == null) return O(e, "no_session", "offline");
      var i = await F(a, t);
      if (
        (((r = i) == null ? void 0 : r.kind) === "Failure" &&
          (n == null ? void 0 : n.retry) === !0 &&
          (i = await F(a, t)),
        i == null)
      )
        return O(e, "exchange_failed", "generic");
      var l = i.kind === "Rejected" ? i.statusCode : null;
      return l === 409
        ? { kind: "conflict" }
        : M(i, n)
          ? { kind: "ok", value: null }
          : i.kind === "Ok"
            ? { kind: "ok", value: i.value }
            : O(e, i.kind.toLowerCase(), w(i));
    }
    function M(e, t) {
      return e.kind !== "Rejected" || e.statusCode !== 404
        ? !1
        : (t == null ? void 0 : t.goneIsDone) === !0 ||
            ((t == null ? void 0 : t.goneCode) != null &&
              e.errorCode === t.goneCode);
    }
    function w(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Rejected" &&
          "statusCode" in e
        ) {
          var t = e.statusCode;
          if (A(t))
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
              (e.reason === "NO_CHANNEL" ||
                e.reason === "TOO_LARGE" ||
                e.reason === "TRANSPORT")
            ? "offline"
            : "generic";
      })(e);
    }
    function A(e) {
      return e != null && (e < 200 || e >= 300);
    }
    async function F(e, t) {
      try {
        return await t(e);
      } catch (e) {
        return null;
      }
    }
    function O(t, n, r) {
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
    ((l.readHatchPermissionSettings = m),
      (l.updateHatchPermissionDefault = p),
      (l.updateHatchProtocolPermissionMode = _),
      (l.readHatchPermissionGroups = f),
      (l.readHatchAllowedWebsites = g),
      (l.readHatchPermissionInventory = h),
      (l.readHatchScopedPermissions = y),
      (l.updateHatchScopedPermissionMode = C),
      (l.updateHatchActivePermissionMode = b),
      (l.revokeHatchPermission = v),
      (l.resetHatchPermissions = S),
      (l.readHatchPreapprovedPurchases = R),
      (l.cancelHatchPreapprovedPurchase = L),
      (l.hatchConnectorIDsMatch = E));
  },
  98,
);
