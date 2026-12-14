__d(
  "MAIBAOrgmanHandoffStatusUtils",
  ["MAIBAOrgmanA2UICard"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "orgman_handoff",
      s = 3e4,
      u = {
        orgman_add_admin_role: "role_change",
        orgman_rescind_enterprise_invitation: "cancel_invitation",
        orgman_revoke_admin_role: "remove_access",
      },
      c = "tool_group",
      d = "/admin/administrators/admins/";
    function m(e) {
      return e != null && typeof e == "object" && !Array.isArray(e) ? e : null;
    }
    function p(e) {
      if (e == null || e === "") return null;
      try {
        return m(JSON.parse(e));
      } catch (e) {
        return null;
      }
    }
    function _(t, n, r) {
      var o,
        a = t == null ? null : u[t];
      if (a == null || n == null || n === "") return null;
      var i = m((o = p(r)) == null ? void 0 : o[e]);
      return i == null ||
        i.tool_call_id !== n ||
        typeof i.target_id != "string" ||
        typeof i.done != "boolean"
        ? null
        : {
            adminCenterID:
              typeof i.admin_center_id == "string" ? i.admin_center_id : null,
            done: i.done,
            kind: a,
            targetID: i.target_id,
          };
    }
    function f(e) {
      if (e.tool_name === c) {
        var t,
          n = (t = p(e.tool_result)) == null ? void 0 : t.tool_results;
        return Array.isArray(n)
          ? n.flatMap(function (e) {
              var t = m(e),
                n =
                  typeof (t == null ? void 0 : t.tool_name) == "string"
                    ? t.tool_name
                    : null,
                r =
                  typeof (t == null ? void 0 : t.tool_call_id) == "string"
                    ? t.tool_call_id
                    : null,
                o =
                  typeof (t == null ? void 0 : t.result) == "string"
                    ? t.result
                    : null,
                a = _(n, r, o);
              return a == null || r == null
                ? []
                : [babelHelpers.extends({}, a, { toolCallID: r })];
            })
          : [];
      }
      var r = _(e.tool_name, e.tool_call_id, e.tool_result);
      return r == null || e.tool_call_id == null
        ? []
        : [babelHelpers.extends({}, r, { toolCallID: e.tool_call_id })];
    }
    function g(e) {
      var t = [];
      for (var n of e) {
        var r = n.external_conversation_id,
          o = n.offline_threading_id;
        if (
          !(
            n.role !== "ASSISTANT" ||
            r == null ||
            r === "" ||
            o == null ||
            o === ""
          )
        )
          for (var a of (i = n.tool_calls) != null ? i : []) {
            var i;
            for (var l of f(a))
              t.push({
                adminCenterID: l.adminCenterID,
                done: l.done,
                externalConversationID: r,
                kind: l.kind,
                sourceMessageOfflineThreadingID: o,
                targetID: l.targetID,
                toolCallID: l.toolCallID,
              });
          }
      }
      return t.length === 0 ? null : t;
    }
    function h(e, t) {
      return e == null || t == null
        ? []
        : e.filter(function (e) {
            return e.sourceMessageOfflineThreadingID === t;
          });
    }
    function y(e) {
      var t = [];
      if ((typeof e.url == "string" && t.push(e.url), Array.isArray(e.buttons)))
        for (var n of e.buttons) {
          var r,
            o = (r = m(n)) == null ? void 0 : r.url;
          typeof o == "string" && t.push(o);
        }
      return t;
    }
    function C(e) {
      var t = e.match(/[?&]u=([^&]+)/);
      if (t == null || !e.includes("/l.php")) return e;
      try {
        return decodeURIComponent(t[1]);
      } catch (t) {
        return e;
      }
    }
    function b(e) {
      var t;
      return (t = e.adminCenterID) != null
        ? t
        : e.kind === "cancel_invitation"
          ? e.targetID
          : null;
    }
    function v(e, t) {
      var n,
        r,
        o = C(e),
        a = b(t);
      if (
        a == null ||
        !o.includes(d) ||
        ((n = o.match(/[?&]admin_id=([0-9]+)(?:&|$)/)) == null
          ? void 0
          : n[1]) !== a
      )
        return !1;
      var i = (r = o.match(/[?&]operation=([a-z_]+)/)) == null ? void 0 : r[1];
      switch (t.kind) {
        case "cancel_invitation":
        case "remove_access":
          return i === "remove_system_admin";
        case "role_change":
          return i === "remove_system_admin" || i === "add_system_admin";
      }
    }
    function S(e, t) {
      var n = e.map(o("MAIBAOrgmanA2UICard").orgmanA2UICard),
        r = new Map(),
        a = function (t) {
          var e,
            o = n.flatMap(function (e, n) {
              return e != null &&
                y(e).some(function (e) {
                  return v(e, t);
                })
                ? [n]
                : [];
            });
          if (o.length !== 1) return 1;
          var a = o[0];
          r.set(a, [].concat((e = r.get(a)) != null ? e : [], [t]));
        };
      for (var i of t) a(i);
      var l = [];
      for (var s of r) {
        var u = s[0],
          c = s[1],
          d = n[u];
        if (!(c.length !== 1 || d == null)) {
          var m = u > 0 ? n[u - 1] : null;
          l.push({
            check: c[0],
            data:
              d.type === "link_button" &&
              (m == null ? void 0 : m.type) === "info_card" &&
              !r.has(u - 1)
                ? [m, d]
                : [d],
          });
        }
      }
      return l;
    }
    function R(e) {
      var t = typeof e == "string" ? p(e) : m(e);
      return t == null || typeof t.type != "string" ? null : JSON.stringify(t);
    }
    function L(e, t) {
      if (t == null || t.size === 0) return !1;
      var n = R(e);
      return n != null && t.has(n);
    }
    function E(e, t) {
      if (t == null) return null;
      var n = new Set();
      for (var r of e)
        if (t.has(r.check.toolCallID))
          for (var o of r.data) {
            var a = R(o);
            a != null && n.add(a);
          }
      return n.size === 0 ? null : n;
    }
    function k(e, t) {
      return t == null || t.size === 0
        ? e
        : e.filter(function (e) {
            var n = o("MAIBAOrgmanA2UICard").orgmanA2UICard(e);
            return n == null || !L(n, t);
          });
    }
    function I(e) {
      var t = new Set();
      for (var n of (r = e == null ? void 0 : e.values()) != null ? r : []) {
        var r;
        n.checkPrompt != null && n.checkPrompt !== "" && t.add(n.checkPrompt);
      }
      return t;
    }
    ((l.ORGMAN_HANDOFF_RECORD_FIELD = e),
      (l.ORGMAN_HANDOFF_RECHECK_MS = s),
      (l.resolveOrgmanHandoffChecks = g),
      (l.orgmanHandoffChecksForMessage = h),
      (l.findOrgmanHandoffCards = S),
      (l.orgmanHandoffCardKey = R),
      (l.isHiddenOrgmanHandoffCard = L),
      (l.hiddenOrgmanHandoffCardKeys = E),
      (l.withoutHiddenOrgmanHandoffCards = k),
      (l.doneOrgmanHandoffCheckPrompts = I));
  },
  98,
);
