__d(
  "WAWebGroupAdminApplySettingAction",
  [
    "WAConcurrentIterate",
    "WALogger",
    "WAWebBackendErrors",
    "WAWebEventEmitter",
    "WAWebGroupAdminSettings",
    "WAWebGroupAdminSettingsLoadAction",
    "WAWebGroupMembershipFormTurnOffApproval",
    "WAWebMiscErrors",
    "WAWebSetPropertyGroupAction",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 2,
      c = 0,
      d = new (r("WAWebEventEmitter"))();
    function m() {
      return c > 0;
    }
    function p(e, t, n) {
      var r = o("WAWebGroupAdminSettings").getChatGroupAdminSettings(e);
      return (r == null ? void 0 : r[t]) == null ||
        (t === "addMembers" &&
          !n &&
          !o("WAWebGroupAdminSettingsLoadAction").isGroupLinkModeKnown(e))
        ? "not_loaded"
        : r[t] === n
          ? "already_set"
          : null;
    }
    async function _(e, t, n) {
      var r = o("WAWebGroupAdminSettings").getGroupPropertyChange(t, n);
      f(1);
      var a = !1;
      try {
        var i = await o("WAConcurrentIterate").concurrentIterate(
          e.length,
          async function (o) {
            var i = e[o],
              l = p(i, t, n);
            if (l != null) return l;
            if (a) return "rate_limited";
            var s = await h(i, r);
            return (
              s === "rate_limited" && (a = !0),
              s == null && (await y(i, t, n)),
              s
            );
          },
          u,
        );
        return g(i);
      } finally {
        f(-1);
      }
    }
    function f(e) {
      ((c += e), d.trigger("change"));
    }
    function g(e) {
      var t = new Map();
      return (
        e.forEach(function (e) {
          if (e != null) {
            var n;
            t.set(e, ((n = t.get(e)) != null ? n : 0) + 1);
          }
        }),
        {
          changedCount: e.filter(function (e) {
            return e == null;
          }).length,
          reasonCounts: t,
          totalCount: e.length,
        }
      );
    }
    async function h(t, n) {
      var a = n.settingType,
        i = n.value;
      try {
        return C(
          await o("WAWebSetPropertyGroupAction").setGroupPropertyWithoutToast(
            t,
            a,
            i,
          ),
        );
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "applyGroupAdminSetting: failed to change ",
                  "",
                ])),
              a,
            )
            .catching(r("getErrorSafe")(t)),
          b(t)
        );
      }
    }
    async function y(e, t, n) {
      var a = e.groupMetadata;
      if (!(t !== "approveNewMembers" || n || a == null))
        try {
          await o(
            "WAWebGroupMembershipFormTurnOffApproval",
          ).deleteGroupMembershipFormAfterApprovalOff(a);
        } catch (e) {
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "applyGroupAdminSetting: failed to delete the membership form",
                ])),
            )
            .catching(r("getErrorSafe")(e));
        }
    }
    function C(e) {
      return Array.isArray(e)
        ? null
        : (function (e) {
            if (
              (((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
                e.name === "SetPropertyResponseSuccess") ||
              (((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
                e.name === "SetMemberAddModeResponseSuccess")
            )
              return null;
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.name === "SetPropertyResponseClientError" &&
              "value" in e
            ) {
              var t = e.value;
              return v(Number(t.errorSetPropertyClientErrors.value.code));
            }
            return "unknown";
          })(e);
    }
    function b(e) {
      return e instanceof o("WAWebMiscErrors").ActionError
        ? "not_allowed"
        : e instanceof o("WAWebBackendErrors").ServerStatusCodeError
          ? v(e.status)
          : "unknown";
    }
    function v(e) {
      return e === 401 || e === 403
        ? "not_admin"
        : e === 404
          ? "group_not_found"
          : e === 429
            ? "rate_limited"
            : "unknown";
    }
    ((l.GroupSettingChangeEvents = d),
      (l.isGroupSettingChangeRunning = m),
      (l.getGroupSettingSkipReason = p),
      (l.applyGroupAdminSetting = _));
  },
  98,
);
